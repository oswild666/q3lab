import assert from 'node:assert/strict';
import {worldStore,readWorldSnapshot} from './world-storage.mjs';
const m=new Map(),storage={setItem:(k,v)=>m.set(k,v),getItem:k=>m.get(k)??null};
const s=worldStore(storage,'test'),items=[{terrain:{tx:-1,tz:2,edits:[{mode:'raise',strength:2}]}},{type:'road',points:[[0,0],[1,1]]}];s.save(items);assert.deepEqual(s.load(),items);items[0].terrain.edits=[];assert.equal(s.load()[0].terrain.edits.length,1);assert.throws(()=>worldStore(storage,'other').load());assert.throws(()=>readWorldSnapshot('{"version":2}'));console.log('PASS snapshot roundtrip, isolation, missing and invalid snapshots');
