// CONVERSATION: decides what each thing the user says means (language, help, camera, AI, confirmation).
async function handle(x){const r=++run;$("you").textContent=x;
if(pend){const y=yn(x);if(y===null){await say(T("yesno"));return after(r)}const p=pend;pend=null;if(y)await act(p,r);else await say(T("nosave"));return after(r)}
const w=x.toLowerCase(),hit=Object.keys(KW).find(c=>KW[c].test(w));
if(hit&&(CUE.test(w)||w.split(/\s+/).length<=2))return setLang(hit,r);
if(HELP.test(w)){setS("thinking");await say(T("help"));return after(r)}
if(CAM.test(w))return startCam(r);
setS("thinking");const o=await ask(x);if(r!==run)return;
if(o.action==="camera")return startCam(r);
hist.push([x,o.speech]);hist=hist.slice(-12);
if(o.action==="note"&&SECRET.test(o.arg||"")){await say(T("secret"));return after(r)}
if(o.confirm&&o.action&&o.action!=="none"){pend={a:o.action,arg:o.arg||""}}
await say(o.speech||T("unclear"));after(r)}
