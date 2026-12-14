import {evaluateRoot} from './keyframes.mjs';
export function pathSamples(c,n=80){return Array.from({length:n+1},(_,i)=>({t:c.duration*i/n,root:evaluateRoot(c,c.duration*i/n)}));}
export function pathStats(a){let distance=0,peak=0;for(let i=1;i<a.length;i++){const d=Math.hypot(...a[i].root.slice(0,3).map((v,j)=>v-a[i-1].root[j]));distance+=d;peak=Math.max(peak,d/(a[i].t-a[i-1].t));}return {distance,peak,average:distance/(a.at(-1).t-a[0].t)};}
export function ghostTimes(t,d,step,count){return Array.from({length:2*count},(_,i)=>t+(i<count?i-count:i-count+1)*step).filter(v=>v>=0&&v<=d);}
