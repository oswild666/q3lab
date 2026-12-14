// Q3 projection acceleration, with collision resolution delegated to a swept capsule.
export const movementSettings={speed:320*.0254,accel:10,airAccel:1,friction:6,stop:100*.0254,gravity:800*.0254,jump:270*.0254};
export class RuntimeMovement {
 constructor(){this.reset();}
 reset(){this.v={x:0,y:0,z:0};this.grounded=false;this.held=false;}
 step(dt,wish,jump,auto,sweep,p=movementSettings){const v=this.v;if(!jump)this.held=false;const jumping=this.grounded&&jump&&(auto||!this.held);if(jumping){v.y=p.jump;this.grounded=false;this.held=true;}if(this.grounded){const s=Math.hypot(v.x,v.z),k=s?Math.max(0,s-Math.max(s,p.stop)*p.friction*dt)/s:0;v.x*=k;v.z*=k;v.y=0;}const n=Math.hypot(wish.x,wish.z);if(n>0){const x=wish.x/n,z=wish.z/n,a=Math.max(0,Math.min(p.speed-v.x*x-v.z*z,(this.grounded?p.accel:p.airAccel)*p.speed*dt));v.x+=a*x;v.z+=a*z;}v.y-=p.gravity*dt;const m=sweep({x:v.x*dt,y:v.y*dt,z:v.z*dt});for(const normal of m.normals||[]){const d=v.x*normal.x+v.y*normal.y+v.z*normal.z;if(d<0){v.x-=d*normal.x;v.y-=d*normal.y;v.z-=d*normal.z;}}this.grounded=!!m.grounded&&v.y<=.1;if(this.grounded)v.y=0;else if(v.y>0&&m.y< v.y*dt-1e-4)v.y=0;return m;}
}
