import React, {createContext,useCallback,useContext,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Navigate,NavLink,Link} from 'react-router-dom';
import {onAuthStateChanged,signOut} from 'firebase/auth';
import {collection,onSnapshot} from 'firebase/firestore';
import {auth,db} from './lib/firebase';
import {usesBackend,api,getToken,normalizeComplaint} from './lib/api';
import Icon from './components/Icons';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';
import Complaint from './pages/Complaint';
import Projects from './pages/Projects';
import Settings from './pages/Settings';
import Chats from './pages/Chats';
import '../css/app.css';
import './react.css';

const Context=createContext(null);export const useApp=()=>useContext(Context);
function App(){
 const [authState,setAuthState]=useState({loading:true,user:null});const [items,setItems]=useState([]);const [loadState,setLoadState]=useState('loading');const [sourceStates,setSourceStates]=useState({crorebet:'loading',parimatch:'loading',starkbet:'not-connected'});const [toast,setToast]=useState(null);
 const notify=useCallback((text,kind='error')=>setToast({text,kind,id:Date.now()}),[]);
 useEffect(()=>{if(!toast)return;let t=setTimeout(()=>setToast(null),3500);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>{if(usesBackend)return;return onAuthStateChanged(auth,async user=>{if(!user){setAuthState({loading:false,user:null});return}try{if(user.uid!=='rAgVao9W4sPqQ7XwnaThRRsCv422'){await signOut(auth);notify('This account does not have admin access.');return}setAuthState({loading:false,user})}catch(e){await signOut(auth);notify('Could not verify admin access.')} })},[notify]);
 useEffect(()=>{
  if(!usesBackend)return;
  let active=true;async function check(){if(!getToken()){if(active)setAuthState({loading:false,user:null});return}try{const r=await api('/api/session');const user=await r.json();if(active)setAuthState({loading:false,user})}catch{if(active)setAuthState({loading:false,user:null})}}
  check();window.addEventListener('backend-auth-change',check);return()=>{active=false;window.removeEventListener('backend-auth-change',check)};
 },[]);
 useEffect(()=>{
  if(usesBackend){
    if(!authState.user){setItems([]);setLoadState('loading');return}
    let active=true;async function load(){try{const response=await api('/api/admin/complaints');const data=await response.json();if(active){setItems(data.map(normalizeComplaint).sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)));setSourceStates({crorebet:'ready',parimatch:'ready',starkbet:'ready'});setLoadState('ready')}}catch(e){if(active){setLoadState('error');setSourceStates({crorebet:'error',parimatch:'error',starkbet:'error'});notify(e.message)}}}
    setLoadState('loading');load();const timer=setInterval(load,15000);return()=>{active=false;clearInterval(timer)};
  }
  if(!authState.user){setItems([]);setLoadState('loading');setSourceStates({crorebet:'loading',parimatch:'loading',starkbet:'not-connected'});return}
  let snapshots={crorebet:[],parimatch:[]},states={crorebet:'loading',parimatch:'loading',starkbet:'not-connected'};
  setLoadState('loading');setSourceStates({...states});
  function refresh(){
    setSourceStates({...states});
    setItems([...snapshots.crorebet,...snapshots.parimatch].sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)));
    const values=[states.crorebet,states.parimatch];
    setLoadState(values.includes('loading')?'loading':values.every(s=>s==='error')?'error':'ready');
  }
  const sources=[['crorebet','complaints'],['parimatch','parimatch_complaints']];
  const unsubs=sources.map(([project,name])=>onSnapshot(collection(db,name),snapshot=>{
    snapshots[project]=snapshot.docs.map(d=>({...d.data(),docId:d.id,id:project+':'+d.id,project,collectionName:name}));
    states[project]='ready';refresh();
  },error=>{
    snapshots[project]=[];states[project]='error';refresh();
    const label=project==='crorebet'?'Crorebet':'Parimatch';
    notify(label+' requests could not load'+(error.code==='permission-denied'?': check Firestore rules.':'. Check connection and Firebase setup.'));
  }));
  return ()=>unsubs.forEach(stop=>stop());
 },[authState.user,notify]);
 const val={user:authState.user,items,loadState,sourceStates,notify};
 return <Context.Provider value={val}><div className="app">{authState.loading?<div className="message">Checking access…</div>:authState.user?<><header className="topbar"><Link className="brand" to="/"><span className="brand-mark"><Icon name="rocket"/></span><span className="brand-text"><strong>ROCKET UP</strong><small>WORKSPACE</small></span></Link><span className="avatar"><Icon name="user" size={21}/></span></header><main className="main"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/complaints" element={<Complaints/>}/><Route path="/complaints/:id" element={<Complaint/>}/><Route path="/projects" element={<Projects/>}/><Route path="/settings" element={<Settings/>}/><Route path="/chats" element={<Chats/>}/><Route path="/chats/:chatId" element={<Chats/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><nav className="nav" aria-label="Main navigation">{[['/','Home','home'],['/complaints','Complaints','complaints'],['/projects','Projects','projects'],['/chats','Chats','chat'],['/settings','Settings','settings']].map(([to,label,icon])=><NavLink key={to} to={to} end={to==='/'}><Icon name={icon}/><span>{label}</span></NavLink>)}</nav></>:<Login/>}</div>{toast&&<div key={toast.id} className={'app-toast visible '+(toast.kind==='success'?'is-success':'')} role="status">{toast.text}</div>}</Context.Provider>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);

// HTTPS production only; the worker does not cache private admin data.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
