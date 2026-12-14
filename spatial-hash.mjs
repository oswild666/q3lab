export class SpatialHash {
 constructor(size=64){this.size=size;this.cells=new Map();this.records=new Map();this.large=new Set();}
 keys(b){const s=this.size,x=Math.floor(b[0]/s),z=Math.floor(b[1]/s),X=Math.floor(b[2]/s),Z=Math.floor(b[3]/s);if(!b.every(Number.isFinite)||X<x||Z<z)throw Error('Invalid bounds');if((X-x+1)*(Z-z+1)>4096)return null;const out=[];for(let j=z;j<=Z;j++)for(let i=x;i<=X;i++)out.push(`${i}:${j}`);return out;}
 remove(id){const r=this.records.get(id);if(!r)return;for(const k of r.keys||[]){const c=this.cells.get(k);c.delete(id);if(!c.size)this.cells.delete(k);}this.large.delete(id);this.records.delete(id);}
 set(id,b){const keys=this.keys(b);this.remove(id);this.records.set(id,{b:[...b],keys});if(!keys)this.large.add(id);else for(const k of keys){if(!this.cells.has(k))this.cells.set(k,new Set());this.cells.get(k).add(id);}}
 query(b){const keys=this.keys(b),ids=new Set(this.large);if(keys)for(const k of keys)for(const id of this.cells.get(k)||[])ids.add(id);else for(const id of this.records.keys())ids.add(id);return [...ids].filter(id=>{const a=this.records.get(id).b;return a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1];});}
}
