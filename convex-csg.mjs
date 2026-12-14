import {transferMaterials} from './material-continuity.mjs';
import {faceKey,shaderValid} from './brush-material.mjs';
import {hull,boxPoints,convexRecipe} from './convex-brush.mjs';
import {clipHull} from './plane-clip.mjs';
import {eligible} from './advanced-brush.mjs';
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), E=1e-7;
export function solid(p){if(!eligible({...p,convex:null,rotation:0})||p.collision===false)throw Error('Only solid plain brushes supported');const a=p.convex||boxPoints(p);hull(a);const r=(p.rotation||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return a.map(([x,y,z])=>[x*c+z*s+p.x,y+(p.y||0),-x*s+z*c+p.z]);}
const center=a=>a[0];
function local(a,o){return a.map(p=>p.map((v,i)=>v-o[i]));}
function planes(a){const o=center(a);return hull(local(a,o)).planes.map(p=>({n:p.n,d:p.d+dot(p.n,o)}));}
function split(a,{n,d}){const ds=a.map(p=>dot(n,p)-d);if(!ds.some(v=>v>E))return [a,null];if(!ds.some(v=>v< -E))return [null,a];const o=center(a);return clipHull(local(a,o),n,d-dot(n,o)).map(h=>h.map(p=>p.map((v,i)=>v+o[i])));}
function partition(a,b){const outside=[];for(const p of planes(b)){if(!a)break;const [inside,out]=split(a,p);if(out)outside.push(out);a=inside;}return {inside:a,outside};}
export function convexBoolean(ps,op,cut){if(ps.length<2||ps.length>8||!['union','subtract','intersect'].includes(op))throw Error('Select 2–8 solid brushes');const solids=ps.map(solid);let parts=[{a:solids[0],p:ps[0]}];for(let i=1;i<solids.length;i++){const b=solids[i];if(op==='union'){let add=[b];for(const q of parts){add=add.flatMap(a=>partition(a,q.a).outside);if(add.length>128)throw Error('CSG piece limit');}parts.push(...add.map(a=>({a,p:ps[i]})));}else parts=parts.flatMap(q=>{const r=partition(q.a,b);return (op==='subtract'?r.outside:r.inside?[r.inside]:[]).map(a=>({a,p:q.p}));});if(parts.length>128)throw Error('CSG piece limit');}return parts.map(({a,p})=>{const o=center(a);return transferMaterials(p,convexRecipe({...p,x:o[0],y:o[1],z:o[2],rotation:0},local(a,o)),{cut});});}
export function exportMap(items,shader='common/caulk'){if(!/^[a-zA-Z0-9_./-]+$/.test(shader))throw Error('Invalid shader');const lines=['{','"classname" "worldspawn"'];let count=0,skipped=0;for(const p of items){let a;try{a=solid(p);}catch{skipped++;continue;}const h=hull(p.convex||boxPoints(p));lines.push('{');for(const f of h.faces){const pts=[f[0],f[2],f[1]].map(i=>{const [x,y,z]=a[i];return `( ${[x,-z,y].map(v=>(v/.0254).toFixed(6)).join(' ')} )`;});const name=p.faceMaterials?.[faceKey(f)]?.shader||shader;if(!shaderValid(name))throw Error('Invalid face shader');lines.push(pts.join(' ')+' '+name+' 0 0 0 1 1 0 0 0');}lines.push('}');count++;}lines.push('}');return {text:lines.join('\n')+'\n',count,skipped};}
