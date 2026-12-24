import {randomUUID, randomBytes} from 'node:crypto';
import {mkdir, writeFile, unlink} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import {fileTypeFromBuffer} from 'file-type';
import rateLimit from 'express-rate-limit';

// Visitor access requires a per-conversation secret; admin routes use admin auth.
export function installChat({app,pool,admin,upload,wrap,sha,uploadRoot,filePath,telegram}) {
 const uuid=/^[0-9a-f-]{36}$/i;
 const chatRate=rateLimit({windowMs:15*60*1000,limit:600,standardHeaders:'draft-7',legacyHeaders:false});
 app.use('/api/chat',chatRate);app.use('/api/admin/chat',chatRate);
 const startLimit=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-7',legacyHeaders:false});
 const sendLimit=rateLimit({windowMs:60*1000,limit:30,standardHeaders:'draft-7',legacyHeaders:false});
 const fail=(message,status=400)=>Object.assign(new Error(message),{status});
 async function visitor(req,res,next){try{
  const token=(req.get('authorization')||'').replace(/^Bearer /,'');
  if(!uuid.test(req.params.id)||!/^[a-f0-9]{64}$/.test(token))return res.status(401).json({error:'Chat access unavailable.'});
  const r=await pool.query('SELECT id FROM chat_threads WHERE id=$1 AND visitor_token_hash=$2',[req.params.id,sha(token)]);
  if(!r.rowCount)return res.status(401).json({error:'Chat access unavailable.'});next();
 }catch(e){next(e)}}
 app.post('/api/chat/threads',startLimit,wrap(async(req,res)=>{
  const {project}=req.body||{},name=String(req.body?.name||'').trim(),mobile=String(req.body?.mobile||'').trim(),email=String(req.body?.email||'').trim();
  if(!['crorebet','parimatch','starkbet'].includes(project)||!name||name.length>100||!/^\+?[0-9 ()-]{7,20}$/.test(mobile)||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw fail('Enter a valid name, mobile number and email.');
  const id=randomUUID(),token=randomBytes(32).toString('hex');
  await pool.query('INSERT INTO chat_threads(id,project,user_name,mobile,email,visitor_token_hash,unread) VALUES($1,$2,$3,$4,$5,$6,true)',[id,project,name,mobile,email,sha(token)]);
  res.set('Cache-Control','no-store').status(201).json({id,token});
  void telegram.send('chats',`New chat · ${project}`).catch(()=>{});
 }));
 const list=wrap(async(req,res)=>{
  const r=await pool.query('SELECT id,sender,body,attachment,created_at FROM chat_messages WHERE thread_id=$1 ORDER BY created_at ASC,id ASC',[req.params.id]);
  res.set('Cache-Control','no-store').json(r.rows.map(({attachment,...m})=>({...m,attachment:attachment?{id:attachment.id,name:attachment.name,mime:attachment.mime}:null})));
 });
 app.get('/api/chat/threads/:id/messages',visitor,list);
 app.get('/api/admin/chat/threads/:id/messages',admin,wrap(async(req,res,next)=>{if(!uuid.test(req.params.id))return res.status(400).json({error:'Invalid chat.'});next()}),list);
 app.get('/api/admin/chat/threads',admin,wrap(async(_req,res)=>{
  const r=await pool.query('SELECT id,project,user_name,mobile,email,created_at,updated_at,unread FROM chat_threads ORDER BY updated_at DESC,id DESC');res.set('Cache-Control','no-store').json(r.rows);
 }));
 app.post('/api/admin/chat/threads/:id/read',admin,wrap(async(req,res)=>{if(!uuid.test(req.params.id))throw fail('Invalid chat.');const r=await pool.query('UPDATE chat_threads SET unread=false WHERE id=$1 RETURNING id',[req.params.id]);if(!r.rowCount)throw fail('Chat not found.',404);res.json({ok:true})}));
 const post=(sender)=>wrap(async(req,res)=>{
  if(!uuid.test(req.params.id))throw fail('Invalid chat.');
  const body=String(req.body?.text||'').trim();if(body.length>4000)throw fail('Message is too long.');
  if(!body&&!req.file)throw fail('Enter a message or select an image.');
  const exists=await pool.query('SELECT id FROM chat_threads WHERE id=$1',[req.params.id]);if(!exists.rowCount)throw fail('Chat not found.',404);
  let attachment=null;try{
   if(req.file){const kind=await fileTypeFromBuffer(req.file.buffer);if(!kind||!['image/jpeg','image/png','image/gif','image/webp'].includes(kind.mime))throw fail('Only JPEG, PNG, GIF and WebP images are allowed.');
    const key=`${req.params.id}/${randomUUID()}`;await mkdir(path.join(uploadRoot,req.params.id),{recursive:true,mode:0o700});await writeFile(filePath(key),req.file.buffer,{flag:'wx',mode:0o600});attachment={id:randomUUID(),key,name:req.file.originalname.slice(0,180),mime:kind.mime};}
   const id=randomUUID(),client=await pool.connect();try{await client.query('BEGIN');await client.query('INSERT INTO chat_messages(id,thread_id,sender,body,attachment) VALUES($1,$2,$3,$4,$5)',[id,req.params.id,sender,body,attachment?JSON.stringify(attachment):null]);await client.query("UPDATE chat_threads SET updated_at=now(), unread=CASE WHEN $2='visitor' THEN true ELSE unread END WHERE id=$1",[req.params.id,sender]);await client.query('COMMIT')}catch(e){await client.query('ROLLBACK').catch(()=>{});throw e}finally{client.release()}res.set('Cache-Control','no-store').status(201).json({id});if(sender==='visitor')void telegram.send('chats','New user message in ROCKET UP chat.').catch(()=>{});
  }catch(e){if(attachment)await unlink(filePath(attachment.key)).catch(()=>{});throw e}
 });
 app.post('/api/chat/threads/:id/messages',visitor,sendLimit,upload.single('image'),post('visitor'));
 app.post('/api/admin/chat/threads/:id/messages',admin,sendLimit,upload.single('image'),post('admin'));
 const file=wrap(async(req,res)=>{
  if(!uuid.test(req.params.id)||!uuid.test(req.params.fileId))throw fail('Invalid image.');
  const r=await pool.query("SELECT attachment FROM chat_messages WHERE thread_id=$1 AND attachment->>'id'=$2",[req.params.id,req.params.fileId]);
  const a=r.rows[0]?.attachment;if(!a)return res.status(404).end();
  res.set({'Cache-Control':'no-store','Content-Type':a.mime,'Content-Disposition':'inline','X-Content-Type-Options':'nosniff'});const stream=createReadStream(filePath(a.key));stream.on('error',()=>{if(!res.headersSent)res.status(404).end();else res.destroy()});stream.pipe(res);
 });
 app.get('/api/chat/threads/:id/files/:fileId',visitor,file);
 app.get('/api/admin/chat/threads/:id/files/:fileId',admin,file);
}
