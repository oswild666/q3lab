// Shared corridor and mirrored apartment strips. All coordinates in metres.
export function floorPlan({width=10,length=8,height=3.2,door=.95,units=2,bedrooms=2}={}){
 if(![width,length,height,door,units,bedrooms].every(Number.isFinite)||width<7||width>20||length<6||length>20||height<2.5||height>5||door<.8||door>1.2||![2,4,6].includes(units)||![1,2,3,4].includes(bedrooms))throw Error('Invalid floor parameters');
 const columns=units/2,W=width*columns,D=length*2+2,rooms=[],walls=[],openings=[],edges=[],parts=[];
 const add=(axis,fixed,start,end,o)=>{walls.push({axis,fixed,start,end,opening:o});const box=(a,b,y0,y1)=>{if(b-a>1e-8&&y1-y0>1e-8)parts.push({x:axis==='x'?(a+b)/2:fixed,z:axis==='x'?fixed:(a+b)/2,y:(y0+y1)/2,w:axis==='x'?b-a:.14,d:axis==='x'?.14:b-a,h:y1-y0});};if(!o){box(start,end,0,height);return;}const a=o.center-o.w/2,b=o.center+o.w/2;if(a<start+.1||b>end-.1)throw Error('Opening exceeds wall');openings.push({...o,axis,fixed});if(o.kind==='door')edges.push(o.rooms);box(start,a,0,height);box(b,end,0,height);box(a,b,0,o.bottom);box(a,b,o.top,height);};
 const op=(kind,a,b,ids)=>({kind,center:(a+b)/2,w:kind==='door'?door:Math.min(1.6,(b-a)*.65),rooms:ids,bottom:kind==='door'?0:.9,top:kind==='door'?2.15:Math.min(height-.3,2.4)});
 rooms.push({id:'common',use:'corridor',x:0,z:length,w:W,d:2});
 for(let side=0;side<2;side++)for(let col=0;col<columns;col++){
 const id=`u${side*columns+col+1}`,x=col*width,outer=side?D:0,inner=side?length+2:length,sign=side?-1:1,mid=outer+sign*(length-1.6),hall=id+'-hall';
 const room=(name,use,a,b,z0,z1)=>rooms.push({id:id+'-'+name,unit:id,use,x:a,z:Math.min(z0,z1),w:b-a,d:Math.abs(z1-z0)});
 room('hall','corridor',x,x+width,mid,inner);
 const uses=['living',...Array(bedrooms).fill('bedroom'),'kitchen','bath'],weights=uses.map(u=>u==='living'?1.3:u==='bath'?.75:1),sum=weights.reduce((a,b)=>a+b,0);if(width*.75/sum<door+.2)throw Error('Increase apartment width for this room count');
 let a=x;uses.forEach((use,i)=>{const b=i===uses.length-1?x+width:a+width*weights[i]/sum,rid=id+'-r'+i;room('r'+i,use,a,b,outer,mid);add('x',outer,a,b,use==='bath'?undefined:op('window',a,b,[rid]));add('x',mid,a,b,op('door',a,b,[rid,hall]));if(i)add('z',a,Math.min(outer,mid),Math.max(outer,mid));a=b;});
 add('x',inner,x,x+width,op('door',x,x+width,[hall,'common']));if(col===0)add('z',x,Math.min(outer,inner),Math.max(outer,inner));add('z',x+width,Math.min(outer,inner),Math.max(outer,inner));
 }
 add('z',0,length,length+2,op('door',length,length+2,['common','outside']));add('z',W,length,length+2);
 const reached=new Set(['outside']);for(let i=0;i<rooms.length;i++)for(const [a,b] of edges){if(reached.has(a))reached.add(b);if(reached.has(b))reached.add(a);}
 return {version:2,width:W,length:D,height,door,settings:{width,length,height,door,units,bedrooms},rooms,walls,openings,edges,parts,connected:rooms.every(r=>reached.has(r.id))};
}
