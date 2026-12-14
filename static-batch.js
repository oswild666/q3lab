import * as T from 'three';
import {BatchCache} from './resource-cache.mjs';
const cache=new BatchCache();
export const clearBatches=()=>cache.clear();
// Temporary viewport batches: source meshes and their resources remain owned by the editor.
export function batchViewport(root,items,excluded){
 const buckets=new Map(),group=new T.Group(),hidden=[];root.updateMatrixWorld(true);
 for(let i=0;i<items.length;i++){const p=items[i],g=root.children[i];if(!p.convex||!g?.visible||excluded.includes(i))continue;
 for(const m of g.children){const a=m.geometry?.attributes,mat=m.material;if(!m.isMesh||!m.visible||!m.userData.brushFace||!a?.position||!a.normal||!a.uv||m.geometry.index||!mat?.isMeshStandardMaterial||mat.transparent)continue;
 const tex=mat.map;const key=JSON.stringify([Math.floor(g.position.x/32),Math.floor(g.position.z/32),mat.color.getHex(),mat.roughness,mat.metalness,tex?.image?.dataset?.batchKey||tex?.uuid||null]);
 if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(m);}}
 let calls=0;const keys=new Set();for(const [key,list] of buckets){if(list.length<2)continue;keys.add(key);const signature=JSON.stringify(list.map(m=>[m.uuid,m.geometry.uuid,m.material.uuid,m.matrixWorld.elements]));const entry=cache.get(key,signature,()=>{const pos=[],norm=[],uv=[],v=new T.Vector3(),n=new T.Vector3();for(const m of list){const a=m.geometry.attributes,nm=new T.Matrix3().getNormalMatrix(m.matrixWorld);for(let j=0;j<a.position.count;j++){v.fromBufferAttribute(a.position,j).applyMatrix4(m.matrixWorld);n.fromBufferAttribute(a.normal,j).applyMatrix3(nm).normalize();pos.push(v.x,v.y,v.z);norm.push(n.x,n.y,n.z);uv.push(a.uv.getX(j),a.uv.getY(j));}}
 const geo=new T.BufferGeometry();for(const [k,data,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])geo.setAttribute(k,new T.Float32BufferAttribute(data,size));geo.computeBoundingSphere();return {mesh:new T.Mesh(geo,list[0].material),dispose(){geo.dispose();}};});group.add(entry.mesh);hidden.push(...list);calls+=list.length-1;}cache.retain(keys);
 return {group,hidden,calls,dispose(){group.clear();}};
}
