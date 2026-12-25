import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import {installExternalChatAlerts} from '../src/external-chat-alerts.js';

// Isolated in-memory test. Firebase and Telegram never receive network requests.
test('verified chat events are queued once and sent without visitor details',async()=>{
 const events=new Map(),sent=[];
 const pool={async query(sql,args=[]){
  if(sql.startsWith('INSERT INTO external_chat_alerts')){if(!events.has(args[0]))events.set(args[0],{event_key:args[0],project:args[1],kind:args[2],sent_at:null,last_attempt_at:null});return {rows:[]}}
  if(sql.startsWith('SELECT event_key'))return {rows:[...events.values()].filter(e=>!e.sent_at&&!e.last_attempt_at)};
  if(sql.startsWith('UPDATE external_chat_alerts SET last_attempt_at')){events.get(args[0]).last_attempt_at=true;return {rows:[]}}
  if(sql.startsWith('UPDATE external_chat_alerts SET sent_at')){events.get(args[0]).sent_at=true;return {rows:[]}}
  if(sql.startsWith('DELETE FROM external_chat_alerts'))return {rows:[]};
  throw Error('Unexpected query');
 }};
 const telegram={async send(type,text){sent.push({type,text});return true}};
 const original=globalThis.fetch;
 globalThis.fetch=async(url,options={})=>{
  if(!String(url).startsWith('https://firestore.googleapis.com/'))return original(url,options);
  if(!String(options.headers?.Authorization||'').includes('valid-test-token'))return new Response('{}',{status:403});
  const fields=String(url).includes('/messages/')?{from:{stringValue:'user'},createdAt:{integerValue:String(Date.now())}}:{profile:{mapValue:{fields:{project:{stringValue:'parimatch'}}}},createdAt:{integerValue:String(Date.now())}};
  return new Response(JSON.stringify({fields}),{status:200,headers:{'Content-Type':'application/json'}});
 };
 const app=express();app.use(express.json());const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
 installExternalChatAlerts({app,pool,wrap,telegram});
 const server=await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s))});
 try{
  const url=`http://127.0.0.1:${server.address().port}/api/external-chat-alerts`;
  const chatId='v2_11111111-1111-4111-8111-111111111111',good='valid-test-token'+'x'.repeat(80),bad='not-allowed-'+'x'.repeat(80);
  async function post(token,payload){return original(url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify(payload)})}
  assert.equal((await post(bad,{kind:'new',chatId})).status,403);
  assert.equal((await post(good,{kind:'new',chatId})).status,202);
  for(let i=0;i<30&&!sent.length;i++)await new Promise(r=>setTimeout(r,10));
  assert.deepEqual(sent,[{type:'chats',text:'New chat · Parimatch'}]);
  assert.equal((await post(good,{kind:'new',chatId})).status,202);
  await new Promise(r=>setTimeout(r,30));assert.equal(sent.length,1);
  assert.equal((await post(good,{kind:'message',chatId,messageId:'AbCdEfGhIjKlMnOpQrSt'})).status,202);
  for(let i=0;i<30&&sent.length<2;i++)await new Promise(r=>setTimeout(r,10));
  assert.deepEqual(sent[1],{type:'chats',text:'New user message · Parimatch'});
 }finally{globalThis.fetch=original;await new Promise(resolve=>server.close(resolve))}
});
