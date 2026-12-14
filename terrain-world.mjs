// Versioned global lattice, independent of tile generation order.
export const WORLD_TILE=128, WORLD_RESOLUTION=64;
export function tileAddress(x,z){if(!Number.isFinite(x)||!Number.isFinite(z))throw Error('Invalid world position');return {tx:Math.floor(x/WORLD_TILE),tz:Math.floor(z/WORLD_TILE)};}
export function worldTile(tx,tz,settings={}){if(![tx,tz].every(v=>Number.isInteger(v)&&Math.abs(v)<=4096))throw Error('Invalid tile address');return {...settings,size:WORLD_TILE,resolution:WORLD_RESOLUTION,worldVersion:1,tx,tz,edits:[]};}
export function worldHeight(p,x,z){const phase=p.seed*.123, smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},c=p.meander*(Math.sin(z*.065+phase)+.25*Math.sin(z*.19+phase)),d=Math.abs(x-c)/p.width,cut=p.profile==='hills'?0:p.profile==='valley'?Math.exp(-d*d*.45):p.profile==='gully'?1-smooth(d):1-smooth((d-.18)/.82);return p.relief*(.45*Math.sin(x*.07+phase)*Math.cos(z*.06)+.18*Math.sin(x*.21+z*.13+phase)+.06*Math.sin(x*.65-z*.43))-p.depth*cut;}
export function tileCenter(p){return {x:(p.tx+.5)*WORLD_TILE,z:(p.tz+.5)*WORLD_TILE};}
