import {terrain} from './terrain.mjs';
import {corridor,earthworks,corridorParts} from './engineering-build.mjs';
import {retainingParts} from './slope-architecture.mjs';
import {erodeRegion} from './terrain-erosion.mjs';
import {drainage} from './hydrology.mjs';
export function engineeringJob({kind,items,a,b,opts,walls}){if(kind==='erosion')return erodeRegion(items,opts);if(kind==='hydrology')return drainage(items,opts);if(kind!=='corridor')throw Error('Unknown engineering job');const tiles=items.filter(p=>p.terrain).map(p=>[p,terrain(p.terrain)]).reverse();const sample=(x,z)=>{for(const [p,t] of tiles){const h=t.sample(x-p.x,z-p.z);if(h!==null)return h+(p.y||0);}return null;};const c=corridor(sample,a,b,opts);return {items:earthworks(items,c),parts:[...corridorParts(c),...(walls?retainingParts(c,sample,walls):[])]};}
