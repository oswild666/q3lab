export const hardKinds=['bevel','panel','vent','ribs'];
export function detailSpec(p){const bevel=p.bevel??.08,count=p.count??5;if(!Number.isFinite(bevel)||bevel<.01||bevel>.24||!Number.isInteger(count)||count<2||count>20)throw Error('Invalid hard surface parameters');return {bevel,count};}
// Unit-space boxes; dimensions are applied by the parent mesh.
export function detailBoxes(kind,count){if(kind==='vent')return [[0,0,-.43,1,1,.14],...Array.from({length:count},(_,i)=>[0,-.5+(i+.5)/count,.05,.92,.45/count,.85])];if(kind==='ribs')return [[0,0,-.35,1,1,.3],...Array.from({length:count},(_,i)=>[-.5+(i+.5)/count,0,.1,.45/count,1,.8])];throw Error('Unknown detail');}
