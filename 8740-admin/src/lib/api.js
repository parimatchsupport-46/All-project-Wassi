export const apiBase=(import.meta.env.VITE_API_BASE_URL||'').replace(/\/$/,'');
export const usesBackend=Boolean(apiBase);
const key='8740_admin_session';
export function getToken(){const old=sessionStorage.getItem(key);if(old&&!localStorage.getItem(key)){localStorage.setItem(key,old);sessionStorage.removeItem(key)}return localStorage.getItem(key)||''}
export function setToken(token){if(token)localStorage.setItem(key,token);else{localStorage.removeItem(key);sessionStorage.removeItem(key)}window.dispatchEvent(new Event('backend-auth-change'))}
export async function api(path,options={}){
 const headers=new Headers(options.headers||{}),token=getToken();if(token)headers.set('Authorization','Bearer '+token);
 if(options.body && !(options.body instanceof FormData) && !headers.has('Content-Type'))headers.set('Content-Type','application/json');
 const response=await fetch(apiBase+path,{...options,headers,cache:'no-store'});
 if(response.status===401 && token)setToken('');
 if(!response.ok){const value=await response.json().catch(()=>({}));throw new Error(value.error||'Request failed.')}
 return response;
}
export function normalizeComplaint(c){
 const d=c.details||{},files={};for(const f of c.files||[])files[f.id]=f;
 return {...c,project:c.project,createdAt:c.created_at,details:d,userName:d.userName,mobile:d.mobile,email:d.email,supportCode:d.code,amount:d.amount,problem:d.problem,verifyEmail:d.verifyEmail,files};
}
