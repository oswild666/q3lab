import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {detailSpec,detailBoxes} from './hard-surface.mjs';
export function hardGeometry(p){const {bevel:b,count}=detailSpec(p);if(p.kind==='vent'||p.kind==='ribs'){const gs=detailBoxes(p.kind,count).map(([x,y,z,w,h,d])=>new T.BoxGeometry(w,h,d).translate(x,y,z));const g=mergeGeometries(gs);gs.forEach(x=>x.dispose());return g;}
const s=new T.Shape(),a=.5-b;s.moveTo(-a,-a);s.lineTo(a,-a);s.lineTo(a,a);s.lineTo(-a,a);s.closePath();const depth=p.kind==='panel'?.35:1;const edge=Math.min(b,depth*.24);const g=new T.ExtrudeGeometry(s,{depth:depth-2*edge,bevelEnabled:true,bevelThickness:edge,bevelSize:b,bevelSegments:1,steps:1,curveSegments:1});g.translate(0,0,-(depth-2*edge)/2);g.scale(1,1,1/depth);return g;}
