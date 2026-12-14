import {groupId} from './sketch-gestures.mjs';
export function buildingPayload(raw){
 if(!raw||raw.project?.version!==1||!Array.isArray(raw.project.items)||!raw.project.items.length||!raw.model?.object||!Array.isArray(raw.model.geometries)||!Array.isArray(raw.bounds)||raw.bounds.length!==6||!raw.bounds.every(Number.isFinite))throw Error('Invalid Building Studio payload');
 const [a,b,c,d,e,f]=raw.bounds;if([d-a,e-b,f-c].some(v=>v<=0||v>200))throw Error('Building dimensions must be 0–200 m');
 if(JSON.stringify(raw).length>24*1024*1024)throw Error('Building snapshot exceeds 24 MiB');
 return structuredClone(raw);
}
export function buildingItem(raw,x,z,old){const q=buildingPayload(raw),[a,b,c,d,e,f]=q.bounds;return {type:'box',x,y:0,z,rotation:0,style:'plain',collision:true,terrainFit:'geological',groupId:old?.groupId||groupId(),groupName:old?.groupName||'Building Studio '+(q.project.items[0]?.name||q.project.items[0]?.type||'building'),...old,w:d-a,h:e-b,d:f-c,studioBuilding:q};}
