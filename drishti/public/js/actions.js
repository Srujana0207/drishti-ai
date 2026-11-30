// PHONE ACTIONS: YouTube and demo notes (always after spoken yes/no).
async function act(p,r){
if(p.a==="youtube_open"||p.a==="youtube_search"){openUrl=p.a==="youtube_open"?"https://www.youtube.com/":"https://www.youtube.com/results?search_query="+encodeURIComponent(p.arg);await say(T("ytTap"));if(r===run)setS("idle","Tap to open YouTube");return}
if(p.a==="note"){if(SECRET.test(p.arg)){await say(T("secret"));return}let ok=true;try{const a=JSON.parse(localStorage.getItem("drishti_notes")||"[]");a.push({t:p.arg,d:Date.now()});localStorage.setItem("drishti_notes",JSON.stringify(a))}catch(e){ok=false;mem.push(p.arg)}await say(T(ok?"saved":"savedMem"))}}
