import {dependencyGraph} from './world-dependencies.mjs';
// Conservative automatic eviction: preserve anchor, selection and dependent objects.
export function evictionCandidate(items,selected,x,z,{radius=320,budget=16,minDistance=192}={}){
 const tiles=items.filter(p=>p.terrain?.worldVersion);if(tiles.length<2)return null;const graph=dependencyGraph(items);
 return tiles.slice(1).filter(p=>p!==items[selected]&&!graph.get(p).length).map(p=>({p,d:Math.hypot(p.x-x,p.z-z)})).filter(({d})=>d>radius||(tiles.length>budget&&d>minDistance)).sort((a,b)=>b.d-a.d)[0]?.p??null;
}
export class AutoPersistence{
 constructor({save,interval=2000}){this.save=save;this.interval=interval;this.last=-Infinity;this.busy=false;}
 async tick(now,job){if(!job||this.busy||now-this.last<this.interval)return false;this.last=now;this.busy=true;try{await this.save(job);if(!job.current())return false;job.remove();return true;}finally{this.busy=false;}}
}
