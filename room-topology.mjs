// Orthogonal apartment topology, metres, XZ plane.
export function apartment({width=10,length=8,height=3.2,door=.95}={}){
 if(![width,length,height,door].every(Number.isFinite)||width<7||width>20||length<6||length>20||height<2.5||height>5||door<.8||door>1.2)throw Error('Invalid apartment dimensions');
 const x=width*.44,z=length*.68,b=x*.55;
 const rooms=[{id:'bed',use:'bedroom',x:0,z:0,w:x,d:z},{id:'living',use:'living',x,z:0,w:width-x,d:z},{id:'bath',use:'bath',x:0,z,w:b,d:length-z},{id:'hall',use:'corridor',x:b,z,w:width-b,d:length-z}];
 const walls=[],openings=[],edges=[];const add=(axis,fixed,start,end,opening)=>{const wall={axis,fixed,start,end,opening};walls.push(wall);if(opening){openings.push({...opening,axis,fixed});if(opening.kind==='door')edges.push(opening.rooms);}};
 const op=(kind,center,w,rooms)=>({kind,center,w,rooms,bottom:kind==='window'?.9:0,top:kind==='window'?Math.min(height-.3,2.4):2.15});
 add('x',0,0,x,op('window',x/2,1.5,['bed']));add('x',0,x,width,op('window',(x+width)/2,2,['living']));add('x',length,0,b);add('x',length,b,width,op('door',(b+width)/2,door,['hall','outside']));add('z',0,0,length);add('z',width,0,length);add('z',x,0,z);add('x',z,0,b);add('x',z,b,x,op('door',(b+x)/2,door,['bed','hall']));add('x',z,x,width,op('door',(x+width)/2,door,['living','hall']));add('z',b,z,length,op('door',(z+length)/2,door,['bath','hall']));
 const parts=[];for(const wall of walls){const {axis,fixed,start,end,opening:o}=wall;const box=(a,b,y0,y1)=>{if(b-a<1e-8||y1-y0<1e-8)return;parts.push({x:axis==='x'?(a+b)/2:fixed,z:axis==='x'?fixed:(a+b)/2,y:(y0+y1)/2,w:axis==='x'?b-a:.14,d:axis==='x'?.14:b-a,h:y1-y0});};if(!o){box(start,end,0,height);continue;}const a=o.center-o.w/2,b=o.center+o.w/2;if(a<start||b>end)throw Error('Opening exceeds wall');box(start,a,0,height);box(b,end,0,height);box(a,b,0,o.bottom);box(a,b,o.top,height);}
 const reached=new Set(['outside']);for(let i=0;i<rooms.length;i++)for(const [a,b] of edges){if(reached.has(a))reached.add(b);if(reached.has(b))reached.add(a);}
 return {version:1,width,length,height,door,rooms,walls,openings,edges,parts,connected:rooms.every(r=>reached.has(r.id))};
}
