import {SpatialHash} from './spatial-hash.mjs';
export class RigidStream {
 constructor(adapter,{limit=64}={}){this.adapter=adapter;this.limit=limit;this.states=new Map();this.live=new Map();this.index=new SpatialHash();}
 add(id,state){if(this.states.has(id))throw Error('Duplicate body');this.states.set(id,structuredClone(state));this.reindex(id);}
 reindex(id){const {position:p}=this.states.get(id);this.index.set(id,[p.x,p.z,p.x,p.z]);}
 update(x,z,origin){for(const [id,b] of this.live){const s=this.adapter.capture(b,origin);this.states.set(id,s);this.reindex(id);if(Math.hypot(s.position.x-x,s.position.z-z)>80){this.adapter.remove(b);this.live.delete(id);}}const ids=this.index.query([x-64,z-64,x+64,z+64]).filter(id=>!this.live.has(id)).map(id=>({id,d:Math.hypot(this.states.get(id).position.x-x,this.states.get(id).position.z-z)})).filter(a=>a.d<=64).sort((a,b)=>a.d-b.d);for(const {id} of ids.slice(0,Math.min(4,this.limit-this.live.size)))this.live.set(id,this.adapter.create(this.states.get(id),origin));}
 shift(dx,dz){for(const b of this.live.values())this.adapter.shift(b,dx,dz);}
 clear(){for(const b of this.live.values())this.adapter.remove(b);this.live.clear();this.states.clear();this.index=new SpatialHash();}
}
