import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import pg from 'pg';
import {randomUUID,randomBytes,createHash} from 'node:crypto';
import {mkdir,writeFile,unlink} from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import {fileTypeFromBuffer} from 'file-type';
import { installChat } from './chat.js';
import { installHandoff } from './handoff.js';
import { installExternalChatAlerts } from './external-chat-alerts.js';
import { installTelegram } from './telegram.js';
import { installComplaintLifecycle } from './complaint-lifecycle.js';

const {DATABASE_URL,ADMIN_EMAIL,ADMIN_PASSWORD_HASH,ALLOWED_ORIGINS,UPLOAD_DIR}=process.env;
if(!DATABASE_URL||!ADMIN_EMAIL||!ADMIN_PASSWORD_HASH||!ALLOWED_ORIGINS||!UPLOAD_DIR){console.error('Missing required backend environment variables. See backend/.env.example.');process.exit(1)}
const allowed=ALLOWED_ORIGINS.split(',').map(x=>x.trim()).filter(Boolean);
const pool=new pg.Pool({connectionString:DATABASE_URL});
if(!path.isAbsolute(UPLOAD_DIR)) throw Error('UPLOAD_DIR must be an absolute path');
const uploadRoot=path.resolve(UPLOAD_DIR);
function filePath(key){if(!/^[0-9a-f-]{36}\/[0-9a-f-]{36}$/i.test(key))throw Error('Invalid file key');return path.join(uploadRoot,key)}
const app=express();app.set('trust proxy',1);app.use(helmet());
app.use(cors({origin(origin,done){if(!origin||allowed.includes(origin))return done(null,true);done(new Error('Origin not allowed'))},methods:['GET','POST','PATCH'],allowedHeaders:['Content-Type','Authorization']}));
app.use(express.json({limit:'128kb'}));
app.use('/api/',rateLimit({windowMs:15*60*1000,limit:300,standardHeaders:'draft-7',legacyHeaders:false,skip:req=>req.path.startsWith('/chat/')||req.path.startsWith('/admin/chat/')}));
const submitLimit=rateLimit({windowMs:15*60*1000,limit:20,standardHeaders:'draft-7',legacyHeaders:false});
const loginLimit=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-7',legacyHeaders:false});
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:5,fields:1,fieldSize:65536}});
const sha=value=>createHash('sha256').update(value).digest('hex');
async function admin(req,res,next){try{const header=req.get('authorization')||'';const token=header.startsWith('Bearer ')?header.slice(7):'';if(!/^[a-f0-9]{64}$/.test(token))return res.status(401).json({error:'Please sign in.'});const result=await pool.query('SELECT 1 FROM admin_sessions WHERE token_hash=$1 AND expires_at>now()',[sha(token)]);if(!result.rowCount)return res.status(401).json({error:'Session expired. Please sign in again.'});req.sessionHash=sha(token);next()}catch(e){next(e)}}
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
function cleanDetails(details){
 if(!details||Array.isArray(details)||typeof details!=='object')throw new Error('Invalid complaint details.');
 const allowedFields=['userName','mobile','email','code','depositAmount','withdrawalAmount','amount','problem','problemValue','verifyEmail','message'];
 const cleaned={};for(const key of allowedFields)if(details[key]!=null){const value=String(details[key]);if(value.length>4000)throw new Error('A field is too long.');cleaned[key]=value}
 if(!cleaned.userName||!cleaned.mobile||!cleaned.email)throw new Error('Name, mobile and email are required.');
 return cleaned;
}
async function init(){await pool.query(`CREATE TABLE IF NOT EXISTS admin_sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS complaints (id uuid PRIMARY KEY, project text NOT NULL, type text NOT NULL, title text NOT NULL, ref text NOT NULL, details jsonb NOT NULL, files jsonb NOT NULL DEFAULT '[]'::jsonb, status text NOT NULL DEFAULT 'new', created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE complaints ADD COLUMN IF NOT EXISTS storage_stage text NOT NULL DEFAULT 'active';
CREATE INDEX IF NOT EXISTS complaints_project_created ON complaints(project, created_at DESC);
CREATE TABLE IF NOT EXISTS app_settings (key text PRIMARY KEY, value text NOT NULL);`)}
app.get('/api/health',(_req,res)=>res.json({ok:true}));
app.post('/api/login',loginLimit,wrap(async(req,res)=>{const email=String(req.body?.email||'').trim().toLowerCase(),password=String(req.body?.password||'');if(email.length>254||password.length>256||email!==ADMIN_EMAIL.trim().toLowerCase()||!await bcrypt.compare(password,ADMIN_PASSWORD_HASH))return res.status(401).json({error:'Incorrect email or password.'});const token=randomBytes(32).toString('hex');await pool.query("INSERT INTO admin_sessions(token_hash,expires_at) VALUES($1,'infinity'::timestamptz)",[sha(token)]);res.set('Cache-Control','no-store').json({token,email});}));
app.post('/api/logout',admin,wrap(async(req,res)=>{await pool.query('DELETE FROM admin_sessions WHERE token_hash=$1',[req.sessionHash]);res.json({ok:true})}));
app.get('/api/session',admin,(_req,res)=>res.set('Cache-Control','no-store').json({email:ADMIN_EMAIL}));
const telegram=installTelegram({app,pool,admin,wrap});
app.post('/api/complaints',submitLimit,upload.array('files',5),wrap(async(req,res)=>{
 let input;try{input=JSON.parse(req.body.payload||'')}catch{return res.status(400).json({error:'Invalid complaint.'})}
 if(!['crorebet','parimatch','starkbet'].includes(input.project)||typeof input.type!=='string'||input.type.length>100||typeof input.ref!=='string'||input.ref.length>100)return res.status(400).json({error:'Invalid complaint.'});
 let details;try{details=cleanDetails(input.details)}catch(e){return res.status(400).json({error:e.message})}
 const id=randomUUID(),stored=[];try{
  let fileIndex=0;for(const file of req.files||[]){const label=Array.isArray(input.fileLabels)?String(input.fileLabels[fileIndex++]||'attachment').slice(0,60):'attachment';const kind=await fileTypeFromBuffer(file.buffer);if(!kind||!['image/jpeg','image/png','image/gif','image/webp','application/pdf'].includes(kind.mime))throw Object.assign(new Error('Only JPEG, PNG, GIF, WebP and PDF files are allowed.'),{status:400});const key=`${id}/${randomUUID()}`;await mkdir(path.join(uploadRoot,id),{recursive:true,mode:0o700});await writeFile(filePath(key),file.buffer,{flag:'wx',mode:0o600});stored.push({id:randomUUID(),key,label,name:file.originalname.slice(0,180),mime:kind.mime,size:file.size})}
  await pool.query('INSERT INTO complaints(id,project,type,title,ref,details,files) VALUES($1,$2,$3,$4,$5,$6,$7)',[id,input.project,input.type,String(input.title||input.type).slice(0,150),input.ref,JSON.stringify(details),JSON.stringify(stored)]);
 }catch(e){await Promise.allSettled(stored.map(f=>unlink(filePath(f.key))));throw e}
 res.status(201).json({id,ref:input.ref});
 void telegram.send('complaints',`New complaint · ${input.project} · ${input.type} · ${input.ref}`).catch(()=>{});
}));
app.get('/api/admin/complaints',admin,wrap(async(req,res)=>{const stage=req.query.stage||'active';if(!['active','deleted','backup'].includes(stage))return res.status(400).json({error:'Invalid stage.'});const result=await pool.query('SELECT id, project, type, title, ref, details, status, storage_stage, created_at, files FROM complaints WHERE storage_stage=$1 ORDER BY created_at DESC',[stage]);res.set('Cache-Control','no-store').json(result.rows.map(r=>({...r,files:r.files.map(({key,...safe})=>safe)})))}));
installComplaintLifecycle({app,pool,admin,wrap,uploadRoot});
app.patch('/api/admin/complaints/:id',admin,wrap(async(req,res)=>{if(!/^[0-9a-f-]{36}$/i.test(req.params.id)||!['new','in-progress','resolved'].includes(req.body?.status))return res.status(400).json({error:'Invalid update.'});const r=await pool.query("UPDATE complaints SET status=$1 WHERE id=$2 AND storage_stage='active' RETURNING id",[req.body.status,req.params.id]);if(!r.rowCount)return res.status(404).json({error:'Not found.'});res.json({ok:true})}));
app.get('/api/admin/complaints/:id/files/:fileId',admin,wrap(async(req,res)=>{if(!/^[0-9a-f-]{36}$/i.test(req.params.id)||!/^[0-9a-f-]{36}$/i.test(req.params.fileId))return res.status(400).end();const r=await pool.query('SELECT files FROM complaints WHERE id=$1',[req.params.id]);const file=r.rows[0]?.files.find(x=>x.id===req.params.fileId);if(!file)return res.status(404).json({error:'Not found.'});res.set({'Cache-Control':'no-store','Content-Type':file.mime,'Content-Disposition':'attachment','X-Content-Type-Options':'nosniff'});const stream=createReadStream(filePath(file.key));stream.on('error',()=>{if(!res.headersSent)res.status(404).end();else res.destroy()});stream.pipe(res)}));
app.get('/api/public/live-chat',wrap(async(_req,res)=>{const r=await pool.query("SELECT value FROM app_settings WHERE key='crorebet_live_chat'");res.json({url:r.rows[0]?.value||null})}));
app.get('/api/admin/live-chat',admin,wrap(async(_req,res)=>{const r=await pool.query("SELECT value FROM app_settings WHERE key='crorebet_live_chat'");res.json({url:r.rows[0]?.value||''})}));
app.post('/api/admin/live-chat',admin,wrap(async(req,res)=>{let url;try{url=new URL(req.body?.url);if(url.protocol!=='https:'||url.username||url.password||url.href.length>2048)throw Error()}catch{return res.status(400).json({error:'Enter a valid HTTPS URL.'})}await pool.query("INSERT INTO app_settings(key,value) VALUES('crorebet_live_chat',$1) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value",[url.href]);res.json({ok:true})}));
installChat({app, pool, admin, upload, wrap, sha, uploadRoot, filePath, telegram});
installHandoff({app,pool,wrap,sha});
const externalChatAlerts=installExternalChatAlerts({app,pool,wrap,telegram});
app.use((error,_req,res,_next)=>{console.error('Request failed:',error.message);if(res.headersSent)return;res.status(error.status||400).json({error:error instanceof multer.MulterError?'File too large or too many files.':error.status===400?error.message:'Request failed. Please try again.'})});
mkdir(uploadRoot,{recursive:true,mode:0o700}).then(init).then(async()=>{await pool.query(`CREATE TABLE IF NOT EXISTS external_chat_alerts (event_key text PRIMARY KEY, project text NOT NULL, kind text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), last_attempt_at timestamptz, sent_at timestamptz); CREATE INDEX IF NOT EXISTS external_chat_alerts_pending ON external_chat_alerts(sent_at,created_at); CREATE TABLE IF NOT EXISTS chat_handoffs (token_hash text PRIMARY KEY, profile jsonb NOT NULL, expires_at timestamptz NOT NULL); CREATE INDEX IF NOT EXISTS chat_handoffs_expiry ON chat_handoffs(expires_at); CREATE TABLE IF NOT EXISTS chat_threads (id uuid PRIMARY KEY, project text NOT NULL, user_name text NOT NULL, mobile text NOT NULL, email text NOT NULL, visitor_token_hash text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()); ALTER TABLE chat_threads ADD COLUMN IF NOT EXISTS unread boolean NOT NULL DEFAULT false; CREATE INDEX IF NOT EXISTS chat_threads_updated ON chat_threads(updated_at DESC); CREATE TABLE IF NOT EXISTS chat_messages (id uuid PRIMARY KEY, thread_id uuid NOT NULL REFERENCES chat_threads(id), sender text NOT NULL, body text NOT NULL DEFAULT '', attachment jsonb, created_at timestamptz NOT NULL DEFAULT now()); CREATE INDEX IF NOT EXISTS chat_messages_thread ON chat_messages(thread_id, created_at);`)}).then(()=>{const purge=()=>pool.query('DELETE FROM chat_handoffs WHERE expires_at < now()').catch(()=>console.error('Expired handoff cleanup failed'));purge();setInterval(purge,5*60*1000).unref();externalChatAlerts.start();app.listen(Number(process.env.PORT)||3000,process.env.HOST||'127.0.0.1',()=>console.log('Backend listening'))}).catch(e=>{console.error('Database initialization failed:',e.message);process.exit(1)});
