import {predictiveTiles} from './predictive-stream.mjs';
import {worldTile,tileAddress,tileCenter,WORLD_TILE} from './terrain-world.mjs';
import {tileKey,wantedTiles,WorldPreviewStream} from './world-streaming.mjs';
import {readCompleteWorld} from './world-import.mjs';
export function originFor(x,z){const a=tileAddress(x,z);return {x:a.tx*WORLD_TILE,z:a.tz*WORLD_TILE};}
export function localPosition(x,z,origin){return {x:x-origin.x,z:z-origin.z};}
export function runtimeCatalog(raw){const data=readCompleteWorld(raw,'runtime'),base=data.items.find(p=>p.terrain?.worldVersion),records=new Map();for(const p of [...data.archived,...data.items])if(p.terrain?.worldVersion)records.set(tileKey(p.terrain.tx,p.terrain.tz),p);return {base,records,objects:data.items.filter(p=>!p.terrain),recipe(tx,tz){const p=records.get(tileKey(tx,tz));if(p)return p;const terrain=worldTile(tx,tz,base.terrain);return {...tileCenter(terrain),y:0,terrain};}};}
export function runtimeStream(catalog,load,dispose){const stream=new WorldPreviewStream({limit:12,load:t=>load(catalog.recipe(t.tx,t.tz),t),dispose});return {stream,update(x,z,vx=0,vz=0){stream.update(predictiveTiles(x,z,vx,vz));},sample(x,z){const {tx,tz}=tileAddress(x,z),v=stream.live.get(tileKey(tx,tz));if(!v)return null;const h=v.data.sample(x-v.recipe.x,z-v.recipe.z);return h===null?null:h+(v.recipe.y||0);}};}
