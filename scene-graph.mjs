export function pathOf(p){return p.groupPath?.length?p.groupPath:p.groupId?[{id:p.groupId,name:p.groupName||'Group'}]:[];}
export function normalizeScene(items){const seen=new Set();for(const p of items){if(typeof p.objectId!=='string'||seen.has(p.objectId))p.objectId=crypto.randomUUID();seen.add(p.objectId);}return items;}
export function groupAt(p,scope){const path=pathOf(p),i=scope?path.findIndex(g=>g.id===scope)+1:0;return path[i];}
export function scopedMembers(items,i,scope){const p=items[i];if(!p)return [];const g=groupAt(p,scope);return g?items.flatMap((v,j)=>pathOf(v).some(x=>x.id===g.id)?[j]:[]):[i];}
export function wrapGroup(p,g,scope){const path=pathOf(p),i=scope?path.findIndex(x=>x.id===scope)+1:0;const next=[...path.slice(0,i),g,...path.slice(i)];return {...p,groupPath:next,groupId:next[0].id,groupName:next[0].name};}
export function unwrapGroup(p,scope){const path=[...pathOf(p)],i=scope?path.findIndex(x=>x.id===scope)+1:0;path.splice(i,1);const {groupId,groupName,groupPath,...rest}=p;return path.length?{...rest,groupPath:path,groupId:path[0].id,groupName:path[0].name}:rest;}
