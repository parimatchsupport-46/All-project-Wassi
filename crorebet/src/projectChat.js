const CHAT_URL='https://chat-with-help-center.vercel.app/';
const marker=project=>'helpcenter.chat.visited.v1.'+project;
export function hasChatVisit(project){try{return localStorage.getItem(marker(project))==='1'}catch{return false}}
export function resumeChat(project){window.location.assign(CHAT_URL+'#project='+encodeURIComponent(project))}
export async function startChat(project,base,profile){
 if(!base)throw Error('Chat is not connected yet.');
 const response=await fetch(String(base||'').replace(/\/$/,'')+'/api/chat-handoff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({project,...profile}),cache:'no-store'});
 const data=await response.json().catch(()=>({}));
 if(!response.ok||!data.token)throw Error(data.error||'Could not connect chat.');
 try{localStorage.setItem(marker(project),'1')}catch{}
 window.location.assign(CHAT_URL+'#handoff='+encodeURIComponent(data.token));
}
