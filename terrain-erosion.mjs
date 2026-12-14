import {terrain} from './terrain.mjs';
import {geologyAt} from './geology.mjs';
// Closed simulation domain; shared vertices are counted once.
export function erodeRegion(items,{steps=12,rain=.04,talus=.65,mode='both'}={}){
 if(!Number.isInteger(steps)||steps<1||steps>60||!Number.isFinite(rain)||rain<0||rain>.2||!Number.isFinite(talus)||talus<0||talus>2||!['thermal','hydraulic','both'].includes(mode))throw Error('Invalid erosion settings');
 if(!items.length||items.length>9)throw Error('Select 1-9 terrain tiles');
 const grid=new Map(), tiles=[], world=!!items[0].terrain.worldVersion, key=(x,z)=>`${x}:${z}`;
 if(!world&&items.length!==1)throw Error('Local terrain must be simulated separately');
 for(const p of items){const a=terrain(p.terrain),n=a.p.resolution,s=a.p.size/n;if(!!a.p.worldVersion!==world)throw Error('Mixed terrain domains');const ids=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=world?a.p.tx*n+i:i,z=world?a.p.tz*n+j:j,k=key(x,z),h=a.heights[j*(n+1)+i]+(p.y||0);let v=grid.get(k);if(v&&Math.abs(v.h-h)>1e-8)throw Error('Existing seam mismatch');if(!v){const g=geologyAt(a.p.seed,world?x*s:p.x+i*s-a.p.size/2,world?z*s:p.z+j*s-a.p.size/2,h);v={x,z,h,w:0,m:0,dh:0,dw:0,dm:0,s,hard:g.rock==='granite'?.45:g.soil==='sand'?1:.7};grid.set(k,v);}ids.push(v);}tiles.push({p,a,ids});}
 const vs=[...grid.values()];for(const v of vs)v.ns=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>grid.get(key(v.x+x,v.z+z))).filter(Boolean); // fixed exterior boundary
 const active=vs.filter(v=>v.ns.length===4);const set=new Set(active);for(const v of active)v.ns=v.ns.filter(q=>set.has(q));
 const initial=vs.reduce((s,v)=>s+v.h,0);for(let t=0;t<steps;t++){
 for(const v of active){if(mode!=='thermal')v.w+=rain;v.dh=v.dw=v.dm=0;}
 for(const v of active){if(!v.ns.length)continue;if(mode!=='hydraulic'){const q=v.ns.reduce((a,b)=>a.h<b.h?a:b);const d=Math.max(0,v.h-q.h-talus*v.s)*.12*v.hard;v.dh-=d;q.dh+=d;}
 if(mode!=='thermal'){const q=v.ns.reduce((a,b)=>a.h+a.w<b.h+b.w?a:b);const drop=Math.max(0,v.h+v.w-q.h-q.w),flow=Math.min(v.w*.5,drop*.25),cap=flow*drop*.6;const erode=Math.min(.08,Math.max(0,cap-v.m)*.25*v.hard),deposit=Math.min(v.m,Math.max(0,v.m-cap)*.25);v.dh+=deposit-erode;v.dm+=erode-deposit;const carried=v.w>0?Math.max(0,v.m-deposit)*flow/v.w:0;v.dw-=flow;q.dw+=flow;v.dm-=carried;q.dm+=carried;}}
 for(const v of active){v.h+=v.dh;v.w=Math.max(0,(v.w+v.dw)*.85);v.m=Math.max(0,v.m+v.dm);}}
 for(const v of active)v.h+=v.m;
 const result=tiles.map(({p,a,ids})=>{const values=[];ids.forEach((v,k)=>{const h=v.h-(p.y||0);if(h!==a.heights[k])values.push(k,h);});const edits=[...(p.terrain.edits||[]),{mode:'haloPatch',values}];if(edits.length>4096)throw Error('Tile edit limit');return {...p,terrain:{...p.terrain,edits}};});return {items:result,massError:vs.reduce((s,v)=>s+v.h,0)-initial,vertices:vs.length};
}
