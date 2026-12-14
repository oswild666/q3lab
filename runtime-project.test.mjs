import assert from 'node:assert/strict';
import {runtimeProject} from './runtime-project.mjs';
import {runtimeCatalog} from './runtime-world.mjs';
import {createProject} from './unified-project.mjs';
const game={schema:'q3lab',version:1,settings:{speed:400,auto:true,step:18}};
const scene={version:1,items:[{type:'box',x:64,z:64,w:2,h:2,d:2}]};
const p=runtimeProject(createProject('test',{game,scene}));assert.equal(p.movement.speed,10.16);assert.equal(p.autoHop,true);assert.equal(runtimeCatalog(p.world).objects.length,1);assert.equal(p.world.items[0].terrain.relief,0);assert.throws(()=>runtimeProject({version:1,items:[{type:'terrain',terrain:{}}]}));assert.throws(()=>runtimeProject({...game,settings:{speed:-1}}));assert.equal(runtimeProject(p.world).mode,'streamed world');assert.equal(runtimeProject(createProject('test',{game,scene,world:p.world})).ignoredScene,true);console.log('8 assertions passed');
