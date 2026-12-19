import React, {createContext,useCallback,useContext,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Navigate,NavLink,Link} from 'react-router-dom';
import {onAuthStateChanged,signOut} from 'firebase/auth';
import {collection,onSnapshot} from 'firebase/firestore';
import {auth,db} from './lib/firebase';
import Icon from './components/Icons';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';
import Complaint from './pages/Complaint';
import Projects from './pages/Projects';
import Settings from './pages/Settings';
import '../css/app.css';
import './react.css';

const Context=createContext(null);export const useApp=()=>useContext(Context);
function App(){
 const [authState,setAuthState]=useState({loading:true,user:null});const [items,setItems]=useState([]);const [loadState,setLoadState]=useState('loading');const [toast,setToast]=useState(null);
 const notify=useCallback((text,kind='error')=>setToast({text,kind,id:Date.now()}),[]);
 useEffect(()=>{if(!toast)return;let t=setTimeout(()=>setToast(null),3500);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>onAuthStateChanged(auth,async user=>{if(!user){setAuthState({loading:false,user:null});return}try{if(user.uid!=='rAgVao9W4sPqQ7XwnaThRRsCv422'){await signOut(auth);notify('This account does not have admin access.');return}setAuthState({loading:false,user})}catch(e){await signOut(auth);notify('Could not verify admin access.')} }),[notify]);
 useEffect(()=>{
  if(!authState.user){setItems([]);setLoadState('loading');return}
  setLoadState('loading');let snapshots={crorebet:null,parimatch:null},failed=false;
  const sources=[['crorebet','complaints'],['parimatch','parimatch_complaints']];
  const unsubs=sources.map(([project,name])=>onSnapshot(collection(db,name),snapshot=>{
    snapshots[project]=snapshot.docs.map(d=>({...d.data(),docId:d.id,id:project+':'+d.id,project,collectionName:name}));
    if(snapshots.crorebet&&snapshots.parimatch&&!failed){setItems([...snapshots.crorebet,...snapshots.parimatch].sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)));setLoadState('ready')}
  },()=>{failed=true;setLoadState('error');notify('Could not load complaints. Check Firestore rules.')}));
  return ()=>unsubs.forEach(stop=>stop());
 },[authState.user,notify]);
 const val={user:authState.user,items,loadState,notify};
 return <Context.Provider value={val}><div className="app">{authState.loading?<div className="message">Checking access…</div>:authState.user?<><header className="topbar"><Link className="brand" to="/"><span className="brand-mark"><Icon name="rocket"/></span><span className="brand-text"><strong>8740 Admin</strong><small>WORKSPACE</small></span></Link><span className="avatar"><Icon name="user" size={21}/></span></header><main className="main"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/complaints" element={<Complaints/>}/><Route path="/complaints/:id" element={<Complaint/>}/><Route path="/projects" element={<Projects/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><nav className="nav" aria-label="Main navigation">{[['/','Home','home'],['/complaints','Complaints','complaints'],['/projects','Projects','projects'],['/settings','Settings','settings']].map(([to,label,icon])=><NavLink key={to} to={to} end={to==='/'}><Icon name={icon}/><span>{label}</span></NavLink>)}</nav></>:<Login/>}</div>{toast&&<div key={toast.id} className={'app-toast visible '+(toast.kind==='success'?'is-success':'')} role="status">{toast.text}</div>}</Context.Provider>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
