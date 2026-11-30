// AI: talks to Gemini (free) or Claude. Uses the local server (server.js) if running, else calls the API with your key. Falls back to DEMO mode.
let SERVER=false;
const demo=()=>({speech:"Demo response. "+(img?"This is a sample description only. For example, a white medicine box on a table. Real descriptions need the AI service.":"The AI service is not available, so I can only give sample answers. Try saying show you something, or help."),action:"none"});
function showDemo(){demoOn=true;$("demo").hidden=false}
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(",")[1]);f.readAsDataURL(b)});
function mk(k){const call=async(p,o={})=>{const c=[];if(o.images)for(const b of o.images)c.push({type:"image",source:{type:"base64",media_type:"image/jpeg",data:await b64(b)}});c.push({type:"text",text:p});
const gem=k.indexOf("sk-ant")!==0;
const r=SERVER?await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({content:c,max_tokens:1500})}):gem?await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+GEMINI_MODEL+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":k},body:JSON.stringify({contents:[{role:"user",parts:c.map(x=>x.type==="image"?{inline_data:{mime_type:x.source.media_type,data:x.source.data}}:{text:x.text})}],generationConfig:{maxOutputTokens:1500,responseMimeType:"application/json",thinkingConfig:{thinkingBudget:0}}})}):await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:MODEL,max_tokens:1500,messages:[{role:"user",content:c}]})});
if(!r.ok){const e=new Error("http "+r.status);e.code=r.status===401||r.status===403||(gem&&!SERVER&&r.status===400)?"not_granted":r.status===429?"rate_limited":"error";if(e.code==="not_granted"){try{localStorage.removeItem("drishti_key")}catch(x){}}throw e}
const d=await r.json();return SERVER||!gem?d.content.map(x=>x.text||"").join(""):((d.candidates&&d.candidates[0]&&d.candidates[0].content.parts)||[]).map(x=>x.text||"").join("")};
const json=async(p,o)=>{const t=(await call(p,o)).replace(/```json|```/g,"").trim();try{return JSON.parse(t)}catch(e){return JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1))}};
return{json,limits:async()=>({images:true})}}
async function init(){try{const h=await fetch("/api/health");if((await h.json()).ok){SERVER=true;S=mk("");return}}catch(e){}let k=API_KEY;try{k=k||localStorage.getItem("drishti_key")||""}catch(e){}
if(!k){k=(prompt("Setup (sighted helper): paste your free Gemini API key (aistudio.google.com/apikey) or an Anthropic key. It is saved only in this browser for this demo. Cancel for demo mode.")||"").trim();if(k){try{localStorage.setItem("drishti_key",k)}catch(e){}}}
if(!k){showDemo();return}S=mk(k)}
async function ask(x,first){await aiReady;if(!S||(img&&!IMG))return demo();const L=LG[sl];
const h=hist.map(a=>"User: "+a[0]+"\nDrishti: "+a[1]).join("\n");
const p=INSTR+"\nReply language: "+L[1]+" ("+L[2]+", "+L[0]+").\n"+(img?"The attached image is the user’s current photo. Answer about it.":"No photo has been taken yet. If asked about a photo, use action camera.")+"\nConversation so far:\n"+(h||"(none)")+"\nUser said: "+x+"\nJSON:";
try{const o=await S.json(p,{images:img?[img]:undefined,cache:false});return o&&typeof o==="object"?o:{speech:String(o)}}
catch(e){if(e&&e.code==="not_granted"){S=null;showDemo();return demo()}return{speech:T(e&&e.code==="rate_limited"?"busy":"err"),action:"none"}}}
