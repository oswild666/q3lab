import {tileAddress,worldTile,tileCenter} from './terrain-world.mjs';
export const tileKey=(tx,tz)=>`${tx}:${tz}`;
export function wantedTiles(x,z,radius=1){const {tx,tz}=tileAddress(x,z),out=[];for(let j=-radius;j<=radius;j++)for(let i=-radius;i<=radius;i++){if(Math.abs(tx+i)>4096||Math.abs(tz+j)>4096)continue;out.push({tx:tx+i,tz:tz+j,key:tileKey(tx+i,tz+j),distance:i*i+j*j});}return out.sort((a,b)=>a.distance-b.distance);}
export class WorldPreviewStream{
 constructor({load,dispose,limit=9}){Object.assign(this,{load,dispose,limit});this.live=new Map();this.wanted=new Map();this.pending=null;this.epoch=0;}
 reset(){this.epoch++;this.wanted.clear();for(const v of this.live.values())this.dispose(v);this.live.clear();}
 update(tiles){this.wanted=new Map(tiles.slice(0,this.limit).map(t=>[t.key,t]));for(const [k,v] of this.live)if(!this.wanted.has(k)){this.dispose(v);this.live.delete(k);} }
 async tick(){if(this.pending)return;const t=[...this.wanted.values()].find(t=>!this.live.has(t.key));if(!t)return;const epoch=this.epoch;this.pending=t.key;try{const v=await this.load(t);if(epoch===this.epoch&&this.wanted.has(t.key))this.live.set(t.key,v);else this.dispose(v);}finally{this.pending=null;}}
}
