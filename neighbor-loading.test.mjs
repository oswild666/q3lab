import assert from 'node:assert/strict';
import {loadNeighbors,addresses} from './neighbor-loading.mjs';
import {worldTile,tileCenter} from './terrain-world.mjs';
import {terrainRecipe} from './terrain.mjs';
import {engineeringJob} from './engineering-jobs.mjs';
const t=terrainRecipe(worldTile(0,0)),p={type:'terrain',terrain:t,...tileCenter(t),y:0};let calls=0;const out=await loadNeighbors([p],p,[[0,0],[1,0]],async q=>{calls++;return {...q,style:'archived'};});assert.equal(calls,1);assert.equal(out[1].style,'archived');assert.equal(addresses([120,10,140,20]).length,2);await assert.rejects(loadNeighbors([p],p,[[1,0]],async()=>{throw Error('storage');}),/storage/);assert.equal(engineeringJob({kind:'corridor',items:out,a:[110,64],b:[145,64],opts:{width:4,shoulder:4}}).items.length,2);console.log('neighbor loading and engineering job OK');
