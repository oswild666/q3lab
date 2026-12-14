import * as T from 'three';
import {ResourceCache} from './resource-cache.mjs';
const textures=new ResourceCache();
function shareMap(mat){const original=mat.map,key=original.image.dataset.batchKey;const lease=textures.acquire(key,()=>original,t=>t.dispose());if(lease.value!==original)original.dispose();mat.map=lease.value;mat.map.userData.q3Shared=true;mat.addEventListener('dispose',lease.release);}
import {hull} from './convex-brush.mjs';
import {faceKey,materialRecipe,faceUV} from './brush-material.mjs';
import {floorMesh} from './floor-view.js';
import {floorRecipe,floorPeriod} from './floor-surface.mjs';
export function materialBrush(g,p){const a=hull(p.convex);a.faces.forEach((f,i)=>{const q=materialRecipe(p.faceMaterials?.[faceKey(f)]||{color:p.color||'#a8a9a2'}),pos=[],uv=[];let mat,period=[1,1];if(q.style==='plain')mat=new T.MeshStandardMaterial({color:q.color});else{period=floorPeriod(floorRecipe(q));const temp=floorMesh(q,...period);mat=temp.material;temp.geometry.dispose();mat.polygonOffset=false;shareMap(mat);}for(let j=1;j<f.length-1;j++)for(const k of [f[0],f[j],f[j+1]]){const v=p.convex[k];pos.push(...v);uv.push(...faceUV(v,a.planes[i].n,p,q,period));}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.userData.collision=p.collision!==false;m.userData.brushFace=faceKey(f);g.add(m);});}
