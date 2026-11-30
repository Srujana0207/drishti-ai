// APP START + TAP HANDLER + privacy cleanup. Loaded last.
async function start(){started=true;try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
const r=++run;aiReady=init();await say(T("greet"));after(r)}
t.onclick=async()=>{
if(!started)return start();
if(openUrl){const u=openUrl;openUrl=null;const w=window.open(u,"_blank","noopener");setS("idle");if(!w){const r=++run;await say(T("popup"));setS("idle")}return}
if(needChooser){needChooser=false;spk++;if(SS)SS.cancel();setS("idle","Opening camera");$("f").click();return}
const cam=camBusy,r=++run;spk++;if(SS)SS.cancel();try{rec&&rec.abort()}catch(e){}stopCam();
if(cam){await say(T("cancel"));if(r===run){if(dictMode)setS("idle");else listen()}return}if(dictMode&&D)dictate();else listen()};
document.addEventListener("visibilitychange",()=>{if(document.hidden){run++;spk++;if(SS)SS.cancel();try{rec&&rec.abort()}catch(e){}stopCam();setS("idle")}});
addEventListener("pagehide",()=>{img=null;stopCam()});
