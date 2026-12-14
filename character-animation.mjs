export function motionState(speed,grounded,previous='idle'){
 if(!grounded)return 'jump';
 if(speed<.08)return 'idle';
 return speed>(previous==='run'?1.6:1.8)?'run':'walk';
}
export function clipFor(clips,state){const names={idle:/idle|stand/i,walk:/walk/i,run:/run|sprint/i,jump:/jump|air/i};return clips.find(c=>names[state]?.test(c.name))||clips.find(c=>names.idle.test(c.name))||clips[0]||null;}
