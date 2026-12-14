// Q3-inspired movement, independently implemented; Y-up, metres internally.
export const Q3 = Object.freeze({speed:320, accelerate:10, airAccelerate:1, friction:6, stopSpeed:100, gravity:800, jumpSpeed:270, overclip:1.001, walkNormal:.7, stepHeight:24, unit:.0254});
export function PM_Accelerate(v, dir, speed, accel, dt) {
  const add = speed-v.dot(dir);
  if(add>0) v.addScaledVector(dir,Math.min(add,accel*speed*dt));
}
export function PM_Friction(v, dt, p=Q3) {
  const speed=Math.hypot(v.x,v.z);
  if(speed<p.unit){v.x=v.z=0;return;}
  const scale=Math.max(0,speed-Math.max(speed,p.stopSpeed*p.unit)*p.friction*dt)/speed;
  v.multiplyScalar(scale);
}
export function PM_ClipVelocity(v,n,overclip=Q3.overclip){
  const backoff=v.dot(n);v.addScaledVector(n,-(backoff<0?backoff*overclip:backoff/overclip));return v;
}
export class Q3PMove {
  constructor(capsule,velocity){this.capsule=capsule;this.velocity=velocity;this.reset();}
  reset(){this.grounded=false;this.jumpHeld=false;this.normal=null;}
  probe(tree,p){const c=this.capsule.clone();c.translate(this.velocity.clone().set(0,-.08*p.unit,0));const h=tree.capsuleIntersect(c);return h&&h.normal.y>=p.walkNormal?h.normal.clone():null;}
  slide(tree,dt,p){const c=this.capsule,v=this.velocity;const count=Math.max(1,Math.ceil(v.length()*dt/(c.radius*.4)));let blocked=false;
    for(let s=0;s<count;s++){c.translate(v.clone().multiplyScalar(dt/count));for(let i=0;i<8;i++){const h=tree.capsuleIntersect(c);if(!h)break;const n=h.normal.clone();c.translate(n.clone().multiplyScalar(h.depth+1e-6));if(n.y<p.walkNormal||n.y>.01&&n.y<.999)blocked=true;if(v.dot(n)<0)PM_ClipVelocity(v,n,p.overclip);}}
    return blocked;
  }
  move(tree,dt,wish,jump,auto,p=Q3){const v=this.velocity,c=this.capsule;this.normal=this.probe(tree,p);this.grounded=!!this.normal&&v.y<=.1;
    if(!jump)this.jumpHeld=false;
    const jumping=this.grounded&&jump&&(auto||!this.jumpHeld);
    if(jumping){v.y=p.jumpSpeed*p.unit;this.jumpHeld=true;this.grounded=false;}
    if(this.grounded){PM_Friction(v,dt,p);PM_Accelerate(v,wish,p.speed*p.unit,p.accelerate,dt);const speed=v.length();PM_ClipVelocity(v,this.normal,p.overclip);if(v.lengthSq()>0)v.setLength(speed);}
    else{PM_Accelerate(v,wish,p.speed*p.unit,p.airAccelerate,dt);v.y-=p.gravity*p.unit*dt*.5;}
    const start=c.clone(), initial=v.clone();const blocked=this.slide(tree,dt,p);
    if(this.grounded&&blocked){const flat=c.clone(),flatV=v.clone();const distance=Math.hypot(flat.start.x-start.start.x,flat.start.z-start.start.z);c.copy(start);v.copy(initial);const up=v.clone().set(0,p.stepHeight*p.unit,0);c.translate(up);let valid=!tree.capsuleIntersect(c);if(valid){this.slide(tree,dt,p);const down=up.clone().negate();for(let i=0;i<12;i++){const prev=c.clone();c.translate(down.clone().divideScalar(12));const h=tree.capsuleIntersect(c);if(h){c.copy(prev);valid=h.normal.y>=p.walkNormal;break;}}const n=this.probe(tree,p); // settle using a small downward sweep below
      if(!n){const test=c.clone();test.translate(v.clone().set(0,-p.stepHeight*p.unit/12,0));const h=tree.capsuleIntersect(test);if(h&&h.normal.y>=p.walkNormal){test.translate(h.normal.clone().multiplyScalar(h.depth+1e-6));c.copy(test);}else valid=false;}
      valid=valid&&Math.hypot(c.start.x-start.start.x,c.start.z-start.start.z)>distance+1e-5;}
      if(!valid){c.copy(flat);v.copy(flatV);}}
    if(!this.grounded)v.y-=p.gravity*p.unit*dt*.5;
    this.normal=this.probe(tree,p);this.grounded=!!this.normal&&v.y<=.1;if(this.grounded&&v.dot(this.normal)<0)PM_ClipVelocity(v,this.normal,p.overclip);
  }
}
