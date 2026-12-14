import {SpatialHash} from './spatial-hash.mjs';
export class EntityStream {
 constructor(adapter,{limit=64}={}){this.adapter=adapter;this.limit=limit;this.states=new Map();this.live=new Map();this.index=new SpatialHash();}
 add(id,s){if(this.states.has(id)||![s.x,s.y,s.z,s.phase].every(Number.isFinite))throw Error('Invalid entity');this.states.set(id,{...s});this.index.set(id,[s.x,s.z,s.x,s.z]);}
 clear(){for(const v of this.live.values())this.adapter.remove(v.view);this.live.clear();this.states.clear();this.index=new SpatialHash();}
 update(x,z,dt){const ids=this.index.query([x-160,z-160,x+160,z+160]).map(id=>({id,d:Math.hypot(this.states.get(id).x-x,this.states.get(id).z-z)})).filter(e=>e.d<=(this.live.has(e.id)?160:128)).sort((a,b)=>a.d-b.d).slice(0,this.limit);const wanted=new Set(ids.map(e=>e.id));for(const [id,v] of this.live)if(!wanted.has(id)){this.adapter.remove(v.view);this.live.delete(id);}for(const {id,d} of ids){const s=this.states.get(id),tier=d<24?'near':d<64?'mid':'far';let v=this.live.get(id);if(!v){v={view:this.adapter.create(s),elapsed:0};this.live.set(id,v);}v.elapsed+=dt;const interval=tier==='near'?1/30:tier==='mid'?.1:.5;if(v.elapsed>=interval){s.phase=(s.phase+v.elapsed)%1000;this.adapter.update(v.view,s,tier,v.elapsed);v.elapsed=0;}v.tier=tier;}}
 snapshot(){return [...this.states].map(([id,s])=>[id,{...s}]);}
}
