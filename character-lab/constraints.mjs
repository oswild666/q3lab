export const baseline={enabled:false,min:-143.24,max:143.24,cone:120,stiffness:35,damping:4};
export function clean(x={}){x=x||{};const n=(k,a,b)=>typeof x[k]==='number'&&Number.isFinite(x[k])?Math.max(a,Math.min(b,x[k])):baseline[k];const min=n('min',-180,180),max=n('max',-180,180);return {enabled:x.enabled===true,min:Math.min(min,max),max:Math.max(min,max),cone:n('cone',0,180),stiffness:n('stiffness',0,150),damping:n('damping',0,25)};}
export function cleanAll(x){return Object.fromEntries(Object.entries(x||{}).filter(([k])=>/^\d+$/.test(k)&&+k<12).map(([k,v])=>[k,clean(v)]));}
export function coneTorque(angle,velocity,c){return Math.max(0,Math.min(80,(angle-c.cone*Math.PI/180)*c.stiffness+velocity*c.damping));}
