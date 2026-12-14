import {dependencyBounds} from './world-dependencies.mjs';
export function objectDistance(p,x,z){if(p.terrain||p.decals?.length)return 0;let b=dependencyBounds({...p,terrainFit:p.type==='road'?'anchor':p.terrainFit||'anchor'});if(!b)return 0;const r=Math.max(0,p.w||0,p.d||0,p.vegetation?.width||0,p.stair?.width||0,p.stair?.height||0);return Math.hypot(Math.max(b[0]-r-x,0,x-b[2]-r),Math.max(b[1]-r-z,0,z-b[3]-r));}
export function objectWanted(p,x,z,resident,selected){return selected||objectDistance(p,x,z)<=(resident?240:192);}
