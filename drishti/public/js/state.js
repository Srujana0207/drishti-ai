// SHARED STATE: variables used by every other file.
const $=i=>document.getElementById(i),SS=window.speechSynthesis,SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let camDenied=false,D=null,dictMode=false,dgot=false,dLang=true,lang="en",sl="en",tr={},S=null,IMG=true,demoOn=false,aiReady=null,started=false,run=0,spk=0,rec=null,silent=0,pend=null,openUrl=null,needChooser=false,camBusy=false,stream=null,img=null,hist=[],reminded=false,AC=null,V=[],mem=[];
const T=k=>(tr[sl]&&tr[sl][k])||EN[k],sleep=m=>new Promise(r=>setTimeout(r,m)),t=$("t");
