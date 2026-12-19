export const projects = [
  {id:'parimatch',name:'Parimatch',initial:'P',placeholder:true},
  {id:'crorebet',name:'Crorebet',initial:'C'},
  {id:'statkbet',name:'Statkbet',initial:'S',placeholder:true}
];
export const displayStatus = s => ({new:'New','in-progress':'In progress',resolved:'Resolved'}[s] || 'New');
export const statusClass = s => ['new','in-progress','resolved'].includes(s)?s:'new';
export const projectName = id => projects.find(p=>p.id===id)?.name || 'Unknown project';
