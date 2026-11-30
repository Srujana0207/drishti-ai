// VOICE: text-to-speech, speech recognition, silence prompts, yes/no detection.
const gv=()=>{V=SS?SS.getVoices():[]};gv();if(SS)SS.onvoiceschanged=gv;
const voiceFor=c=>{const p=LG[c][0].toLowerCase();return V.find(v=>v.lang.replace("_","-").toLowerCase()===p)||V.find(v=>v.lang.toLowerCase().startsWith(c))};
const LBL={idle:"Tap to talk",listening:"Listening",thinking:"Thinking",speaking:"Speaking",camera:"Camera"};
function setS(s,l){const x=l||LBL[s];t.dataset.s=s;$("st").textContent=x;t.setAttribute("aria-label","Drishti. "+x+". Double tap anywhere to "+(s==="speaking"?"interrupt and speak":s==="camera"?"cancel":"talk")+".")}
function speak(txt,c){return new Promise(res=>{if(!SS){res();return}const tk=spk,parts=(txt.match(/[^.!?।॥]+[.!?।॥]*/g)||[txt]).map(x=>x.trim()).filter(Boolean);let i=0;const nx=()=>{if(tk!==spk||i>=parts.length){res();return}const u=new SpeechSynthesisUtterance(parts[i++]);u.lang=LG[c][0];const v=voiceFor(c);if(v)u.voice=v;u.rate=.88;u.onend=nx;u.onerror=()=>res();SS.speak(u)};nx()})}
async function say(txt){setS("speaking");const e=$("say");e.textContent=txt;e.lang=LG[sl][0];await speak(txt,sl)}
const after=r=>{if(r===run&&!openUrl&&!needChooser){if(dictMode)setS("idle");else listen()}};
function listen(){const r=run;if(!SR){if(D){dictMode=true;setS("idle")}else say(T("nosr"));return}setS("listening");let got=false,err=null;rec=new SR();rec.lang=LG[lang][0];rec.interimResults=false;rec.maxAlternatives=1;
rec.onresult=e=>{got=true;const a=e.results[0][0];heard(a.transcript.trim(),a.confidence)};rec.onerror=e=>{err=e.error};
rec.onend=()=>{if(r!==run||got)return;quiet(err,r)};try{rec.start()}catch(x){}}
async function quiet(err,r){if(err==="aborted")return;
if(err==="not-allowed"||err==="service-not-allowed"||err==="audio-capture"){if(D&&!dictMode){dictMode=true;await say(T("dict"));setS("idle");return}await say(T("nomic"));setS("idle");return}
if(err==="network"){await say(T("net"));setS("idle");return}
silent++;if(silent<=2){await say(T(silent===1?"p1":"p2"));after(r)}else{silent=0;setS("idle")}}
async function heard(x,conf){silent=0;if(!x){return quiet("no-speech",run)}
if(conf>0&&conf<.3){const r=++run;await say(T("repeat"));return after(r)}handle(x)}
const yn=x=>{const w=x.toLowerCase().replace(/[.,!?।]/g,"").split(/\s+/);if(w.some(a=>NO.has(a)))return false;if(w.some(a=>YES.has(a)))return true;return null};
