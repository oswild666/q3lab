import assert from 'node:assert/strict';
import {readCompleteWorld} from './world-import.mjs';
import {worldTile,tileCenter} from './terrain-world.mjs';
import {terrainRecipe} from './terrain.mjs';
import {objectWanted} from './world-object-stream.mjs';
const tile=(x,z)=>{const terrain=terrainRecipe(worldTile(x,z));return {type:'terrain',terrain,...tileCenter(terrain)}};
const p={version:2,kind:'q3lab-world',items:[tile(0,0)],archived:[tile(-1,0)]};
assert.deepEqual(readCompleteWorld(p,'new').archived,p.archived);assert.throws(()=>readCompleteWorld({...p,archived:p.items},'new'));
const b={type:'box',x:0,z:0,w:10,d:10};assert(!objectWanted(b,300,0,true,false));assert(objectWanted(b,300,0,true,true));assert(objectWanted(b,220,0,true,false));assert(!objectWanted(b,220,0,false,false));console.log('PASS import validation and object residency hysteresis');
