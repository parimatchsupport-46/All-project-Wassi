import React,{useState,useEffect} from 'react';
import {Link,useParams} from 'react-router-dom';
import {doc,updateDoc} from 'firebase/firestore';
import {ref,getBytes} from 'firebase/storage';
import {db,storage} from '../lib/firebase';
import {useApp} from '../main';
import {projectName} from '../lib/data';
import Icon from '../components/Icons';

export default function Complaint(){
 const {id}=useParams(),{items,loadState,notify}=useApp(),c=items.find(x=>x.id===id);
 const [status,setStatus]=useState('new'),[busy,setBusy]=useState(false);
 useEffect(()=>{if(c)setStatus(c.status||'new')},[c?.id,c?.status]);
 async function copy(label,value){try{await navigator.clipboard.writeText(String(value));notify(label+' copied.','success')}catch{notify('Could not copy. Please select and copy manually.')}}
 async function save(e){e.preventDefault();setBusy(true);try{await updateDoc(doc(db,c.collectionName,c.docId),{status});notify('Status updated.','success')}catch{notify('Could not update status. Check your permissions.')}finally{setBusy(false)}}
 async function download(file){
  try{
   if(!/^parimatch-attachments\/[0-9a-f-]{36}\/[0-9a-f-]{36}$/i.test(file.path||'')) throw Error('Invalid attachment path');
   const data=await getBytes(ref(storage,file.path),4*1024*1024);
   const mime=/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(file.contentType)?file.contentType:'application/octet-stream';
   const url=URL.createObjectURL(new Blob([data],{type:mime}));const a=document.createElement('a');a.href=url;a.download=file.name||'attachment';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{notify('Could not download attachment. Check Storage permissions.')}
 }
 if(loadState==='loading')return <div className="empty">Loading…</div>;
 if(!c)return <><Link className="back back-button" to="/complaints"><Icon name="back" size={19}/><span>All complaints</span></Link><div className="panel empty">{loadState==='error'?'Request unavailable.':'Request not found.'}</div></>;
 const email=c.type==='Email Verification';
 const labels={userName:'Username',mobile:'Mobile Number',email:'Email ID',code:'Code',depositAmount:'Deposit amount',withdrawalAmount:'Withdrawal amount',message:'Message'};
 const details=c.project==='parimatch'?Object.entries(c.details||{}).map(([key,value])=>[labels[key]||key,String(value??''),['mobile','email','code'].includes(key)]):[
  ['Username',c.userName],[email?'WhatsApp Number':'Mobile Number',c.mobile,true],['Email ID',c.email,true],['Game password',c.code],['Support code',c.supportCode,true],...(email?[['Email Address',c.verifyEmail]]:[['Amount',c.amount],['Problem',c.problem]])
 ];
 const fields=[['Reference',c.ref],['Type',c.type],...details,['Submitted',c.createdAt?new Date(c.createdAt).toLocaleString('en-IN'):'']];
 const image=typeof c.imageThumb==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(c.imageThumb)?c.imageThumb:null;
 return <><Link className="back back-button" to="/complaints"><Icon name="back" size={19}/><span>All complaints</span></Link><p className="eyebrow">{projectName(c.project).toUpperCase()} / SUPPORT</p><h1 className="page-title">Request details</h1><div className="section-head"><h2>Information</h2></div><div className="panel detail-grid">{fields.map(([label,value,canCopy])=><div className="detail-item copy-row" key={label}><div><small>{label}</small><strong>{value||<span className="missing">Not provided</span>}</strong></div>{canCopy&&value&&<button className="copy-btn" type="button" onClick={()=>copy(label,value)} aria-label={'Copy '+label}><Icon name="copy" size={18}/> Copy</button>}</div>)}{c.project==='parimatch'?Object.entries(c.files||{}).map(([key,file])=><div className="detail-item copy-row" key={key}><div><small>{key.replace(/([A-Z])/g,' $1')}</small><strong>{file.name||'Attachment'}</strong></div><button className="copy-btn" type="button" onClick={()=>download(file)}>Download</button></div>):<div className="detail-item"><small>Attachment</small><strong>{c.imageName||'Not provided'}</strong>{image&&<img className="preview" src={image} alt="Submitted complaint attachment thumbnail"/>}</div>}</div><form className="panel" style={{marginTop:14}} onSubmit={save}><label className="form-label" htmlFor="status">Update status</label><div className="switch-row"><select id="status" className="field" value={status} onChange={e=>setStatus(e.target.value)}><option value="new">New</option><option value="in-progress">In progress</option><option value="resolved">Resolved</option></select><button className="btn" disabled={busy}>{busy?'Saving…':'Save'}</button></div></form></>;
}
