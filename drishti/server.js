// Tiny zero-dependency server: serves /public and proxies AI calls so your API key never reaches the browser.
const http = require("http"), fs = require("fs"), path = require("path");
try { for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); } } catch (e) {}
// Free option: Google Gemini (key from https://aistudio.google.com/apikey). Paid option: Anthropic Claude.
// If GEMINI_API_KEY is set it is used; otherwise ANTHROPIC_API_KEY is used.
const GKEY = process.env.GEMINI_API_KEY, AKEY = process.env.ANTHROPIC_API_KEY, PORT = process.env.PORT || 3000;
const PROVIDER = GKEY ? "gemini" : "anthropic", KEY = GKEY || AKEY;
const MODEL = process.env.MODEL || (PROVIDER === "gemini" ? "gemini-2.5-flash" : "claude-sonnet-5-5");

// ---- Gemini helper: logs real errors, retries without thinkingConfig, auto-picks a working model ----
let gModel = MODEL;
async function gcall(model, parts, max, think) {
  const gc = { maxOutputTokens: Math.min(max || 1500, 4000), responseMimeType: "application/json" };
  if (think) gc.thinkingConfig = { thinkingBudget: 0 };
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": KEY },
    body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: gc })
  });
  const data = await r.json().catch(() => ({}));
  const text = ((data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || []).map(p => p.text || "").join("");
  return { ok: r.ok && !!text, status: r.ok ? 502 : r.status, data, text };
}
async function pickModel() {
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": KEY } });
  const d = await r.json().catch(() => ({}));
  const names = ((d.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace("models/", ""))).filter(n => /^gemini-[\d.]+-flash(-lite)?(-latest)?$/.test(n));
  console.log("Available Gemini flash models:", names.join(", ") || "(none; list failed: " + JSON.stringify(d).slice(0, 200) + ")");
  names.sort((a, b) => (/lite/.test(a) - /lite/.test(b)) || parseFloat(b.match(/[\d.]+/)) - parseFloat(a.match(/[\d.]+/)));
  return names[0];
}
async function gemini(parts, max) {
  let o = await gcall(gModel, parts, max, true);
  if (!o.ok && o.status !== 401 && o.status !== 403 && o.status !== 429) o = await gcall(gModel, parts, max, false);
  if (!o.ok && (o.status === 400 || o.status === 404)) {
    const m = await pickModel();
    if (m && m !== gModel) { console.log("Switching model to", m); gModel = m; o = await gcall(gModel, parts, max, false); }
  }
  if (!o.ok) console.error("GEMINI ERROR", o.status, JSON.stringify(o.data).slice(0, 500));
  if (!o.ok && /API key|API_KEY|PERMISSION|UNAUTHENTICATED/i.test(JSON.stringify(o.data))) o.status = 401;
  return o;
}
const PUB = path.join(__dirname, "public");
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
const json = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
http.createServer(async (req, res) => {
  const url = req.url.split("?")[0];
  if (url === "/api/test") { // open http://localhost:3000/api/test to see the raw Gemini result
    if (PROVIDER !== "gemini") return json(res, 200, { note: "Gemini not configured" });
    const o = await gemini([{ text: 'Reply with JSON {"ok":true}' }], 100);
    return json(res, 200, { model: gModel, ok: o.ok, status: o.status, text: o.text, error: o.ok ? undefined : o.data });
  }
  if (url === "/api/health") return json(res, 200, { ok: !!KEY });
  if (url === "/api/chat" && req.method === "POST") {
    if (!KEY) return json(res, 401, { error: "No GEMINI_API_KEY or ANTHROPIC_API_KEY set in .env" });
    let body = "";
    for await (const c of req) { body += c; if (body.length > 8e6) return json(res, 413, { error: "Too large" }); }
    try {
      const { content, max_tokens } = JSON.parse(body);
      if (PROVIDER === "gemini") {
        const parts = content.map(c => c.type === "image" ? { inline_data: { mime_type: c.source.media_type, data: c.source.data } } : { text: c.text });
        const out = await gemini(parts, max_tokens);
        if (!out.ok) return json(res, out.status, out.data);
        return json(res, 200, { content: [{ type: "text", text: out.text }] }); // same shape the browser code expects
      }
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": KEY, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: MODEL, max_tokens: Math.min(max_tokens || 1500, 2000), messages: [{ role: "user", content }] })
      });
      res.writeHead(r.status, { "content-type": "application/json" });
      return res.end(await r.text());
    } catch (e) { return json(res, 500, { error: String(e) }); }
  }
  let p = decodeURIComponent(url); if (p === "/") p = "/index.html";
  const f = path.join(PUB, path.normalize(p));
  if (!f.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" }); res.end(data);
  });
}).listen(PORT, () => console.log("Drishti running at http://localhost:" + PORT + (KEY ? "  [AI: " + PROVIDER + " / " + MODEL + "]" : "  (no API key found: running in demo mode)")));
