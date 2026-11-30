# Drishti: voice-first AI companion (prototype)

## Folder map (what to edit for what)
```
drishti/
├── server.js            Small Node server. Serves /public and hides your API key.
├── package.json         "npm start" runs the server (no packages to install).
├── .env.example         Copy to .env and paste your key.
└── public/
    ├── index.html       Page structure (one big tap button + status text)
    ├── css/styles.css   Colours, sizes, high-contrast themes, reduced-motion
    └── js/
        ├── config.js        API key option, model, 12 languages, command words
        ├── phrases.js       Everything Drishti says + the AI safety instructions
        ├── state.js         Shared variables
        ├── speech.js        Talking and listening, silence prompts, yes/no
        ├── conversation.js  Decides what each command means
        ├── actions.js       YouTube and notes (after yes/no)
        ├── ai.js            Calls Claude, demo mode fallback
        ├── language.js      Language switching, tap-to-talk fallback
        ├── camera.js        Camera, 3 beeps, capture, resize, describe photo
        └── app.js           Start-up and tap handler
```
Scripts load in the order listed in index.html. Keep that order.

## Run it
**Option A (recommended, key stays secret):**
1. Install Node.js 18+ from nodejs.org.
2. Get a FREE Gemini key at https://aistudio.google.com/apikey (Google login, no card). Copy `.env.example` to `.env` and paste it as `GEMINI_API_KEY`. (Anthropic keys still work via `ANTHROPIC_API_KEY`.)
3. In a terminal inside this folder: `npm start`
4. Open http://localhost:3000 in Chrome.

**Option B (no Node):** open the folder in VS Code, install "Live Server", right-click `public/index.html`, Open with Live Server. On the first tap, paste your free Gemini key in the popup (or put it in `public/js/config.js`). Cancel the popup for demo mode.

**On a phone:** microphone and camera need https. Deploy to a host that runs Node (Render, Railway) with ANTHROPIC_API_KEY set as an environment variable, then open the link in Chrome. Never put a real key in config.js on a public site.

## Common changes
- Change what Drishti says: `js/phrases.js` (EN list).
- Change AI behaviour or safety rules: `INSTR` in `js/phrases.js`.
- Add a language: add a line in `LG` and `KW` in `js/config.js`.
- Change colours or text size: top of `css/styles.css`.
- Change the AI model: `MODEL` in `.env` (or config.js).
- Change beep count or timing: loop in `startCam` in `js/camera.js`.

## Why no React?
This is plain HTML, CSS and JavaScript on purpose. There is no build step, it loads fast on cheap phones, and it works well with TalkBack. The whole interface is one button, so React would add weight without helping.

## Privacy
Photos live only in memory and are cleared when you close the page. Notes are a demo saved in this browser only, and only after spoken yes. Passwords, PINs and bank details are refused.
