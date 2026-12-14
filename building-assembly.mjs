// Additive envelope, shared by editor and runtime. Never fill existing openings.
export function assembleEnvelope(q,settings){
 const roof=settings.roof??'flat',facade=settings.facade??'plain';
 if(!['none','flat','parapet'].includes(roof)||!['plain','bands'].includes(facade))throw Error('Invalid envelope settings');
 const parts=[],add=(kind,x,y,z,w,h,d,color)=>parts.push({kind,x,y,z,w,h,d,color});
 const W=q.width,D=q.length,H=q.height;
 if(roof!=='none'){
 add('roof',W/2,H+.1,D/2,W+.14,.2,D+.14,'#777d78');
 // Cover the annex independently, using actual core/shaft extents.
 const core=q.parts.filter(p=>['corewall','shaft'].includes(p.kind));
 const a=Math.min(...core.map(p=>p.x-p.w/2)),b=Math.max(...core.map(p=>p.x+p.w/2)),c=Math.min(...core.map(p=>p.z-p.d/2)),d=Math.max(...core.map(p=>p.z+p.d/2));
 add('roof',(a+b)/2,H+.1,(c+d)/2,b-a,.2,d-c,'#777d78');
 if(roof==='parapet'){for(const z of [0,D])add('parapet',W/2,H+.5,z,W,.6,.14,'#b9b1a2');for(const x of [0,W])add('parapet',x,H+.5,D/2,.14,.6,D,'#b9b1a2');}
 }
 if(facade==='bands')for(let f=0;f<q.storeys;f++){
 const y=f*q.floorHeight-.08;for(const z of [-.09,D+.09])add('facade',W/2,y,z,W,.12,.08,'#a78b70');
 for(const o of q.openings.filter(o=>o.floor===f&&o.kind==='window'&&o.axis==='x'&&(o.fixed===0||o.fixed===D))){const z=o.fixed===0?-.12:D+.12;add('sill',o.center,f*q.floorHeight+o.bottom-.05,z,o.w+.16,.08,.2,'#b9b1a2');}
 }
 return {...q,settings:{...q.settings,roof,facade},parts:[...q.parts,...parts]};
}
