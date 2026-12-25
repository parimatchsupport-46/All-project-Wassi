import {useEffect,useRef,useState} from 'react'
import {startChat} from '../projectChat'
import './success-timer.css'
export default function SubmitSuccessPopup({open,project,profile,base}) {
 const [closing,setClosing]=useState(false),[failed,setFailed]=useState(''),started=useRef(false),latest=useRef(profile)
 latest.current=profile
 useEffect(()=>{
  if(!open){started.current=false;setClosing(false);setFailed('');return}
  const close=setTimeout(()=>setClosing(true),2700)
  const transfer=setTimeout(async()=>{if(started.current)return;started.current=true;try{await startChat(project,base,latest.current)}catch(e){setFailed(e.message||'Unable to connect chat.');setClosing(false)}},3000)
  return()=>{clearTimeout(close);clearTimeout(transfer)}
 },[open,project,base])
 async function retry(){setFailed('');setClosing(true);try{await startChat(project,base,latest.current)}catch(e){setFailed(e.message||'Unable to connect chat.');setClosing(false)}}
 if(!open)return null
 return <div className={'success-overlay'+(closing?' leaving':'')} role="dialog" aria-modal="true" aria-labelledby="success-title"><div className="success-box"><div className="success-check" aria-hidden="true">✓</div><h2 id="success-title">Complaint submitted!</h2><p>Your request was sent successfully.</p><p>{failed?'Your complaint is saved, but chat could not connect. Do not submit again.':'Opening support chat…'}</p>{failed?<><p role="alert">{failed}</p><button type="button" onClick={retry}>Retry chat</button><p><a href={project==='parimatch'?'/live-chat?manual=1':'/live-chat?manual=1'}>Enter chat details manually</a></p></>:<div className="success-track" aria-label="Opening chat in 3 seconds"><span/></div>}</div></div>
}
