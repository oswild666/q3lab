// Explicit named snapshots, independent of preview eviction.
export function worldSnapshot(items){if(!Array.isArray(items)||items.length>200)throw Error('World snapshot limit: 200 objects');return JSON.stringify({version:1,items});}
export function readWorldSnapshot(raw){const p=JSON.parse(raw);if(p.version!==1||!Array.isArray(p.items)||p.items.length>200)throw Error('Invalid world snapshot');return p.items;}
export function worldStore(storage,name){const key='q3lab.world.v1:'+name.trim();if(!name.trim()||name.length>80)throw Error('Invalid world name');return {save:items=>storage.setItem(key,worldSnapshot(items)),load:()=>{const raw=storage.getItem(key);if(raw===null)throw Error('World not found');return readWorldSnapshot(raw);}};}

// Named snapshots committed atomically. Legacy localStorage is read-only fallback.
export function indexedWorldStore(name,{idb=globalThis.indexedDB,legacy=globalThis.localStorage}={}){
 const key=name.trim();if(!key||name.length>80)throw Error('Invalid world name');
 async function transaction(mode,action){if(!idb)throw Error('IndexedDB unavailable');const db=await new Promise((resolve,reject)=>{const r=idb.open('q3lab-worlds',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('IndexedDB upgrade blocked'));});try{return await new Promise((resolve,reject)=>{const tx=db.transaction('snapshots',mode);const req=action(tx.objectStore('snapshots'));tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error||Error('World transaction aborted'));tx.onerror=()=>reject(tx.error||Error('World transaction failed'));});}finally{db.close();}}
 return {save:async items=>{const raw=worldSnapshot(items);await transaction('readwrite',s=>s.put(raw,key));},load:async()=>{const raw=await transaction('readonly',s=>s.get(key));if(raw!==undefined)return readWorldSnapshot(raw);if(legacy)return worldStore(legacy,key).load();throw Error('World not found');}};
}
