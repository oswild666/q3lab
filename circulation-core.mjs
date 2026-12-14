import {floorPlan} from './floor-plan.mjs';
export function circulation(settings={}){
 const q=floorPlan(settings),storeys=settings.storeys??5;if(!Number.isInteger(storeys)||storeys<2||storeys>16)throw Error('Storeys: 2-16');
 const H=q.height+.2,n=Math.ceil(H/.36),rise=H/(2*n),tread=.28,run=n*tread,L=run+2.4,Z=q.settings.length+1,parts=[],rooms=[],edges=[],openings=[];
 const box=(x,y,z,w,h,d,kind)=>parts.push({x,y,z,w,h,d,kind});
 // Two parallel flights, front landing at x=-.6, rear half landing at x=-L+.6.
 for(let f=0;f<storeys;f++){
 const y=f*H,prefix=r=>r==='outside'?`f${f}-core`:`f${f}-${r}`;
 for(const p of q.parts)parts.push({...p,y:p.y+y,kind:'wall'});
 for(const r of q.rooms){rooms.push({...r,id:prefix(r.id),floor:f});box(r.x+r.w/2,y-.1,r.z+r.d/2,r.w,.2,r.d,'slab');}
 for(const e of q.edges)edges.push(e.map(prefix));for(const o of q.openings)openings.push({...o,floor:f,rooms:o.rooms.map(prefix)});
 rooms.push({id:prefix('outside'),use:'landing',floor:f,x:-1.2,z:Z-1.8,w:1.2,d:3.6});
 box(-.6,y-.1,Z,1.2,.2,3.6,'landing');
 // Outer enclosure; building side remains open only at corridor portal.
 box(-L-.07,y+H/2,Z,.14,H,3.74,'corewall');box(-L/2,y+H/2,Z+1.87,L,H,.14,'corewall');box(-(L+1.9)/2,y+H/2,Z-1.87,L-1.9,H,.14,'corewall');box(-.95,y-.1,Z-1.84,1.9,.2,.3,'landing');
 if(f<storeys-1){edges.push([prefix('outside'),`f${f+1}-core`]);box(-L+.6,y+H/2-.1,Z,1.2,.2,3.6,'landing');
 for(let i=0;i<n;i++)for(const s of [0,1]){const x=s?-L+1.2+(i+.5)*tread:-1.2-(i+.5)*tread,top=y+(s*n+i+1)*rise,z=Z+(s? .95:-.95);box(x,top-.1,z,tread,.2,1.6,'stair');box(x,top+.5,Z+(s?.12:-.12),.04,1,.04,'rail');box(x,top+1,Z+(s?.12:-.12),tread+.02,.05,.05,'rail');}}
 // Lift annex beside front landing, door faces stair landing (positive Z).
 const lx=-.95,lz=Z-2.95;box(lx-1,y+H/2,lz,.14,H,2,'shaft');box(lx+1,y+H/2,lz,.14,H,2,'shaft');box(lx,y+H/2,lz-1,2,H,.14,'shaft');for(const s of [-1,1])box(lx+s*.75,y+H/2,lz+1,.5,H,.14,'shaft');box(lx,y+(H+2.15)/2,lz+1,1,H-2.15,.14,'shaft');
 }
 edges.push(['outside','f0-core']);return {...q,version:4,settings:{...q.settings,storeys},storeys,height:storeys*H,floorHeight:H,parts,rooms,edges,openings,connected:q.connected,stairs:{rise,tread,steps:2*n,headroom:H-.2},lift:{x:-.95,z:Z-2.95,stops:Array.from({length:storeys},(_,i)=>i*H)}};
}
export function liftPose(q,floor=0,open=0){const {x,z,stops}=q.lift,y=stops[Math.max(0,Math.min(stops.length-1,Math.round(floor)))],a=Math.max(0,Math.min(1,open)),p=[];const b=(x,y,z,w,h,d,kind='cabin')=>p.push({x,y,z,w,h,d,kind});b(x,y-.05,z,1.75,.1,1.75);b(x,y+2.25,z,1.75,.1,1.75);b(x,y+1.1,z-.85,1.75,2.2,.08);for(const s of [-1,1]){b(x+s*.85,y+1.1,z,.08,2.2,1.75);b(x+s*(.25+.48*a),y+1.05,z+.85,.5,2.1,.06,'liftDoor');}return p;}
