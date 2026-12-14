import {buildAtlas,atlasUV} from './atlas.mjs';
// Split material groups before remapping: shared vertices may belong to different zones.
export async function exportAtlasGLB(T,source,appearance,colors,size){
 const {canvas,manifest}=await buildAtlas(appearance.textures,colors,size);
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 const atlasMaterial=new T.MeshStandardMaterial({map:texture,color:0xffffff,roughness:1,side:T.DoubleSide,flatShading:true});
 const root=new T.Group();source.updateMatrixWorld(true);
 source.traverse(o=>{if(!o.isMesh)return;const g=o.geometry, mats=Array.isArray(o.material)?o.material:[o.material];const zones=Object.keys(g.userData.uvZones||{});const groups=g.groups.length?g.groups:[{start:0,count:g.index?.count??g.attributes.position.count,materialIndex:0}];
 const expanded=g.index?g.toNonIndexed():g.clone();
 const buckets=new Map();for(const q of groups){const k=q.materialIndex||0;if(!buckets.has(k))buckets.set(k,[]);for(let i=q.start;i<q.start+q.count;i++)buckets.get(k).push(i);}
 for(const [k,ids] of buckets){const zone=zones[k];const rect=manifest.regions.find(r=>r.slot===zone);const out=new T.BufferGeometry();for(const [name,a] of Object.entries(expanded.attributes)){const values=[];for(const i of ids)for(let j=0;j<a.itemSize;j++)values.push(a.array[i*a.itemSize+j]);out.setAttribute(name,new T.Float32BufferAttribute(values,a.itemSize));}if(rect&&out.attributes.uv){const uv=out.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,...atlasUV(rect,size,uv.getX(i),uv.getY(i)));}out.applyMatrix4(o.matrixWorld);const mat=rect?atlasMaterial:mats[k].clone();if(!rect){mat.wireframe=false;mat.emissive?.set(0);}const mesh=new T.Mesh(out,mat);mesh.name=zone||o.name||'detail';root.add(mesh);}expanded.dispose();});
 try{const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');return await new GLTFExporter().parseAsync(root,{binary:true});}finally{root.traverse(o=>{o.geometry?.dispose();if(o.material&&o.material!==atlasMaterial)o.material.dispose();});atlasMaterial.dispose();texture.dispose();}
}
