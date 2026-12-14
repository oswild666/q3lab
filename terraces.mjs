import {earthworks,corridorParts} from './engineering-build.mjs';
import {retainingParts} from './slope-architecture.mjs';
// Parallel platforms with alternating connectors in the side margins.
export function terracePlan(sample,{x=0,z=0,size=80,levels=3,width=6,shoulder=3,grade=.1,mode='stairs',axis='x'}={}){
 if(![x,z,size,levels,width,shoulder,grade].every(Number.isFinite)||!Number.isInteger(levels)||levels<2||levels>6||width<2||width>12||shoulder<2||shoulder>10||grade<=0||grade>.25||!['stairs','road'].includes(mode)||!['x','z'].includes(axis))throw Error('Invalid terrace settings');
 const margin=width/2+shoulder+3,r=size/2-margin,span=r-width-shoulder,spacing=2*r/(levels-1);if(span<width||spacing<width+2*shoulder)throw Error('Not enough space for terraces');
 const point=(u,v)=>axis==='x'?[x+u,z+v]:[x+v,z+u];
 const rows=Array.from({length:levels},(_,i)=>{const v=-r+i*spacing,a=point(-span,v),b=point(span,v),hs=Array.from({length:9},(_,j)=>sample(...point(-span+2*span*j/8,v)));if(hs.some(h=>!Number.isFinite(h)))throw Error('Load terrace terrain');return {a,b,y:hs.reduce((s,h)=>s+h,0)/hs.length,v};});
 function segment(a,b,h0,h1,kind,w){const length=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length,count=Math.max(1,Math.ceil(Math.abs(h1-h0)/.18));if(kind==='stairs'&&length/count<.25)throw Error('Stair connector too steep');if(kind==='road'&&Math.abs(h1-h0)/length>grade+1e-9)throw Error('Road connector exceeds grade; use stairs or fewer levels');return {a,b,length,dx,dz,width:w,shoulder,mode:kind,count,at(t){t=Math.max(0,Math.min(1,t));return h0+(h1-h0)*(kind==='stairs'?Math.floor(t*count+1e-9)/count:t);},project(px,pz){const u=(px-a[0])*dx+(pz-a[1])*dz,v=-(px-a[0])*dz+(pz-a[1])*dx;return {t:u/length,d:Math.hypot(v,Math.max(0,-u,u-length))};}};}
 const platforms=rows.map(q=>segment(q.a,q.b,q.y,q.y,'terrace',width)),links=[];for(let i=0;i<levels-1;i++){const u=i%2?-span:span;links.push(segment(point(u,rows[i].v),point(u,rows[i+1].v),rows[i].y,rows[i+1].y,mode,width));}return {rows,platforms,links};
}
export function buildTerraces(items,sample,options,wallOptions=null){const plan=terracePlan(sample,options);let next=items;const parts=[];for(const c of [...plan.platforms,...plan.links]){next=earthworks(next,c);parts.push(...corridorParts(c));}if(wallOptions)for(const c of plan.platforms){const walls=retainingParts(c,sample,wallOptions); // omit ends where connectors meet
 parts.push(...walls.filter(b=>{const t=c.project(b.x,b.z).t;return t>c.width/c.length&&t<1-c.width/c.length;}));}return {items:next,parts,plan};}
