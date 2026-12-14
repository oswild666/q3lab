import {terrain} from './terrain.mjs';
// Priority flood: open exterior outlets, deterministic drainage through depressions.
export function drainage(items,{threshold=80,minDepth=.05}={}){
 if(!items.length||items.length>9||!Number.isFinite(threshold)||threshold<1||!Number.isFinite(minDepth)||minDepth<0)throw Error('Invalid hydrology region/settings');
 const world=!!items[0].terrain.worldVersion,grid=new Map(),key=(x,z)=>`${x}:${z}`,tiles=[];
 if(!world&&items.length!==1)throw Error('Select one local terrain');
 for(const p of items){const a=terrain(p.terrain),n=a.p.resolution,s=a.p.size/n,ids=[];if(!!a.p.worldVersion!==world)throw Error('Mixed terrain region');for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=world?a.p.tx*n+i:i,z=world?a.p.tz*n+j:j,k=key(x,z),h=a.heights[j*(n+1)+i]+(p.y||0);let v=grid.get(k);if(v&&Math.abs(v.h-h)>1e-8)throw Error('Existing seam mismatch');if(!v){v={x,z,X:world?x*s:(p.x||0)+i*s-a.p.size/2,Z:world?z*s:(p.z||0)+j*s-a.p.size/2,h,level:Infinity,area:0,id:grid.size,parent:null};grid.set(k,v);}ids.push(v);}tiles.push({n,ids,s});}
 const vs=[...grid.values()],heap=[],order=[],less=(a,b)=>a.level<b.level||a.level===b.level&&a.id<b.id;
 function push(v){let i=heap.length;heap.push(v);while(i){const p=(i-1)>>1;if(!less(v,heap[p]))break;heap[i]=heap[p];i=p;}heap[i]=v;}
 function pop(){const a=heap[0],v=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&less(heap[j+1],heap[j]))j++;if(!less(heap[j],v))break;heap[i]=heap[j];i=j;}heap[i]=v;}return a;}
 for(const v of vs){v.ns=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>grid.get(key(v.x+x,v.z+z))).filter(Boolean);if(v.ns.length<4){v.level=v.h;push(v);}}
 // Each cell contributes its area once, distributed to its four corners.
 for(const {n,ids,s} of tiles)for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;for(const q of [k,k+1,k+n+1,k+n+2])ids[q].area+=s*s/4;}
 while(heap.length){const v=pop();order.push(v);for(const q of v.ns)if(q.level===Infinity){q.level=Math.max(q.h,v.level);q.parent=v;push(q);}}
 for(let i=order.length-1;i>=0;i--){const v=order[i];if(v.parent)v.parent.area+=v.area;}
 const rivers=[],lakes=[],outlets=vs.filter(v=>!v.parent);let maxDepth=0;
 for(const v of vs){maxDepth=Math.max(maxDepth,v.level-v.h);if(v.parent&&v.area>=threshold)rivers.push(v.X,v.level+.04,v.Z,v.parent.X,v.parent.level+.04,v.parent.Z);}
 // Only fully submerged triangles: conservative shoreline, no dry-land flooding.
 for(const {n,ids} of tiles)for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;for(const tri of [[k,k+n+1,k+1],[k+1,k+n+1,k+n+2]]){const t=tri.map(i=>ids[i]);if(t.every(v=>v.level-v.h>=minDepth&&v.level>v.h)&&t.every(v=>Math.abs(v.level-t[0].level)<1e-8))for(const v of t)lakes.push(v.X,v.level+.02,v.Z);}}
 return {rivers,lakes,maxDepth,outlets:outlets.length,drainedArea:outlets.reduce((s,v)=>s+v.area,0),vertices:vs.length};
}
