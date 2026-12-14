import {readProject,PROJECT_SCHEMA,documentKind} from './unified-project.mjs';
import {movementSettings} from './runtime-movement.mjs';
import {worldTile,tileCenter} from './terrain-world.mjs';
export function runtimeProject(raw){
 const docs=raw?.schema===PROJECT_SCHEMA?readProject(raw).documents:{[documentKind(raw)]:raw};
 const settings=docs.game?.settings||{},movement={...movementSettings};
 for(const [src,dst,scale,max] of [['speed','speed',.0254,2000],['accel','accel',1,100],['air','airAccel',1,100],['friction','friction',1,100],['gravity','gravity',.0254,5000],['jump','jump',.0254,2000]]){if(settings[src]!==undefined){const v=settings[src];if(!Number.isFinite(v)||v<0||v>max)throw Error('Invalid movement setting: '+src);movement[dst]=v*scale;}}
 let world=docs.world,mode='streamed world';
 if(!world){const items=docs.scene?.items||[];if(items.some(p=>p.terrain))throw Error('Local terrain needs Complete World export; flat conversion would lose terrain');const terrain=worldTile(0,0,{relief:0,depth:0,profile:'hills'});world={version:2,kind:'q3lab-world',items:[{type:'terrain',...tileCenter(terrain),y:0,terrain},...items],archived:[]};mode='flat test world';}
 return {world,movement,autoHop:settings.auto===true,step:Number.isFinite(settings.step)?Math.max(0,Math.min(64,settings.step))*.0254:.4572,mode,hasGame:!!docs.game,ignoredScene:!!(docs.world&&docs.scene)};
}
