import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {useApp} from '../main';
import {usesBackend} from '../lib/api';
import RequestRow from '../components/RequestRow';

export default function ComplaintStore({stage}){
 const {storedItems,lifecycleReady,loadState}=useApp(),[search,setSearch]=useState('');
 const backup=stage==='backup';
 const rows=storedItems.filter(c=>c.storage_stage===stage&&[c.ref,c.type,c.userName,c.email,c.mobile].some(v=>String(v||'').toLowerCase().includes(search.toLowerCase().trim())));
 return <><Link className="back back-button" to="/complaints">← All complaints</Link><p className="eyebrow">REQUESTS / {backup?'FINAL STAGE':'RECOVERY'}</p><h1 className="page-title">{backup?'Data Backup':'Deleted Store'}</h1><div className="store-links"><Link to={backup?'/deleted-store':'/data-backup'}>{backup?'← Deleted Store':'Data Backup →'}</Link></div><p className="help">{backup?'Requests here can be restored to Deleted Store or permanently deleted.':'Requests here can be restored to Complaints or moved to Data Backup.'}</p><label className="sr-only" htmlFor="store-search">Search requests</label><input id="store-search" className="search" type="search" placeholder="Search name, reference or email" value={search} onChange={e=>setSearch(e.target.value)}/><div className="section-head"><h2>Requests</h2><span className="sub">{loadState==='ready'?rows.length+' shown':''}</span></div><div className="list">{!usesBackend?<div className="panel empty">This feature requires the shared backend.</div>:loadState==='loading'?<div className="panel empty">Loading…</div>:loadState==='error'?<div className="panel empty">Requests unavailable.</div>:!lifecycleReady?<div className="panel empty">Update the backend to use this feature.</div>:rows.length?rows.map(c=><RequestRow key={c.id} item={c}/>):<div className="panel empty">No requests here.</div>}</div></>;
}
