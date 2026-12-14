import {stairs,stairDefaults} from './stairs.mjs';
// Local XZ coordinates, top surface at storey height.
// Connectors use actual tread boundary edges, in local metres.
export function stairConnectors(input){
 const q={...stairDefaults,...input}, parts=stairs(q), steps=parts.filter(b=>b.role==='step');
 const edge=(a,b,dx,dz,y)=>({x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,dx,dz,y,width:Math.hypot(b[0]-a[0],b[1]-a[1]),edge:[a,b]});
 if(q.type==='ladder')return {entry:edge([-q.width/2,0],[q.width/2,0],0,-1,0),exit:edge([-q.width/2,-q.width],[q.width/2,-q.width],0,-1,q.height)};
 function fromStep(s,end){
  if(s.polygon){const a=s.polygon[end?6:0],b=s.polygon[end?7:13],ang=Math.atan2(a[1],a[0]);return edge(a,b,-Math.sin(ang),Math.cos(ang),end?q.height:0);}
  const r=s.rotation||0,dx=Math.sin(r),dz=Math.cos(r),v=(end?1:-1)*s.d/2;
  const point=u=>[s.x+u*Math.cos(r)+v*dx,s.z-u*Math.sin(r)+v*dz];
  return edge(point(-s.w/2),point(s.w/2),dx,dz,end?q.height:0);
 }
 return {entry:fromStep(steps[0],false),exit:fromStep(steps.at(-1),true)};
}
export function landingConnector(input){return stairConnectors(input).exit;}
export function landingBridge(q,hole,x,z,depth=.9,thickness=.16){if(!Number.isFinite(depth)||depth<.3||depth>3)throw Error('Invalid landing depth');const c=landingConnector(q),px=c.x+x,pz=c.z+z;const hits=[];if(c.dx>1e-8)hits.push((hole.r-px)/c.dx);if(c.dx< -1e-8)hits.push((hole.l-px)/c.dx);if(c.dz>1e-8)hits.push((hole.f-pz)/c.dz);if(c.dz< -1e-8)hits.push((hole.b-pz)/c.dz);const distance=Math.max(0,Math.min(...hits.filter(v=>v>=0)));const length=distance+depth+c.width*.5;const start=-.02;return {...c,x:c.x+c.dx*(length+start)/2,z:c.z+c.dz*(length+start)/2,y:q.height-thickness/2,w:c.width,h:thickness,d:length-start,rotation:Math.atan2(c.dx,c.dz),role:'landing'};}
