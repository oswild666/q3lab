// Conservative bounds for the actual terrain sampling paths in landscape.js.
export function dependencyBounds(p){
 if(!p.terrainFit||p.terrain)return null;
 const x=p.x??0,z=p.z??0;if(!Number.isFinite(x)||!Number.isFinite(z))return undefined;
 let b=[x,z,x,z];
 if(p.type==='road'){
  if(!Array.isArray(p.points)||!p.points.length||!Number.isFinite(p.width)||p.width<=0)return undefined;
  for(const q of p.points){if(!Array.isArray(q)||!q.every(Number.isFinite)||q.length!==2)return undefined;const r=p.width/2;b=[Math.min(b[0],x+q[0]-r),Math.min(b[1],z+q[1]-r),Math.max(b[2],x+q[0]+r),Math.max(b[3],z+q[1]+r)];}
 }else if(['foundation','geological'].includes(p.terrainFit)){
  if(![p.w,p.d,p.rotation??0].every(Number.isFinite)||p.w<=0||p.d<=0)return undefined;
  const a=(p.rotation??0)*Math.PI/180,rx=(Math.abs(Math.cos(a))*p.w+Math.abs(Math.sin(a))*p.d)/2,rz=(Math.abs(Math.sin(a))*p.w+Math.abs(Math.cos(a))*p.d)/2;b=[x-rx,z-rz,x+rx,z+rz];
 }else if(p.terrainFit!=='anchor')return undefined;
 return b;
}
export function dependencyGraph(items){const graph=new Map();for(const t of items.filter(p=>p.terrain?.worldVersion)){const r=t.terrain.size/2;graph.set(t,items.filter(p=>{const b=dependencyBounds(p);if(b===null)return false;if(!b||![r,t.x,t.z].every(Number.isFinite))return true;return b[0]<=t.x+r&&b[2]>=t.x-r&&b[1]<=t.z+r&&b[3]>=t.z-r;}));}return graph;}
