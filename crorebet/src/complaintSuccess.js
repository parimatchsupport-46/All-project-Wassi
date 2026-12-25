import {startChat} from './projectChat'
import './success-timer.css'
export function showComplaintSuccess(profile){
 const overlay=document.createElement('div');overlay.className='success-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','complaint-success-title');
 overlay.innerHTML='<div class="success-box"><div class="success-check" aria-hidden="true">✓</div><h2 id="complaint-success-title">Complaint submitted!</h2><p>Your request was sent successfully.</p><p class="success-info">Opening support chat…</p><div class="success-track" aria-label="Opening chat in 3 seconds"><span></span></div></div>';
 document.body.appendChild(overlay);
 async function go(){overlay.classList.add('leaving');try{await startChat('crorebet',window.RAILWAY_API_BASE_URL,profile)}catch(err){overlay.classList.remove('leaving');const box=overlay.querySelector('.success-box');box.querySelector('.success-info').textContent='Your complaint is saved, but chat could not connect. Do not submit again.';box.querySelector('.success-track')?.remove();let error=box.querySelector('[role="alert"]');if(!error){error=document.createElement('p');error.setAttribute('role','alert');box.appendChild(error)}error.textContent=err.message||'Unable to connect chat.';if(!box.querySelector('button')){const retry=document.createElement('button');retry.type='button';retry.textContent='Retry chat';retry.onclick=go;box.appendChild(retry);const link=document.createElement('a');link.href='/chat.html?manual=1';link.textContent=' Enter chat details manually';box.appendChild(link)}}}
 setTimeout(()=>overlay.classList.add('leaving'),2700);setTimeout(go,3000);
}
