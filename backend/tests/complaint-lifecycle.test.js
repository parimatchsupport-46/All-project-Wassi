import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {installComplaintLifecycle} from '../src/complaint-lifecycle.js';

const id='01234567-0123-4123-8123-0123456789ab';
test('authenticated staged recovery, conflict and permanent filesystem removal',async()=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'complaints-test-'));
 const dir=path.join(root,id);await mkdir(dir);await writeFile(path.join(dir,'image'),'image');
 let stage='active',snapshot;
 const pool={async connect(){return {async query(sql,args=[]){
  if(sql==='BEGIN'){snapshot=stage;return {}}
  if(sql==='ROLLBACK'){stage=snapshot;return {}}
  if(sql==='COMMIT')return {};
  if(sql.startsWith('SELECT'))return stage===null?{rowCount:0,rows:[]}:{rowCount:1,rows:[{storage_stage:stage}]};
  if(sql.startsWith('UPDATE')){stage=args[0];return {rowCount:1}}
  if(sql.startsWith('DELETE')){stage=null;return {rowCount:1}}
  throw Error('Unexpected query '+sql);
 },release(){}}}};
 const app=express();app.use(express.json());
 const admin=(req,res,next)=>req.get('Authorization')==='Bearer test'?next():res.status(401).json({error:'Unauthorized'});
 const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
 let fail=false;
 installComplaintLifecycle({app,pool,admin,wrap,uploadRoot:root,removeDirectory:async(...args)=>{if(fail)throw Error('mock failure');await rm(...args)}});
 const server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
 const base=`http://127.0.0.1:${server.address().port}`;
 const move=(action,auth=true)=>fetch(base+'/api/admin/complaints/'+id+'/lifecycle',{method:'POST',headers:{'content-type':'application/json',...(auth?{authorization:'Bearer test'}:{})},body:JSON.stringify({action})});
 try{
  assert.equal((await move('trash',false)).status,401);assert.equal(stage,'active');
  assert.equal((await move('purge')).status,409);
  assert.equal((await move('trash')).status,200);assert.equal(stage,'deleted');assert.equal(await readFile(path.join(dir,'image'),'utf8'),'image');
  assert.equal((await move('restore')).status,200);assert.equal(stage,'active');
  assert.equal((await move('trash')).status,200);assert.equal((await move('backup')).status,200);assert.equal(stage,'backup');
  assert.equal((await move('unbackup')).status,200);assert.equal(stage,'deleted');
  assert.equal((await move('backup')).status,200);
  fail=true;assert.equal((await move('purge')).status,500);assert.equal(stage,'backup');assert.equal(await readFile(path.join(dir,'image'),'utf8'),'image');
  fail=false;assert.equal((await move('purge')).status,200);assert.equal(stage,null);await assert.rejects(readFile(path.join(dir,'image')),{code:'ENOENT'});
  assert.equal((await move('purge')).status,404);
 }finally{server.closeAllConnections?.();await new Promise(resolve=>server.close(resolve));await rm(root,{recursive:true,force:true})}
});
