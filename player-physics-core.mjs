export function pushMagnitude(normalSpeed,mass){return Math.min(12,Math.max(0,-normalSpeed)*Math.min(4,Math.max(.01,mass))*.18);}
