// Single-surface MD3 v15, world-space baked frames, Z-up.
export function md3(poses,indices,scale=32,tags=[],uv=[]){
 const nf=poses.length,nv=poses[0].length/3,nt=indices.length/3;
 if(nf>1024||nv>4096||nt>8192||!nf||!nv)throw Error('MD3 limits exceeded');
 const frameOff=108,tagOff=frameOff+56*nf,surfOff=tagOff+112*tags.length*nf,triOff=108,stOff=triOff+12*nt,xyzOff=stOff+8*nv,end=xyzOff+8*nv*nf;
 const b=new ArrayBuffer(surfOff+end),d=new DataView(b);const i=(o,x)=>d.setInt32(o,x,true),f=(o,x)=>d.setFloat32(o,x,true),s=(o,x)=>{for(let j=0;j<x.length;j++)d.setUint8(o+j,x.charCodeAt(j));};
 s(0,'IDP3');i(4,15);s(8,'character');i(76,nf);i(80,tags.length);i(84,1);i(92,frameOff);i(96,tagOff);i(100,surfOff);i(104,b.byteLength);
 const a=surfOff;s(a,'IDP3');s(a+4,'body');i(a+72,nf);i(a+80,nv);i(a+84,nt);i(a+88,triOff);i(a+92,stOff);i(a+96,stOff);i(a+100,xyzOff);i(a+104,end);
 tags.forEach((tag,j)=>tag.frames.forEach((t,k)=>{const o=tagOff+(k*tags.length+j)*112;s(o,tag.name);t.origin.forEach((x,h)=>f(o+64+h*4,x*scale));t.axis.forEach((x,h)=>f(o+76+h*4,x));}));uv.forEach((x,j)=>f(a+stOff+j*4,x));
 indices.forEach((x,j)=>i(a+triOff+j*4,x));
 poses.forEach((p,k)=>{const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];let rad=0;const q=[];for(let j=0;j<p.length;j+=3){const v=[p[j+2]*scale,-p[j]*scale,p[j+1]*scale];q.push(...v);v.forEach((x,h)=>{lo[h]=Math.min(lo[h],x);hi[h]=Math.max(hi[h],x);});rad=Math.max(rad,Math.hypot(...v));}const o=frameOff+k*56;lo.forEach((x,j)=>f(o+j*4,x));hi.forEach((x,j)=>f(o+12+j*4,x));f(o+36,rad);s(o+40,'frame'+k);
 const normals=new Float64Array(q.length);for(let j=0;j<indices.length;j+=3){const [u,v,w]=indices.slice(j,j+3).map(x=>x*3);const x=q[v]-q[u],y=q[v+1]-q[u+1],z=q[v+2]-q[u+2],X=q[w]-q[u],Y=q[w+1]-q[u+1],Z=q[w+2]-q[u+2];for(const h of [u,v,w]){normals[h]+=y*Z-z*Y;normals[h+1]+=z*X-x*Z;normals[h+2]+=x*Y-y*X;}}
 for(let j=0;j<nv;j++){const off=a+xyzOff+(k*nv+j)*8;for(let h=0;h<3;h++){const x=Math.round(q[j*3+h]*64);if(!Number.isFinite(x)||x<-32768||x>32767)throw Error('MD3 coordinate out of range');d.setInt16(off+h*2,x,true);}const [x,y,z]=normals.slice(j*3,j*3+3),l=Math.hypot(x,y,z)||1;const lat=Math.round(Math.atan2(y,x)*255/(2*Math.PI))&255,lng=Math.round(Math.acos(Math.max(-1,Math.min(1,z/l)))*255/(2*Math.PI))&255;d.setUint16(off+6,(lat<<8)|lng,true);}});return b;
}
