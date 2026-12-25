import rateLimit from 'express-rate-limit';

// Firestore checks the visitor's Firebase token and ownership under published rules.
// The server stores only an opaque event id, project and status, never the ID token or message text.
export function installExternalChatAlerts({app,pool,wrap,telegram}) {
 const projectId='chat-app-91f68';
 const limit=rateLimit({windowMs:15*60*1000,limit:120,standardHeaders:'draft-7',legacyHeaders:false});
 const root=`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/chats/`;
 let running=false;
 async function flush(){
  if(running)return;running=true;
  try{
   const pending=await pool.query("SELECT event_key,project,kind FROM external_chat_alerts WHERE sent_at IS NULL AND (last_attempt_at IS NULL OR last_attempt_at < now() - interval '1 minute') ORDER BY last_attempt_at NULLS FIRST,created_at LIMIT 30");
   for(const item of pending.rows){
    await pool.query('UPDATE external_chat_alerts SET last_attempt_at=now() WHERE event_key=$1',[item.event_key]);
    const title=({parimatch:'Parimatch',crorebet:'Crorebet',starkbet:'StarkBet'})[item.project]||'Project';
    const ok=await telegram.send('chats',item.kind==='new'?`New chat · ${title}`:`New user message · ${title}`);
    if(ok)await pool.query('UPDATE external_chat_alerts SET sent_at=now() WHERE event_key=$1',[item.event_key]);
   }
   await pool.query("DELETE FROM external_chat_alerts WHERE created_at < now() - interval '14 days'");
  }catch{console.error('External chat alert processing failed')}finally{running=false}
 }
 async function getDocument(path,token){
  const r=await fetch(root+path,{headers:{Authorization:`Bearer ${token}`},signal:AbortSignal.timeout(8000)});
  if(!r.ok)return null;return r.json();
 }
 app.post('/api/external-chat-alerts',limit,wrap(async(req,res)=>{
  const token=(req.get('authorization')||'').replace(/^Bearer /,'');
  const {chatId,messageId,kind}=req.body||{};
  if(token.length<50||token.length>5000||!/^v2_[0-9a-f-]{36}$/.test(String(chatId||''))||!['new','message'].includes(kind)||(kind==='message'&&!/^[A-Za-z0-9]{20}$/.test(String(messageId||''))))return res.status(400).json({error:'Invalid alert request.'});
  let chat,message;
  try{
   chat=await getDocument(chatId,token);
   if(chat && kind==='message')message=await getDocument(`${chatId}/messages/${messageId}`,token);
  }catch{return res.status(503).json({error:'Chat verification unavailable.'})}
  if(!chat || (kind==='message' && (!message||message.fields?.from?.stringValue!=='user'||message.fields?.part?.booleanValue===true)))return res.status(403).json({error:'Chat verification failed.'});
  const project=chat.fields?.profile?.mapValue?.fields?.project?.stringValue;
  if(!['parimatch','crorebet','starkbet'].includes(project))return res.status(400).json({error:'Invalid project.'});
  const stamp=Number((kind==='new'?chat:message).fields?.createdAt?.integerValue||0);
  if(!Number.isSafeInteger(stamp)||Math.abs(Date.now()-stamp)>24*60*60*1000)return res.status(400).json({error:'Alert expired.'});
  const key=kind==='new'?`${chatId}:new`:`${chatId}:${messageId}`;
  await pool.query('INSERT INTO external_chat_alerts(event_key,project,kind) VALUES($1,$2,$3) ON CONFLICT(event_key) DO NOTHING',[key,project,kind]);
  res.set('Cache-Control','no-store').status(202).json({ok:true});void flush();
 }));
 return {start(){void flush();const timer=setInterval(flush,60*1000);timer.unref()}};
}
