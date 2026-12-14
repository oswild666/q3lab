import {geologyAt} from './geology.mjs';
// Game geometry only; no real-world structural design claims.
export function sitePlan(p,sample,seedAt){
 const a=(p.rotation||0)*Math.PI/180,points=[];
 for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=(i/4-.5)*p.w,z=(j/4-.5)*p.d,X=p.x+x*Math.cos(a)+z*Math.sin(a),Z=p.z-x*Math.sin(a)+z*Math.cos(a),y=sample(X,Z);if(!Number.isFinite(y))return null;points.push({x,z,y,g:geologyAt(seedAt(X,Z),X,Z,y)});}
 const max=Math.max(...points.map(q=>q.y)),min=Math.min(...points.map(q=>q.y)),relief=max-min,base=max+Math.max(0,p.y||0),wet=points.some(q=>q.y-q.g.groundwater<1.5),clay=points.filter(q=>q.g.soil==='clay').length>8;
 const kind=relief>1.5?'piers':wet||clay?'raft':'spread',parts=[];
 if(kind==='raft')parts.push({x:0,z:0,y:-(base-min+.35)/2,w:p.w,d:p.d,h:base-min+.35});
 else {for(const q of points.filter((_,i)=>[0,2,4,10,12,14,20,22,24].includes(i))){const h=base-q.y+Math.min(3,q.g.topsoil+q.g.subsoil);parts.push({x:q.x*.85,z:q.z*.85,y:-h/2,w:Math.min(p.w/5,1.2),d:Math.min(p.d/5,1.2),h});}parts.push({x:0,z:0,y:-.15,w:p.w,d:p.d,h:.3});}
 return {kind,base,relief,wet,parts};
}
