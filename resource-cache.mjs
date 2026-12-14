// Reference counted resources, released when the last owner disposes.
export class ResourceCache {
 constructor(){this.entries=new Map();}
 acquire(key,create,destroy){let e=this.entries.get(key);if(!e){e={value:create(),refs:0,destroy};this.entries.set(key,e);}e.refs++;let released=false;return {value:e.value,release:()=>{if(released)return;released=true;if(--e.refs===0){this.entries.delete(key);e.destroy(e.value);}}};}
 get size(){return this.entries.size;}
}
export class BatchCache {
 constructor(){this.entries=new Map();}
 get(key,signature,create){let e=this.entries.get(key);if(e?.signature===signature)return e.value;if(e)e.value.dispose();const value=create();this.entries.set(key,{signature,value});return value;}
 retain(keys){for(const [k,e] of this.entries)if(!keys.has(k)){e.value.dispose();this.entries.delete(k);}}
 clear(){this.retain(new Set());}
}
