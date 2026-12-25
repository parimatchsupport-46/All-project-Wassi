import React,{useState,useEffect} from 'react';
import {Link,useParams,useNavigate} from 'react-router-dom';
import {doc,updateDoc} from 'firebase/firestore';
import {ref,getBytes} from 'firebase/storage';
import {db,storage} from '../lib/firebase';
import {usesBackend,api} from '../lib/api';
import {useApp} from '../main';
import {projectName} from '../lib/data';
import Icon from '../components/Icons';
import {loadImage,clearImages} from '../lib/imageCache';

function BackendImage({complaintId,file,notify}){
 const [url,setUrl]=useState('');
 useEffect(()=>{let alive=true;if(!/^image\/(jpeg|png|gif|webp)$/.test(file.mime||''))return;loadImage('/api/admin/complaints/'+encodeURIComponent(complaintId)+'/files/'+encodeURIComponent(file.id)).then(x=>{if(alive)setUrl(x.url)}).catch(()=>{if(alive)notify('Could not load image.')});return()=>{alive=false}},[complaintId,file.id,file.mime]);
 return url?<img className="preview" src={url} alt={file.name||'Complaint image'}/>:null;
}

export default function Complaint(){
 const {id}=useParams(),navigate=useNavigate(),{items,storedItems,lifecycleReady,loadState,notify}=useApp(),c=[...items,...storedItems].find(x=>x.id===id);
 const [status,setStatus]=useState('new'),[busy,setBusy]=useState(false);
 useEffect(()=>{if(c)setStatus(c.status||'new')},[c?.id,c?.status]);
 async function copy(label,value){try{let copied=false;if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(String(value));copied=true}catch{}}if(!copied){const field=document.createElement('textarea');field.value=String(value);field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();try{copied=document.execCommand('copy')}finally{field.remove()}if(!copied)throw Error('Copy unavailable')}notify(label+' copied.','success')}catch{notify('Could not copy. Please select and copy manually.')}}
 async function save(e){e.preventDefault();setBusy(true);try{if(usesBackend){await api('/api/admin/complaints/'+encodeURIComponent(c.id),{method:'PATCH',body:JSON.stringify({status})});c.status=status}else{await updateDoc(doc(db,c.collectionName,c.docId),{status})}notify('Status updated.','success')}catch{notify('Could not update status. Check your permissions.')}finally{setBusy(false)}}
 async function move(action,message,destination){if(!window.confirm(message))return;setBusy(true);try{await api('/api/admin/complaints/'+encodeURIComponent(c.id)+'/lifecycle',{method:'POST',body:JSON.stringify({action})});clearImages();window.dispatchEvent(new Event('complaints-changed'));notify(action==='purge'?'Permanently deleted.':'Request moved.','success');navigate(destination)}catch(e){notify(e.message)}finally{setBusy(false)}}
 async function download(file){
  try{
   if(usesBackend){const {url}=await loadImage('/api/admin/complaints/'+encodeURIComponent(c.id)+'/files/'+encodeURIComponent(file.id));const a=document.createElement('a');a.href=url;a.download=file.name||'attachment';document.body.appendChild(a);a.click();a.remove();return}
   if(!/^parimatch-attachments\/[0-9a-f-]{36}\/[0-9a-f-]{36}$/i.test(file.path||'')) throw Error('Invalid attachment path');
   const data=await getBytes(ref(storage,file.path),4*1024*1024);
   const mime=/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(file.contentType)?file.contentType:'application/octet-stream';
   const url=URL.createObjectURL(new Blob([data],{type:mime}));const a=document.createElement('a');a.href=url;a.download=file.name||'attachment';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{notify('Could not download attachment. Check Storage permissions.')}
 }
 if(loadState==='loading')return <div className="empty">Loading…</div>;
 if(!c)return <><Link className="back back-button" to="/complaints"><Icon name="back" size={19}/><span>All complaints</span></Link><div className="panel empty">{loadState==='error'?'Request unavailable.':'Request not found.'}</div></>;
 const stage=c.storage_stage||'active';
 const back=stage==='deleted'?'/deleted-store':stage==='backup'?'/data-backup':'/complaints';
 const email=c.type==='Email Verification';
 const labels={userName:'Username',mobile:'Mobile Number',email:'Email ID',code:'Password',depositAmount:'Deposit amount',withdrawalAmount:'Withdrawal amount',message:'Message'};
 const details=(usesBackend||c.project==='parimatch')?Object.entries(c.details||{}).map(([key,value])=>[labels[key]||key,String(value??''),['mobile','email','password'].includes(key)]):[
  ['Username',c.userName],[email?'WhatsApp Number':'Mobile Number',c.mobile,true],['Email ID',c.email,true],...(usesBackend?[]:[['Game password',c.code]]),['Password',c.supportCode,true],...(email?[['Email Address',c.verifyEmail]]:[['Amount',c.amount],['Problem',c.problem]])
 ];
 const fields=[['Reference',c.ref],['Type',c.type],...details,['Submitted',c.createdAt?new Date(c.createdAt).toLocaleString('en-IN'):'']];
 const image=typeof c.imageThumb==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(c.imageThumb)?c.imageThumb:null;
 return <><Link className="back back-button" to={back}><Icon name="back" size={19}/><span>{stage==='deleted'?'Deleted Store':stage==='backup'?'Data Backup':'All complaints'}</span></Link><p className="eyebrow">{projectName(c.project).toUpperCase()} / SUPPORT</p><h1 className="page-title">Request details</h1><div className="section-head"><h2>Information</h2></div><div className="panel detail-grid">{fields.map(([label,value,canCopy])=><div className="detail-item copy-row" key={label}><div><small>{label}</small><strong>{value||<span className="missing">Not provided</span>}</strong></div>{canCopy&&value&&<button className="copy-btn" type="button" onClick={()=>copy(label,value)} aria-label={'Copy '+label}><Icon name="copy" size={18}/> Copy</button>}</div>)}{usesBackend||c.project==='parimatch'?Object.entries(c.files||{}).map(([key,file])=><div className="detail-item attachment-card" key={key}><div><small>{(file.label||key).replace(/([A-Z])/g,' $1')}</small><strong>{file.name||'Attachment'}</strong>{usesBackend&&<BackendImage complaintId={c.id} file={file} notify={notify}/>}</div><button className="btn outline attachment-download" type="button" onClick={()=>download(file)}>↓ Download image</button></div>):<div className="detail-item"><small>Attachment</small><strong>{c.imageName||'Not provided'}</strong>{image&&<img className="preview" src={image} alt="Submitted complaint attachment thumbnail"/>}</div>}</div>{stage==='active'&&<form className="panel" style={{marginTop:14}} onSubmit={save}><label className="form-label" htmlFor="status">Update status</label><div className="switch-row"><select id="status" className="field" value={status} onChange={e=>setStatus(e.target.value)}><option value="new">New</option><option value="in-progress">In progress</option><option value="resolved">Resolved</option></select><button className="btn" disabled={busy}>{busy?'Saving…':'Save'}</button></div></form>}{usesBackend&&lifecycleReady&&<div className="panel lifecycle-actions">{stage==='active'?<button className="btn danger" disabled={busy} onClick={()=>move('trash','Move this request to Deleted Store?','/deleted-store')}>Delete request</button>:stage==='deleted'?<><button className="btn" disabled={busy} onClick={()=>move('restore','Restore this request to Complaints?','/complaints')}>Restore request</button><button className="btn outline" disabled={busy} onClick={()=>move('backup','Move this request to Data Backup?','/data-backup')}>Move to Data Backup</button></>:<><button className="btn" disabled={busy} onClick={()=>move('unbackup','Restore this request to Deleted Store?','/deleted-store')}>Restore to Deleted Store</button><button className="btn danger" disabled={busy} onClick={()=>move('purge','Permanently delete this request and its attachments? This cannot be undone.','/data-backup')}>Delete permanently</button><p className="help">Permanent deletion cannot be undone. Separate system backups are not erased.</p></>}</div>}</>;
}
