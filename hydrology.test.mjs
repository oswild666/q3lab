import assert from 'node:assert/strict';
import {drainage} from './hydrology.mjs';
const n=16,values=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)values.push(j*(n+1)+i,Math.max(Math.abs(i-8),Math.abs(j-8))===8?5:0);
const p={x:0,z:0,terrain:{size:16,resolution:n,edits:[{mode:'haloPatch',values}]}};
const a=drainage([p],{threshold:2});assert.equal(a.drainedArea,256);assert.equal(a.maxDepth,5);assert(a.lakes.length>0);assert(a.rivers.length>0);assert.deepEqual(a,drainage([p],{threshold:2}));console.log('PASS depression fill, drainage area, deterministic output');
