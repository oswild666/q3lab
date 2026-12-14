import {floorPlan} from './floor-plan.mjs';
// External circulation annex at the existing corridor entrance. Metres.
export function multiStorey(settings={}){
 const {storeys=5}=settings;if(!Number.isInteger(storeys)||storeys<2||storeys>16)throw Error('Storeys: 2–16');
 const q=floorPlan(settings),H=q.height+.2,parts=[],rooms=[],edges=[],openings=[];
 const box=(x,y,z,w,h,d,kind='core')=>parts.push({x,y,z,w,h,d,kind});
 const z=q.settings.length+1, n=Math.ceil(H/.18),rise=H/n,tread=.28,run=n*tread,L=run+2.4;
 // Straight flights alternate direction along X, with landings at both ends.
 for(let f=0;f<storeys;f++){
 const y=f*H,id=`f${f}`,prefix=r=>r==='outside'?id+'-landing':id+'-'+r;
 for(const p of q.parts)parts.push({...p,y:p.y+y,kind:'wall'});
 for(const r of q.rooms){rooms.push({...r,id:prefix(r.id),floor:f});box(r.x+r.w/2,y-.1,r.z+r.d/2,r.w,.2,r.d,'slab');}
 for(const e of q.edges)edges.push(e.map(prefix));for(const o of q.openings)openings.push({...o,floor:f,rooms:o.rooms.map(prefix)});
 rooms.push({id:id+'-landing',use:'landing',floor:f,x:-1.2,z:z-1,w:1.2,d:2});
 // Access bridge connects corridor to both flight ends via a side gallery.
 box(-L/2,y-.1,z-1.5,L,.2,1.4,'landing');
 box(-.6,y-.1,z,1.2,.2,2,'landing');box(-L+.6,y-.1,z,1.2,.2,2,'landing');
 if(f<storeys-1){edges.push([id+'-landing',`f${f+1}-landing`]);for(let i=0;i<n;i++){const x=f%2===0?-1.2-(i+.5)*tread:-L+1.2+(i+.5)*tread;box(x,y+(i+1)*rise-.1,z,tread,.2,1.6,'stair');}}
 // Lift shaft alongside gallery, no slab through shaft; closed placeholder walls.
 box(-L/2,y+H/2,z-3.4,.15,H,2,'shaft');box(-L/2-2,y+H/2,z-3.4,.15,H,2,'shaft');box(-L/2-1,y+H/2,z-4.4,2,H,.15,'shaft');box(-L/2-1,y+H/2,z-2.4,2,H,.15,'shaft');
 }
 edges.push(['outside','f0-landing']);const seen=new Set(['outside']);for(let i=0;i<rooms.length;i++)for(const [a,b] of edges){if(seen.has(a))seen.add(b);if(seen.has(b))seen.add(a);}
 return {...q,version:3,settings:{...q.settings,storeys},storeys,height:storeys*H,floorHeight:H,rooms,edges,openings,parts,connected:rooms.every(r=>seen.has(r.id)),stairs:{rise,tread,steps:n},core:{length:L,lift:'closed placeholder'}};
}
