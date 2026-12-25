import {randomBytes} from 'node:crypto';
import rateLimit from 'express-rate-limit';

// Short-lived, one-use exchange: personal data is never placed in a URL.
export function installHandoff({app,pool,wrap,sha}){
 const limit=rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-7',legacyHeaders:false});
 app.post('/api/chat-handoff',limit,wrap(async(req,res)=>{
  const project=String(req.body?.project||''),name=String(req.body?.name||'').trim(),mobile=String(req.body?.mobile||'').trim(),email=String(req.body?.email||'').trim();
  if(!['parimatch','starkbet','crorebet'].includes(project)||!name||name.length>100||!/^\+?[0-9 ()-]{7,20}$/.test(mobile)||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({error:'Enter a valid name, mobile and email.'});
  const token=randomBytes(32).toString('hex');
  await pool.query('DELETE FROM chat_handoffs WHERE expires_at < now()');
  await pool.query("INSERT INTO chat_handoffs(token_hash,profile,expires_at) VALUES($1,$2,now()+interval '10 minutes')",[sha(token),JSON.stringify({project,name,mobile,email})]);
  res.set('Cache-Control','no-store').status(201).json({token});
 }));
 app.post('/api/chat-handoff/claim',limit,wrap(async(req,res)=>{
  const token=String(req.body?.token||'');if(!/^[a-f0-9]{64}$/.test(token))return res.status(400).json({error:'Invalid transfer.'});
  const result=await pool.query('DELETE FROM chat_handoffs WHERE token_hash=$1 AND expires_at>now() RETURNING profile',[sha(token)]);
  if(!result.rowCount)return res.status(410).json({error:'This link expired or was already used. Please return to the project website and start again.'});
  res.set('Cache-Control','no-store').json(result.rows[0].profile);
 }));
}
