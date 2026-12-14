import * as T from 'three';
import {pushMagnitude} from './player-physics-core.mjs';
// Keep Q3 acceleration and step solver; extend its overlap queries with Rapier shapes.
export function createPlayerPhysics({getRapier,getDynamic,event}) {
 let inside=new Map();
 function contacts(cap,prediction=0){
  const R=getRapier();if(!R)return [];
  const center=cap.start.clone().add(cap.end).multiplyScalar(.5);
  const shape=new R.Capsule(cap.start.distanceTo(cap.end)/2,cap.radius);
  const rotation={x:0,y:0,z:0,w:1},out=[];
  for(const r of getDynamic()){
   const c=r.collider.contactShape(shape,center,rotation,prediction);
   if(c&&c.distance<=prediction)out.push({r,normal:new T.Vector3(c.normal1.x,c.normal1.y,c.normal1.z),depth:Math.max(0,-c.distance)});
  }
  return out;
 }
 function adapter(tree){return {capsuleIntersect(cap){let best=tree.capsuleIntersect(cap);for(const h of contacts(cap))if(!h.r.p.sensor&&h.depth>0&&(!best||h.depth>best.depth))best=h;return best;}};}
 function after(cap,velocity){const next=new Map();for(const h of contacts(cap,.015)){const r=h.r;next.set(r.e,r);if(!inside.has(r.e)){const name=r.p.sensor?'onTriggerEnter':'onCollisionEnter';event(name);event(name+'_'+r.e.name);}if(!r.p.sensor&&r.p.body==='dynamic'&&h.normal.y<.7){const amount=pushMagnitude(velocity.dot(h.normal),r.p.mass);if(amount)r.body.applyImpulse(h.normal.clone().multiplyScalar(-amount),true);}}
 for(const [e,r] of inside)if(!next.has(e)){const name=r.p.sensor?'onTriggerExit':'onCollisionExit';event(name);event(name+'_'+e.name);}inside=next;}
 return {adapter,after,reset(){inside.clear();}};
}
