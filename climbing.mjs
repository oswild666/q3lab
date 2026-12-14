// Local ladder coordinates: rungs at z=0, approach from +Z.
export function ladderZone(p){return {width:p.width,height:p.height,depth:.85};}
export function climbIntent(zone,feet,forward,back,jump){if(!zone||Math.abs(feet[0])>zone.width/2+.25||feet[2]<.12||feet[2]>zone.depth||feet[1]<-.2||feet[1]>zone.height+.15||jump)return null;return (Number(forward)-Number(back))*2.2;}
