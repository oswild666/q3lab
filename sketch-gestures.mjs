import {snap} from './brush-core.mjs';
export const groupId=()=>globalThis.crypto.randomUUID();
export function members(items,i){const id=items[i]?.groupId;return id?items.flatMap((p,j)=>p.groupId===id?[j]:[]):items[i]?[i]:[];}
export function movable(p){return p&&!p.terrain&&!p.engineering&&!p.points;}
export function resizable(p){return movable(p)&&['box','sphere','cylinder','cone','wedge'].includes(p.type)&&!['studioBuilding','building','unfinished','vegetation','roof','stair','gableWall','decals','terrainFit'].some(k=>p[k]&&p[k]!=='off');}
export function translated(p,d,g){return {...p,x:(p.x||0)+snap(d[0],g),y:(p.y||0)+snap(d[1],g),z:(p.z||0)+snap(d[2],g)};}
export function duplicateSet(items,indices){const ids=new Map();return indices.map(i=>{const p=structuredClone(items[i]);p.objectId=groupId();if(p.groupPath)p.groupPath=p.groupPath.map(g=>{if(!ids.has(g.id))ids.set(g.id,groupId());return {...g,id:ids.get(g.id)};});if(p.groupId){if(!ids.has(p.groupId))ids.set(p.groupId,groupId());p.groupId=ids.get(p.groupId);}return p;});}
