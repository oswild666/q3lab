// Render residency planner. Canonical terrain remains resident for editing/export.
export const lightCPU=Object.freeze({pixelRatio:1,near:12,radius:100,hysteresis:20});
export function streamPlan(chunks,p,camera,previous=new Set(),radius=100,hysteresis=20){
 const step=p.size/p.resolution,half=p.size/2,active=new Set();
 for(let i=0;i<chunks.length;i++){const c=chunks[i],x=c.x*step-half,z=c.z*step-half;
 const d=Math.hypot(Math.max(x-camera.x,0,camera.x-x-c.w*step),Math.max(z-camera.z,0,camera.z-z-c.d*step));
 if(d<=radius+(previous.has(i)?hysteresis:0))active.add(i);}
 return active;
}
