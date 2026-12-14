import assert from 'node:assert/strict';
import {sitePlan} from './geological-site.mjs';
import {terrain} from './terrain.mjs';
import {worldTile} from './terrain-world.mjs';
import {seamSampler} from './terrain-seams.mjs';
import {chunkArrays} from './terrain-chunks.mjs';
const p={x:0,z:0,w:10,d:10};assert.equal(sitePlan(p,x=>x,()=>42).kind,'piers');assert.equal(sitePlan(p,()=>null,()=>42),null);assert.ok(sitePlan(p,()=>0,()=>42).parts.every(q=>q.h>0));
const a=terrain(worldTile(0,0,{soil:'geology'})),b=terrain(worldTile(1,0,{soil:'geology'})),s=seamSampler([a,b]);const A=chunkArrays(a,{ids:[32*65+64]},s),B=chunkArrays(b,{ids:[32*65]},s);assert.deepEqual(A.normal,B.normal);assert.deepEqual(A.color,B.color);console.log('PASS site plans and shared seam normals/colors');
