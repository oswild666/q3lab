// Bounded cache of disposable, derived heightfields (not authoritative edits).
export class HeightfieldLRU {
 constructor({maxBytes=4*1024*1024,maxEntries=64}={}){this.maxBytes=maxBytes;this.maxEntries=maxEntries;this.entries=new Map();this.bytes=0;this.hits=0;this.misses=0;}
 get(key){const e=this.entries.get(key);if(!e){this.misses++;return undefined;}this.hits++;this.entries.delete(key);this.entries.set(key,e);return e.data.slice();}
 set(key,heights){this.delete(key);const data=Float64Array.from(heights);if(data.byteLength>this.maxBytes)return;this.entries.set(key,{data});this.bytes+=data.byteLength;while(this.bytes>this.maxBytes||this.entries.size>this.maxEntries)this.delete(this.entries.keys().next().value);}
 delete(key){const e=this.entries.get(key);if(e){this.bytes-=e.data.byteLength;this.entries.delete(key);}}
 clear(){this.entries.clear();this.bytes=0;}
}
export function heightfieldKey(recipe){return JSON.stringify(Object.keys(recipe).sort().map(k=>[k,recipe[k]]));}
