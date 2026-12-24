import {api,getToken} from './api';
// Private images are kept only in this tab's memory until logout or refresh.
const images=new Map();let generation=0;
export function clearImages(){generation++;for(const p of images.values())p.then(x=>URL.revokeObjectURL(x.url)).catch(()=>{});images.clear()}
window.addEventListener('backend-auth-change',()=>{if(!getToken())clearImages()});
export function loadImage(path){if(images.has(path))return images.get(path);const current=generation;const p=api(path).then(r=>r.blob()).then(blob=>{if(current!==generation)throw Error('Session changed');return {url:URL.createObjectURL(blob),blob}}).catch(e=>{if(images.get(path)===p)images.delete(path);throw e});images.set(path,p);return p}
