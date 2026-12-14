import {forecast} from './predictive-stream.mjs';
import {SpatialHash} from './spatial-hash.mjs';
// Conservative bounds; long engineering corridors are indexed by their actual parts.
export function architectureBounds(p){const x=p.x||0,z=p.z||0;let r=Math.max(p.w||0,p.d||0,p.stair?.height||0,p.stair?.width||0,p.vegetation?100:0,2);for(const b of p.engineering?.parts||[])r=Math.max(r,Math.hypot(b.x,b.z)+Math.hypot(b.w,b.d));for(const q of p.points||[])r=Math.max(r,Math.hypot(...q)+(p.width||0));return [x-r,z-r,x+r,z+r];}
export function distanceToBounds(b,x,z){return Math.hypot(Math.max(b[0]-x,0,x-b[2]),Math.max(b[1]-z,0,z-b[3]));}
export class ArchitectureResidency{
 constructor(items,{load,dispose,physics,unphysics}){this.entries=items.map(p=>({p,b:architectureBounds(p),v:null,physical:false}));Object.assign(this,{load,dispose,physics,unphysics});this.index=new SpatialHash();this.active=new Set();for(const e of this.entries)this.index.set(e,e.b);}
 update(x,z,vx=0,vz=0){const f=forecast(x,z,vx,vz);const sorted=[...new Set([...this.active,...this.index.query([x-240,z-240,x+240,z+240]),...this.index.query([f.x-64,f.z-64,f.x+64,f.z+64])])].map(e=>({e,d:distanceToBounds(e.b,x,z),ahead:distanceToBounds(e.b,f.x,f.z)})).sort((a,b)=>Math.min(a.d,a.ahead+32)-Math.min(b.d,b.ahead+32));for(const {e,d} of sorted){if(e.physical&&d>80){this.unphysics(e.v);e.physical=false;}if(e.v&&d>240&&distanceToBounds(e.b,f.x,f.z)>64){this.dispose(e.v);e.v=null;this.active.delete(e);}}for(const {e,d,ahead} of sorted){if(!e.v&&(d<=192||ahead<=64)){e.v=this.load(e.p);if(e.v){this.active.add(e);break;}}}for(const {e,d} of sorted)if(e.v&&!e.physical&&d<=64){this.physics(e.v);e.physical=true;}}
 clear(){for(const e of this.entries){if(e.physical)this.unphysics(e.v);if(e.v)this.dispose(e.v);e.v=null;e.physical=false;}this.active.clear();}
 get visualCount(){return this.active.size;}get physicsCount(){return [...this.active].filter(e=>e.physical).length;}
}
