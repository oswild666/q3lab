import assert from 'node:assert/strict';
import {HeightfieldLRU,heightfieldKey} from './world-cache.mjs';
import {terrain,terrainFromHeights} from './terrain.mjs';
import {worldTile} from './terrain-world.mjs';
const c=new HeightfieldLRU({maxBytes:32,maxEntries:2});c.set('a',[1,2]);c.set('b',[3,4]);const a=c.get('a');a[0]=99;c.set('c',[5,6]);assert.equal(c.get('b'),undefined);assert.equal(c.get('a')[0],1);assert.equal(c.bytes,32);c.set('a',[7]);assert.equal(c.bytes,24);c.set('big',Array(9).fill(0));assert.equal(c.entries.size,2);
const p=worldTile(-1,2),t=terrain(p),cache=new HeightfieldLRU();cache.set(heightfieldKey(t.p),t.heights);const restored=terrainFromHeights(t.p,cache.get(heightfieldKey(t.p)));assert.deepEqual(restored.vertices,t.vertices);assert.notEqual(heightfieldKey(t.p),heightfieldKey({...t.p,seed:9}));console.log('PASS LRU eviction, byte accounting, isolation, deterministic reconstruction');
