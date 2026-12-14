import assert from 'node:assert/strict';
import {AutoPersistence,evictionCandidate} from './world-auto.mjs';
const a={terrain:{worldVersion:1},x:0,z:0},b={terrain:{worldVersion:1},x:500,z:0},c={terrain:{worldVersion:1},x:600,z:0};
assert.equal(evictionCandidate([a,b,c],2,0,0),b);assert.equal(evictionCandidate([a,b,{terrainFit:'anchor'}],-1,0,0),null);assert.equal(evictionCandidate([a],-1,0,0),null);
let removed=0,saved=0,current=true;const e=new AutoPersistence({save:async()=>{saved++}}),job={current:()=>current,remove:()=>removed++};assert(await e.tick(0,job));assert.equal(removed,1);assert.equal(await e.tick(1,job),false);current=false;assert.equal(await e.tick(2000,job),false);assert.equal(removed,1);assert.equal(saved,2);const f=new AutoPersistence({save:async()=>{throw Error('disk')}});await assert.rejects(f.tick(0,job));assert.equal(removed,1);assert.equal(f.busy,false);console.log('PASS auto eviction safeguards');
