// LANGUAGE SWITCHING + tap-to-talk dictation fallback.
async function setLang(c,r){lang=c;sl=(V.length&&!voiceFor(c)&&c!=="en")?"en":c;setS("thinking");
if(sl!=="en"&&!tr[sl]&&S){try{tr[sl]=await S.json("Translate these spoken UI phrases from English to "+LG[sl][1]+" ("+LG[sl][2]+"), natural simple spoken style, native script. Keep {lang} unchanged. Return JSON with the same keys only.\n"+JSON.stringify(EN),{cache:false})}catch(e){}}
if(r!==run)return;
if(sl==="en"&&c!=="en")await say("I don’t have a "+LG[c][1]+" voice on this phone, so I can’t speak it clearly. I will understand "+LG[c][1]+", show text, and reply in English.");
else await say(T("langset").replace("{lang}",LG[c][2]));after(r)}
function dictate(){dgot=false;setS("listening");D.start(dLang?{language:LG[lang][0]}:{}).catch(e=>{const c=e&&e.code;if(c==="not_granted")say(T("nomic"));else{if(c==="unavailable")dLang=false;setS("idle","Tap to try again")}})}
