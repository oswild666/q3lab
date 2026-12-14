import assert from 'node:assert/strict';
import {terrain} from './terrain.mjs';
import {terrainChunks,chunkArrays,dirtyChunks} from './terrain-chunks.mjs';
for(const resolution of [16,65,128,256]){const a=terrain({resolution}),cs=terrainChunks(a);assert.equal(cs.reduce((s,c)=>s+c.indices.length,0),a.indices.length);const seen=new Map();for(const c of cs){const v=chunkArrays(a,c);c.ids.forEach((id,i)=>{const val=[...v.position.slice(i*3,i*3+3),...v.normal.slice(i*3,i*3+3),...v.color.slice(i*3,i*3+3)];if(seen.has(id))assert.deepEqual(val,seen.get(id));seen.set(id,val);});}assert.equal(seen.size,(resolution+1)**2);assert.equal(dirtyChunks(a,a,cs).length,0);}
const a=terrain({resolution:128}),b=terrain({resolution:128,edits:[{mode:'raise',x:10,z:10,radius:2,strength:1,target:0}]});const cs=terrainChunks(a),dirty=dirtyChunks(a,b,cs);assert(dirty.length>0&&dirty.length<cs.length);console.log('PASS: coverage, shared borders, normals, local dirty chunks',dirty.length,'/',cs.length);
