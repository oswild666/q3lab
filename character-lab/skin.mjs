import {jointWeight} from './weights.mjs';
import {applyNative} from './native-uv.mjs';
import {textureMaterial} from './textures.mjs';
import {headMesh,ringScale,defaults} from './appearance.mjs';
// Continuous ring strips with two-body linear blend skinning at joints.
export function createSkin(T,parts,appearance=defaults()){
 const group=new T.Group(), strips=[]; const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 function strip(chain){const rings=[],n=8;
 chain.forEach((p,i)=>{for(const t of [0,.22,.78,1]){if(i&&t===0)continue;const next=chain[i+1];const joint=t===1&&next;const center=V(0,p.length*(.5-t),0);const taper=t===0||t===1?.82:1;const ring=[],[sx,sz]=ringScale(appearance,p.name,t);for(let j=0;j<n;j++){const a=2*Math.PI*j/n;const local=center.clone().add(V(Math.cos(a)*p.width*.5*taper*sx,0,Math.sin(a)*p.depth*.5*taper*sz));const world=local.clone().add(p.body.translation());ring.push({p,local,next:joint?next:null,other:joint?world.clone().sub(next.body.translation()):null});}rings.push(ring);}});
 const verts=rings.flat(),idx=[];verts.forEach((r,i)=>r.key=`${strips.length}:${i}`);for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;idx.push(a,b,c,b,d,c);}for(let j=1;j<n-1;j++){idx.push(0,j+1,j);const a=(rings.length-1)*n;idx.push(a,a+j,a+j+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(verts.length*3),3));g.setIndex(idx);const uv=verts.flatMap((r,i)=>[(i%n)/n,.5+r.local.y/r.p.length]);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));const materials=chain.map(p=>{const m=new T.MeshStandardMaterial({color:p.color,flatShading:true,side:T.DoubleSide});textureMaterial(T,m,appearance.textures?.[p.name]);return m;});for(let i=0;i<idx.length;i+=3){const p=verts[idx[i]].p;g.addGroup(i,3,chain.indexOf(p));}g.userData.uvZones={};for(const p of chain)g.userData.uvZones[p.name]=verts.flatMap((r,i)=>r.p===p?[i]:[]);applyNative(g,appearance);const m=new T.Mesh(g,materials);m.frustumCulled=false;group.add(m);strips.push({verts,g,m,chain});}
 const by=n=>parts.filter(p=>p.name===n);const hp=by('head')[0],face=headMesh(T,appearance,hp.width,hp.length,hp.depth,hp.color);group.add(face);strip([by('torso')[0],by('pelvis')[0]]);for(let i=0;i<2;i++){strip([by('upper arm')[i],by('forearm')[i]]);strip([by('thigh')[i],by('shin')[i],by('foot')[i]]);}
 function update(selected){face.position.copy(hp.mesh.position);face.quaternion.copy(hp.mesh.quaternion);for(const {verts,g,m,chain} of strips){const a=g.attributes.position;verts.forEach((r,i)=>{const x=r.local.clone().applyQuaternion(r.p.mesh.quaternion).add(r.p.mesh.position);if(r.next)x.lerp(r.other.clone().applyQuaternion(r.next.mesh.quaternion).add(r.next.mesh.position),jointWeight(r,appearance));a.setXYZ(i,x.x,x.y,x.z);});a.needsUpdate=true;g.computeVertexNormals();for(const mat of m.material)mat.emissive.set(chain.some(p=>p.name===selected)?0x302719:0);}}
 return {group,update,strips,face,headPart:hp};
}
