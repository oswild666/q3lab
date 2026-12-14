import {terrainRecipe,terrain} from './terrain.mjs';
import {tileCenter} from './terrain-world.mjs';
import {tileRecordKey} from './world-tiles-store.mjs';
export function readCompleteWorld(raw,name){
 const p=typeof raw==='string'?JSON.parse(raw):raw;
 if(p?.version!==2||p.kind!=='q3lab-world'||!Array.isArray(p.items)||!Array.isArray(p.archived)||p.items.length>200||p.archived.length>10000||!name.trim()||name.length>80)throw Error('Invalid complete world');
 const base=p.items.find(q=>q?.terrain?.worldVersion);if(!base)throw Error('Missing world anchor');
 const seen=new Set(),settings=q=>JSON.stringify(Object.fromEntries(Object.entries(terrainRecipe(q.terrain)).filter(([k])=>!['tx','tz','edits'].includes(k)).sort(([a],[b])=>a.localeCompare(b))));
 for(const q of [...p.items,...p.archived]){if(!q||typeof q!=='object'||Array.isArray(q)||typeof q.type!=='string')throw Error('Invalid object recipe');if(q.terrain?.worldVersion){const t=terrainRecipe(q.terrain),c=tileCenter(t),k=`${t.tx}:${t.tz}`;if(settings(q)!==settings(base)||q.x!==c.x||q.z!==c.z||seen.has(k))throw Error('Inconsistent or duplicate world tile');seen.add(k);if(!Array.isArray(t.edits)||t.edits.length>4096)throw Error('Invalid edits');}}
 if(p.archived.some(q=>!q.terrain?.worldVersion))throw Error('Invalid archived tile');
 return structuredClone({items:p.items,archived:p.archived});
}
