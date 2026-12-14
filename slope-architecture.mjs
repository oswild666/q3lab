// Game-scale retaining structures, not structural engineering calculations.
export function retainingParts(c,sample,{thickness=.45,embed=.35,maxHeight=8}={}){
 if(![thickness,embed,maxHeight].every(Number.isFinite)||thickness<.2||thickness>2||embed<.1||embed>2||maxHeight<.5||maxHeight>12)throw Error('Invalid wall settings');
 const parts=[],n=Math.ceil(c.length),d=c.length/n,angle=Math.atan2(c.dx,c.dz);
 for(const side of [-1,1])for(let i=0;i<n;i++){
  const t=(i+.5)/n,offset=side*(c.width/2+thickness/2),x=c.a[0]+c.dx*c.length*t-c.dz*offset,z=c.a[1]+c.dz*c.length*t+c.dx*offset;
  const outside=sample(x-c.dz*side*(thickness/2+.1),z+c.dx*side*(thickness/2+.1));if(!Number.isFinite(outside))throw Error('Load wall terrain');
  const deck=c.at(t)-.12,delta=outside-deck;if(Math.abs(delta)<.25)continue;if(Math.abs(delta)>maxHeight)throw Error('Retaining height exceeds limit; use terraces');
  const bottom=Math.min(deck,outside)-embed,top=Math.max(deck,outside)+.15;
  parts.push({x,y:(top+bottom)/2,z,w:thickness,h:top-bottom,d:d+.02,angle,role:'retaining'});
  parts.push({x,y:bottom+.1,z,w:thickness*2,h:.2,d:d+.02,angle,role:'footing'});
 }
 return parts;
}
