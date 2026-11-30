// CAMERA: live camera, 3 beeps, auto capture, resize, photo-chooser fallback, describe the photo.
function beep(f,d){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=.3;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
function stopCam(){camBusy=false;if(stream){stream.getTracks().forEach(k=>k.stop());stream=null}const v=$("v");v.srcObject=null;v.hidden=true}
async function shrink(s,w,h){const k=Math.min(1,1024/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d").drawImage(s,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,"image/jpeg",.8))}
async function startCam(r){if(camDenied){needChooser=true;await say(T("camblocked"));if(r===run)setS("idle","Tap to open camera");return}camBusy=true;setS("camera");
const gp=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:960}},audio:false}):Promise.reject(new Error("none"));gp.catch(()=>{});
await say(T("ready"));
if(r!==run){gp.then(s=>s.getTracks().forEach(k=>k.stop())).catch(()=>{});return}
let st;try{st=await gp}catch(e){camBusy=false;camDenied=true;needChooser=true;await say(T("camblocked"));if(r===run)setS("idle","Tap to open camera chooser");return}
if(r!==run){st.getTracks().forEach(k=>k.stop());return}
stream=st;const v=$("v");v.srcObject=st;v.hidden=false;try{await v.play()}catch(e){}setS("camera","Hold steady");
for(let i=0;i<3;i++){beep(660,.18);await sleep(850);if(r!==run)return}
beep(1000,.3);await sleep(250);if(r!==run)return;
const b=await shrink(v,v.videoWidth||640,v.videoHeight||480);stopCam();gotImage(b,r)}
async function gotImage(b,r){img=b;hist=[];setS("thinking");const o=await ask("Describe this photo in one or two clear sentences. Say what is unclear if any text or object is blurry.");if(r!==run)return;
hist.push(["(photo taken)",o.speech]);let sp=o.speech||T("unclear");if(!reminded){reminded=true;sp+=" "+T("safety")}
if(o.confirm&&o.action&&o.action!=="none")pend={a:o.action,arg:o.arg||""};
await say(sp);after(r)}
$("f").onchange=async e=>{const x=e.target.files[0];e.target.value="";if(!x)return;const r=++run;setS("thinking");
try{const bm=await createImageBitmap(x);const b=await shrink(bm,bm.width,bm.height);gotImage(b,r)}catch(er){await say(T("err"));after(r)}};
