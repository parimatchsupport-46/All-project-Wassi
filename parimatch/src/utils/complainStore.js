import { initializeApp, getApps } from 'firebase/app'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { getStorage, ref, uploadBytes } from 'firebase/storage'
const firebaseConfig = {
  apiKey: 'AIzaSyAK1W1zWnPcmV-SZLzeJO76EJQlAzghL38',
  authDomain: 'all-project-19-18994.firebaseapp.com',
  projectId: 'all-project-19-18994',
  storageBucket: 'all-project-19-18994.firebasestorage.app',
  messagingSenderId: '643273021750',
  appId: '1:643273021750:web:88768efd6628cf97dbfb97'
}
const app = getApps()[0] || initializeApp(firebaseConfig)
const db = getFirestore(app)
const storage = getStorage(app)
const KEY = 'parimatch_complains_v2'
export function getComplains() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
export function clearComplains() { try { localStorage.removeItem(KEY) } catch {} ; window.dispatchEvent(new Event('complains-updated')) }
export function generateId() { return crypto.randomUUID() }
export function formatDate(iso) { try { return new Date(iso).toLocaleString('en-IN', { dateStyle:'medium',timeStyle:'short' }) } catch { return iso } }
export async function fileToBase64(file) {
  if (file.size > 4 * 1024 * 1024) throw new Error('File too large (maximum 4 MB).')
  return new Promise((resolve,reject)=>{ const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(new Error('Unable to read file.'));r.readAsDataURL(file) })
}
export async function saveComplain(entry) {
  const base=(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
  if (base) {
    const form=new FormData()
    form.append('payload',JSON.stringify({project:'parimatch',type:entry.type,title:entry.title,ref:entry.id,details:entry.details,fileLabels:Object.keys(entry.files||{})}))
    for (const value of Object.values(entry.files||{})) {
      const blob=value instanceof File?value:await (await fetch(value.data)).blob()
      form.append('files',blob,value.name||'attachment')
    }
    const response=await fetch(base+'/api/complaints',{method:'POST',body:form})
    const result=await response.json().catch(()=>({}))
    if(!response.ok) throw new Error(result.error||'Could not submit complaint.')
    try {const receipts=getComplains();receipts.unshift({id:result.id,type:entry.type,title:entry.title,createdAt:entry.createdAt,details:{},files:{}});localStorage.setItem(KEY,JSON.stringify(receipts.slice(0,50)));window.dispatchEvent(new Event('complains-updated'))} catch {}
    return result
  }
  const uploadId=crypto.randomUUID(), files={}
  for (const [key,value] of Object.entries(entry.files || {})) {
    const blob=value instanceof File ? value : await (await fetch(value.data)).blob()
    const name=value.name || 'attachment'
    if (!blob.size || blob.size > 4 * 1024 * 1024) throw new Error('Files must be between 1 byte and 4 MB.')
    if (!/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(blob.type)) throw new Error('Please upload a JPEG, PNG, WebP, GIF or PDF file.')
    const path=`parimatch-attachments/${uploadId}/${crypto.randomUUID()}`
    await uploadBytes(ref(storage,path),blob,{contentType:blob.type})
    files[key]={name,path,contentType:blob.type,size:blob.size}
  }
  const details={...entry.details}
  delete details.password
  const payload={type:entry.type,title:entry.title,ref:entry.id,createdAt:entry.createdAt,createdAtServer:serverTimestamp(),status:'new',details,files}
  const saved=await addDoc(collection(db,'parimatch_complaints'),payload)
  // A local-only receipt: never cache identity documents, personal details, or code.
  try { const receipts=getComplains();receipts.unshift({id:saved.id,type:entry.type,title:entry.title,createdAt:entry.createdAt,details:{},files:{}});localStorage.setItem(KEY,JSON.stringify(receipts.slice(0,50)));window.dispatchEvent(new Event('complains-updated')) } catch {}
  return saved
}
export const saveComplainCentral = saveComplain
