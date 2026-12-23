const KEY = 'starkbet_complains_v2'
export function getComplains() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }
export function clearComplains() { try { localStorage.removeItem(KEY) } catch {}; window.dispatchEvent(new Event('complains-updated')) }
export function generateId() { return crypto.randomUUID() }
export function formatDate(iso) { try { return new Date(iso).toLocaleString('en-IN', { dateStyle:'medium', timeStyle:'short' }) } catch { return iso } }
export async function fileToBase64(file) {
  if (file.size > 4 * 1024 * 1024) throw new Error('File too large (maximum 4 MB).')
  return new Promise((resolve,reject)=>{ const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(new Error('Unable to read file.'));r.readAsDataURL(file) })
}
export async function saveComplain(entry) {
  const base=(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
  if (!base) throw new Error('StarkBet support is not connected yet. Please try again later.')
  const form=new FormData()
  form.append('payload',JSON.stringify({project:'starkbet',type:entry.type,title:entry.title,ref:entry.id,details:entry.details,fileLabels:Object.keys(entry.files||{})}))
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
export const saveComplainCentral = saveComplain
