// Deterministic fictional geology, not a geotechnical model.
export function geologyAt(seed,x,z,height=0,slope=0){
 const f=Math.sin(x*.018+seed*.13)*Math.cos(z*.023-seed*.07), g=Math.sin(x*.061+z*.043+seed);
 const topsoil=Math.max(.08,.65+.35*f-.32*slope), subsoil=1.4+.8*g, weathered=2.8+1.6*f;
 const rock=f>.25?'limestone':f<-.25?'granite':'sandstone';
 const soil=g>.35?'clay':g<-.35?'sand':'loam';
 return {topsoil,subsoil,weathered,bedrockDepth:topsoil+subsoil+weathered,rock,soil,groundwater:height-(2.5+2*f),foundation:slope>1?'stepped':soil==='clay'?'raft':'spread'};
}
export function geologicalColor(seed,x,z,y,slope){const g=geologyAt(seed,x,z,y,slope), soils={clay:[.48,.27,.16],sand:[.65,.49,.28],loam:[.35,.24,.14]},rocks={limestone:[.65,.62,.53],granite:[.43,.44,.46],sandstone:[.58,.42,.29]};const t=Math.max(0,Math.min(1,(slope-.25)/.8)),r=Math.max(0,Math.min(1,(slope-.9)/.8));return [.24,.39,.17].map((v,i)=>(v*(1-t)+soils[g.soil][i]*t)*(1-r)+rocks[g.rock][i]*r);}
