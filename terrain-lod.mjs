// Editor-only adaptive mesh. Every leaf retains all original boundary samples,
// so even unequal neighbours share identical edge segments (no T junctions).
export function terrainLOD(a,camera,{near=18,maxLeaf=16}={}){
 const n=a.p.resolution,s=n+1,step=a.p.size/n,half=a.p.size/2,leaves=[],ids=[],indices=[],lookup=new Map();
 const id=(x,z)=>{const k=z*s+x;if(!lookup.has(k)){lookup.set(k,ids.length);ids.push(k);}return lookup.get(k);};
 function visit(x,z,w,d){
 const dx=Math.max(x*step-half-camera.x,0,camera.x-((x+w)*step-half)),dz=Math.max(z*step-half-camera.z,0,camera.z-((z+d)*step-half));
 const dist=Math.hypot(dx,dz,Math.max(0,Math.abs(camera.y||0)-10));
 const limit=Math.min(maxLeaf,2**Math.max(0,Math.floor(Math.log2(Math.max(1,dist/near)))));
 if(Math.max(w,d)>limit && (w>1||d>1)){
 const wx=Math.max(1,Math.floor(w/2)),dz=Math.max(1,Math.floor(d/2));
 for(const [xx,ww] of [[x,wx],[x+wx,w-wx]])for(const [zz,dd] of [[z,dz],[z+dz,d-dz]])if(ww&&dd)visit(xx,zz,ww,dd);return;
 }
 leaves.push({x,z,w,d});
 if(w===1||d===1){for(let j=z;j<z+d;j++)for(let i=x;i<x+w;i++)indices.push(id(i,j),id(i,j+1),id(i+1,j),id(i+1,j),id(i,j+1),id(i+1,j+1));return;}
 const center=id(x+Math.floor(w/2),z+Math.floor(d/2)),edge=[];
 for(let j=z;j<z+d;j++)edge.push(id(x,j));for(let i=x;i<x+w;i++)edge.push(id(i,z+d));for(let j=z+d;j>z;j--)edge.push(id(x+w,j));for(let i=x+w;i>x;i--)edge.push(id(i,z));
 for(let i=0;i<edge.length;i++)indices.push(center,edge[i],edge[(i+1)%edge.length]);
 }
 visit(0,0,n,n);return {ids,indices,leaves};
}
