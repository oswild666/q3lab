// Artistic studies of the 18 individual drawings, in reading order.
// These are not ethnic classifications or population averages.
const rows=[
['01 / swept hair, narrow chin',.85,1,.8,1.1,1.1,.9,.95,1,.01,.95,1,0,.2],
['02 / square jaw, short hair',1.25,1.1,1.2,.95,1,.95,1,.85,-.03,1,.55,0,0],
['03 / bald, short beard',1.05,1.05,1,.98,1.1,1.1,1.05,.9,-.04,1,0,.65,.8],
['04 / high hair, oval face',.85,1,.9,1.15,.85,.85,1.1,1.2,.02,.95,1,0,0],
['05 / curls, beard',.95,1.05,.9,1,1.15,1,1,.95,0,1,.8,.65,.75],
['06 / round face, goatee',1.2,1.15,1.1,1.05,1,1.2,1.05,.85,-.02,1,.2,.45,.65],
['07 / broad cheeks',1.05,1.2,.95,1.05,.9,1.1,1.05,1,0,1.1,.75,0,0],
['08 / angular jaw',1.25,1,.95,.95,1.1,.95,.95,.9,-.02,1,.55,0,0],
['09 / tall hair, narrow jaw',.85,.95,.85,1.1,1.3,.85,.95,1,-.01,.9,1,0,.35],
['10 / tall hair, moustache',.95,1,.9,1.1,1.2,1,1,.95,-.04,1,1,0,.85],
['11 / wide cheekbones',1.1,1.25,1,1.05,.85,1.2,1.1,.8,-.01,1.1,.85,0,0],
['12 / bald, full beard',1.15,1.1,1,1.05,1.2,1.05,1,.9,-.03,1,0,1,.9],
['13 / swept hair, long chin',.8,.95,1.15,1.05,1.15,.9,1,.95,.01,.95,.9,0,0],
['14 / short hair, narrow face',.85,.9,1,1,1,.85,1.05,1,.01,.9,.65,0,0],
['15 / high hair, thin moustache',.95,1,.95,1.15,1.25,.95,1,.95,-.02,1,1,0,.7],
['16 / wavy hair, strong chin',1.15,1.05,1.2,1.05,1.05,1,1,.95,-.03,1,.8,0,0],
['17 / cropped hair, beard',1.1,1.15,1,1,1.1,1.1,1.05,.9,-.03,1,.25,.8,.8],
['18 / bald, heavy beard',1.2,1.1,1.15,1.05,1.2,1.1,1,.85,-.05,1,0,1,1]
];
const keys=['jaw','cheek','chin','forehead','nose','noseWidth','eyeSpacing','eyeSize','brow','mouth','hair','beard','moustache'];
export const portraits=rows.map(([name,...v])=>({name,face:Object.fromEntries(keys.map((k,i)=>[k,v[i]]))}));
