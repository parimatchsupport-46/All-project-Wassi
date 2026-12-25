import path from 'node:path';
import {rm} from 'node:fs/promises';

// The database row is locked for each transition, including physical file removal.
// If deletion fails or the server crashes, the row remains in Backup and the admin
// can safely retry. Already removed files cannot be restored after a failed purge.
export function installComplaintLifecycle({app,pool,admin,wrap,uploadRoot,removeDirectory=rm}) {
 const idValid=id=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
 app.get('/api/admin/complaint-lifecycle-capabilities',admin,(_req,res)=>res.set('Cache-Control','no-store').json({version:1}));
 const moves={trash:['active','deleted'],restore:['deleted','active'],backup:['deleted','backup'],unbackup:['backup','deleted']};
 app.post('/api/admin/complaints/:id/lifecycle',admin,wrap(async(req,res)=>{
  const id=req.params.id,action=req.body?.action;
  if(!idValid(id)||(!Object.hasOwn(moves,action)&&action!=='purge'))return res.status(400).json({error:'Invalid action.'});
  const client=await pool.connect();let transaction=false;
  try {
   await client.query('BEGIN');transaction=true;
   const result=await client.query('SELECT storage_stage FROM complaints WHERE id=$1 FOR UPDATE',[id]);
   if(!result.rowCount){await client.query('ROLLBACK');transaction=false;return res.status(404).json({error:'Request not found.'})}
   const current=result.rows[0].storage_stage;
   if(action==='purge'){
    if(current!=='backup'){await client.query('ROLLBACK');transaction=false;return res.status(409).json({error:'Only Data Backup requests can be permanently deleted.'})}
    // UUIDs are generated per complaint; this folder does not contain other complaints.
    await removeDirectory(path.join(uploadRoot,id),{recursive:true,force:true});
    await client.query('DELETE FROM complaints WHERE id=$1',[id]);
   }else{
    const [from,to]=moves[action];
    if(current!==from){await client.query('ROLLBACK');transaction=false;return res.status(409).json({error:'Request has already moved. Refresh and try again.'})}
    await client.query('UPDATE complaints SET storage_stage=$1 WHERE id=$2',[to,id]);
   }
   await client.query('COMMIT');transaction=false;
   res.set('Cache-Control','no-store').json({ok:true});
  }catch(e){
   if(transaction)await client.query('ROLLBACK').catch(()=>{});
   if(action==='purge'){console.error('Complaint permanent deletion failed; retry required:',e.code||e.message);return res.status(500).json({error:'Permanent delete could not be confirmed. Refresh Data Backup and retry if the request is still there; some images may already be removed.'})}
   throw e;
  }finally{client.release()}
 }));
}
