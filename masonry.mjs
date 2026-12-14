import {union,sharedContours,key} from './topology.mjs';
export const masonryDefaults={sizeVariation:.65,irregularity:.85,bevel:.12,convexity:.25,relief:.35,organic:0,weathering:0,roughness:0,merge:0};
export function masonry(p){
 const cfg={...masonryDefaults,...p};for(const k of Object.keys(masonryDefaults))if(!Number.isFinite(cfg[k])||cfg[k]<0||cfg[k]>1)throw Error('Invalid '+k);
 let state=p.seed>>>0;const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const nx=Math.ceil(p.width/p.unitW),ny=Math.ceil(p.height/p.unitH);if(nx*ny>1200)throw Error('Polygon masonry limit: 1200 seeds');const dx=p.width/nx,dy=p.height/ny,sites=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)sites.push({x:(i+.5+(rand()-.5)*cfg.irregularity)*dx,y:(j+.5+(rand()-.5)*cfg.irregularity)*dy,w:(rand()-.5)*cfg.sizeVariation*Math.min(dx,dy)**2});
 const cells=[];for(const a of sites){let poly=[[0,0],[p.width,0],[p.width,p.height],[0,p.height]];for(const b of sites){if(a===b)continue;const nx=2*(b.x-a.x),ny=2*(b.y-a.y),c=b.x*b.x+b.y*b.y-a.x*a.x-a.y*a.y+a.w-b.w;const next=[];for(let i=0;i<poly.length;i++){const u=poly[i],v=poly[(i+1)%poly.length],f=nx*u[0]+ny*u[1]-c,g=nx*v[0]+ny*v[1]-c;if(f<=0)next.push(u);if((f<0&&g>0)||(f>0&&g<0)){const t=f/(f-g);next.push([u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])]);}}poly=next;if(poly.length<3)break;}if(poly.length<3)continue;
 cells.push(poly);}
 const canonical=new Map();for(let i=0;i<cells.length;i++)cells[i]=cells[i].map(v=>{const k=key(v);if(!canonical.has(k))canonical.set(k,v);return canonical.get(k);});
 if(cfg.merge)for(let i=0;i<cells.length;i++){if(rand()>cfg.merge)continue;for(let j=i+1;j<cells.length;j++){const merged=union(cells[i],cells[j]);if(merged){cells[i]=merged;cells.splice(j,1);break;}}}
 const amp=Math.min(dx,dy)*.045*cfg.organic,phase=(p.seed>>>0)%1000;
 const warp=([x,y])=>[x+amp*Math.sin(Math.PI*x/p.width)*Math.sin(y/dy*2+phase),y+amp*Math.sin(Math.PI*y/p.height)*Math.sin(x/dx*2+phase)];
 const contours=sharedContours(cells,warp);
 const out=[];for(const poly of contours){
 // Offset each directed edge locally; cap miters at sharp corners.
 const inset=poly.map((v,i)=>{const u=poly[(i+poly.length-1)%poly.length],w=poly[(i+1)%poly.length];const normal=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]};const a=normal(u,v),b=normal(v,w),f=p.gap/2/Math.max(.5,1+a[0]*b[0]+a[1]*b[1]);return [v[0]+(a[0]+b[0])*f,v[1]+(a[1]+b[1])*f];});
 const cx=inset.reduce((s,v)=>s+v[0],0)/inset.length,cy=inset.reduce((s,v)=>s+v[1],0)/inset.length;
 out.push({kind:'masonry',x:cx-p.width/2,y:cy,outline:inset.map(v=>[v[0]-cx,v[1]-cy]),d:p.depth*(1+(rand()-.5)*cfg.relief),shade:(rand()-.5)*p.variation,bevel:cfg.bevel,convexity:cfg.convexity,weathering:cfg.weathering,roughness:cfg.roughness,noiseSeed:state});}return out;
}
