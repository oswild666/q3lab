import {PriorityScheduler} from './terrain-scheduler.mjs';
const scheduler=new PriorityScheduler();
import {terrain,terrainFromHeights} from './terrain.mjs';
let worker=null,seq=0,pending=new Map();
function fail(){worker?.terminate();worker=null;for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('Terrain worker unavailable'));}pending.clear();}
export function computeTerrain(recipe,previous,priority=1){return scheduler.submit(()=>compute(recipe,previous),priority);}
async function compute(recipe,previous){try{if(!worker){worker=new Worker(new URL('./terrain-worker.mjs',import.meta.url),{type:'module'});worker.onerror=fail;worker.onmessage=({data})=>{const p=pending.get(data.id);if(!p)return;pending.delete(data.id);clearTimeout(p.timer);if(data.error)p.reject(Error(data.error));else p.resolve(data.heights);};}const heights=await new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject,timer:setTimeout(fail,5000)});worker.postMessage({id,recipe});});return terrainFromHeights(recipe,heights);}catch{return terrain(recipe,previous);}}
