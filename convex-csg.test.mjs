import assert from 'node:assert/strict';
import {convexBoolean,exportMap} from './convex-csg.mjs';
import {parseMap} from './map-core.mjs';
import {hull} from './convex-brush.mjs';
const a={type:'box',x:0,y:0,z:0,w:2,h:2,d:2},b={...a,x:1};
for(const [op,n] of [['union',2],['subtract',1],['intersect',1]]){const r=convexBoolean([a,b],op);assert.equal(r.length,n);r.forEach(p=>hull(p.convex));const m=exportMap(r);assert.equal(m.count,n);assert.equal(parseMap(m.text).stats.failedBrushes,0);}
assert.ok(convexBoolean([a,{...b,rotation:35}],'subtract').length);assert.equal(convexBoolean([a,{...b,x:10}],'intersect').length,0);console.log('convex CSG passed');
