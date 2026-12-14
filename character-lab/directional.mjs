import {generateLocomotion} from './locomotion.mjs';
import {cleanTracks} from './keyframes.mjs';
export function blendSpace(x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))throw Error('Invalid velocity');
 const speed=Math.hypot(x,z);if(speed>2.5+1e-8)throw Error('Maximum speed 2.5 m/s');
 const run=Math.max(0,(speed-1.4)/1.1),move=Math.min(1,speed/1.4),walk=move-run;
 const sum=Math.abs(x)+Math.abs(z),weights={Idle:1-move,Walk:0,Run:0,Backward:0,Left:0,Right:0};
 if(sum){weights.Walk=walk*Math.max(0,z)/sum;weights.Run=run*Math.max(0,z)/sum;weights.Backward=move*Math.max(0,-z)/sum;weights.Left=move*Math.max(0,-x)/sum;weights.Right=move*Math.max(0,x)/sum;}
 return {speed,weights,cadence:2+1.8*run,duty:.65-.25*run,lift:(.12+.07*run)*move};
}
export function directionalClip({x=0,z=1.4,cycles=2,reach=.8,fps=30}={}){
 const b=blendSpace(x,z),back=z<0,sign=back?-1:1,yaw=b.speed?Math.atan2(sign*x,sign*z)*180/Math.PI:0;
 const c=generateLocomotion({speed:b.speed,cadence:b.cadence,duty:b.duty,lift:b.lift,cycles,reach,fps,backward:back});
 for(const [j,value] of [[11,t=>x*t],[13,t=>z*t],[14,()=>yaw]])c.tracks[j]=[{time:0,value:value(0),mode:'linear'},{time:c.duration,value:value(c.duration),mode:'linear'}];
 if(b.speed<1e-8){for(const j of [2,5])c.tracks[j]=[{time:0,value:0,mode:'linear'}];}
 c.name='Directional locomotion';return cleanTracks(c);
}
