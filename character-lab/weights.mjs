export function cleanWeights(x){const out={};for(const [k,v] of Object.entries(x||{}))if(/^[0-4]:\d{1,3}$/.test(k)&&Number.isFinite(v))out[k]=Math.max(0,Math.min(1,v));return out;}
export function jointWeight(r,appearance){return r.next?(appearance.weights?.[r.key]??.5):0;}
