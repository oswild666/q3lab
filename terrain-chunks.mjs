import {seamColor} from './terrain-seams.mjs';
// Shared grid, fixed-size tiles, globally consistent normals.
export function terrainChunks(a, cells=32){
 const n=a.p.resolution, stride=n+1, out=[];
 for(let z=0;z<n;z+=cells)for(let x=0;x<n;x+=cells){
 const w=Math.min(cells,n-x),d=Math.min(cells,n-z),ids=[],indices=[];
 for(let j=0;j<=d;j++)for(let i=0;i<=w;i++){ids.push((z+j)*stride+x+i);const k=j*(w+1)+i;if(i<w&&j<d)indices.push(k,k+w+1,k+1,k+1,k+w+1,k+w+2);}
 out.push({x,z,w,d,ids,indices});}return out;
}
export function chunkArrays(a,c,neighbor){const position=[],color=[],normal=[],n=a.p.resolution,s=n+1,step=a.p.size/n;
 for(const k of c.ids){const i=k%s,j=Math.floor(k/s),h=k=>a.vertices[k*3+1];position.push(...a.vertices.slice(k*3,k*3+3));color.push(...a.colors.slice(k*3,k*3+3));let dx=(h(j*s+Math.min(n,i+1))-h(j*s+Math.max(0,i-1)))/(step*(i===0||i===n?1:2)),dz=(h(Math.min(n,j+1)*s+i)-h(Math.max(0,j-1)*s+i))/(step*(j===0||j===n?1:2));if(neighbor&&a.p.worldVersion){const L=neighbor(a,i-1,j),R=neighbor(a,i+1,j),U=neighbor(a,i,j-1),D=neighbor(a,i,j+1);if(Number.isFinite(L)&&Number.isFinite(R))dx=(R-L)/(2*step);if(Number.isFinite(U)&&Number.isFinite(D))dz=(D-U)/(2*step);if(a.p.soil==='geology')color.splice(color.length-3,3,...seamColor(a,i,j,Math.hypot(dx,dz)));}const l=Math.hypot(dx,1,dz);normal.push(-dx/l,1/l,-dz/l);}return {position,color,normal};}
export function dirtyChunks(before,after,chunks){const n=after.p.resolution,s=n+1,dirty=new Uint8Array(s*s);for(let k=0;k<dirty.length;k++)if(before.vertices[k*3+1]!==after.vertices[k*3+1]){dirty[k]=1;if(k%s)dirty[k-1]=1;if(k%s<n)dirty[k+1]=1;if(k>=s)dirty[k-s]=1;if(k+s<dirty.length)dirty[k+s]=1;}return chunks.filter(c=>c.ids.some(k=>dirty[k]));}
