import {assembleEnvelope} from './building-assembly.mjs';
import {circulation} from './circulation-core.mjs';
import {semanticFurnish} from './semantic-furnishing.mjs';
import {furnitureParts} from './furniture-core.mjs';
export function integratedBuilding(settings){
 const q=circulation(settings), furniture=[], report=[];
 if(settings.furnished) for(const [i,r] of q.rooms.entries()){
 if(!['living','bedroom'].includes(r.use))continue;
 const o=q.openings.find(o=>o.kind==='door'&&o.rooms.includes(r.id));
 if(!o||o.axis!=='x'||r.w<2.64||r.d<2.64){report.push({room:r.id,skipped:'unsupported or narrow room'});continue;}
 const a=o.fixed<r.z+r.d/2?Math.PI:0,c=Math.cos(a),cx=r.x+r.w/2,cz=r.z+r.d/2;
 const layout=semanticFurnish({width:r.w-.14,length:r.d-.14,doorX:(o.center-cx)*c,purpose:r.use,style:settings.style||'empire',seed:42+i});
 for(const [j,item] of layout.items.entries()){if(!layout.navigation.reachable[j])continue;const angle=item.rotation+a;
 for(const p of furnitureParts(item.recipe)) furniture.push({...p,x:cx+item.x*c+p.x*Math.cos(angle)+p.z*Math.sin(angle),z:cz+item.z*c-p.x*Math.sin(angle)+p.z*Math.cos(angle),y:p.y+r.floor*q.floorHeight,angle,kind:'furniture'});}
 report.push({room:r.id,placed:layout.navigation.reachable.filter(Boolean).length,skipped:layout.skipped.length+layout.navigation.reachable.filter(v=>!v).length});
 }
 return assembleEnvelope({...q,settings:{...q.settings,furnished:!!settings.furnished,style:settings.style||'empire'},parts:[...q.parts,...furniture],furnishingReport:report}, {...settings,roof:settings.roof??'none'});
}
