import {geologicalColor} from './geology.mjs';
// Only use known resident samples; no invented heights at archived boundaries.
export function seamSampler(tiles){const map=new Map(tiles.filter(t=>t.p.worldVersion).map(t=>[`${t.p.tx}:${t.p.tz}`,t]));return (a,i,j)=>{const n=a.p.resolution,tx=a.p.tx+Math.floor(i/n),tz=a.p.tz+Math.floor(j/n);for(const x of [tx,tx-1])for(const z of [tz,tz-1]){const b=map.get(`${x}:${z}`),u=i+(a.p.tx-x)*n,v=j+(a.p.tz-z)*n;if(b&&u>=0&&u<=n&&v>=0&&v<=n)return b.heights[v*(n+1)+u];}return undefined;};}
export function seamColor(a,i,j,slope){return geologicalColor(a.p.seed,a.p.tx*a.p.size+i*a.p.size/a.p.resolution,a.p.tz*a.p.size+j*a.p.size/a.p.resolution,a.heights[j*(a.p.resolution+1)+i],slope);}
