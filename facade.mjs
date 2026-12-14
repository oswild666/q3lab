// Coordinates in metres, relative to a facade bay's bottom left.
export function wallPieces(w,h,mode='solid',openings=[]){
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)throw Error('Invalid wall size');
 if(!['open','solid','window','door','partial','custom'].includes(mode))throw Error('Invalid facade mode');
 if(mode==='open')return [];
 if(mode==='partial')return [{x:0,y:0,w,h:h*.4}];
 const holes=mode==='window'?[{x:w*.2,y:h*.3,w:w*.6,h:h*.45}]:mode==='door'?[{x:w*.2,y:0,w:w*.6,h:Math.min(2.2,h*.85)}]:mode==='custom'?openings:[];
 if(!Array.isArray(holes)||holes.length>24)throw Error('Maximum 24 openings');
 for(const a of holes)if(![a.x,a.y,a.w,a.h].every(Number.isFinite)||a.x<0||a.y<0||a.w<=0||a.h<=0||a.x+a.w>w+1e-8||a.y+a.h>h+1e-8)throw Error('Opening outside bay');
 const xs=[...new Set([0,w,...holes.flatMap(a=>[a.x,a.x+a.w])])].sort((a,b)=>a-b),ys=[...new Set([0,h,...holes.flatMap(a=>[a.y,a.y+a.h])])].sort((a,b)=>a-b),out=[];
 for(let i=1;i<xs.length;i++)for(let j=1;j<ys.length;j++){const x=xs[i-1],y=ys[j-1],W=xs[i]-x,H=ys[j]-y;if(W<1e-8||H<1e-8||holes.some(a=>x+W/2>a.x&&x+W/2<a.x+a.w&&y+H/2>a.y&&y+H/2<a.y+a.h))continue;out.push({x,y,w:W,h:H});}return out;
}
