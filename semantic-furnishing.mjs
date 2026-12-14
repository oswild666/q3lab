import {furnish} from './furnishing-core.mjs';
const overlap=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2-1e-7&&Math.abs(a.z-b.z)<(a.d+b.d)/2-1e-7;
export function navigation(items,width,length,doorX,radius=.25){
 const nx=Math.ceil(width/.15),nz=Math.ceil(length/.15),dx=width/nx,dz=length/nz,seen=new Uint8Array(nx*nz),free=new Uint8Array(nx*nz),pos=i=>[-width/2+(i%nx+.5)*dx,-length/2+(Math.floor(i/nx)+.5)*dz];
 for(let i=0;i<free.length;i++){const [x,z]=pos(i);free[i]=Math.abs(x)<=width/2-radius&&Math.abs(z)<=length/2-radius&&!items.some(({box:b})=>Math.abs(x-b.x)<b.w/2+radius&&Math.abs(z-b.z)<b.d/2+radius);}
 const queue=[];for(let i=0;i<free.length;i++){const [x,z]=pos(i);if(free[i]&&Math.abs(x-doorX)<.3&&z>length/2-radius-.3){seen[i]=1;queue.push(i);}}
 for(let k=0;k<queue.length;k++){const i=queue[k],x=i%nx,z=Math.floor(i/nx);for(const j of [x?i-1:-1,x<nx-1?i+1:-1,z?i-nx:-1,z<nz-1?i+nx:-1])if(j>=0&&free[j]&&!seen[j]){seen[j]=1;queue.push(j);}}
 const reachable=items.map(({access:a})=>queue.some(i=>{const [x,z]=pos(i);return Math.abs(x-a.x)<=a.w/2&&Math.abs(z-a.z)<=a.d/2;}));return {reachable,cells:queue.length,freeCells:free.reduce((a,b)=>a+b,0)};
}
export function semanticFurnish(settings){const layout=furnish(settings),{width=6,length=8,doorX=0,clearance=.8}=settings,items=layout.items;const radius=clearance/2-.05;const links=[];
 const move=(item,parent,localX,localZ,angle)=>{const a=parent.rotation,x=parent.x+localX*Math.cos(a)+localZ*Math.sin(a),z=parent.z-localX*Math.sin(a)+localZ*Math.cos(a),r=a+angle,{width:w,depth:d,type}=item.recipe,odd=Math.abs(Math.sin(r))>.5,front=Math.max(clearance,['nightstand','dresser','desk'].includes(type)?d*.65+.1:0),box={x,z,w:(odd?d:w)+.12,d:(odd?w:d)+.12},access={x:x+Math.sin(r)*(d+front)/2,z:z+Math.cos(r)*(d+front)/2,w:odd?front:w,d:odd?w:front};const candidate={...item,x,z,rotation:r,box,access};if([box,access].some(b=>Math.abs(b.x)+b.w/2>width/2||Math.abs(b.z)+b.d/2>length/2)||layout.reserved.some(b=>overlap(box,b))||items.some(i=>i!==item&&(overlap(box,i.box)||overlap(box,i.access)||overlap(access,i.box))))return false;const index=items.indexOf(item),trial=items.map((i,j)=>j===index?candidate:i);if(!navigation(trial,width,length,doorX,radius).reachable.every(Boolean))return false;items[index]=candidate;links.push({parent:items.indexOf(parent),child:index});return true;};
 const desk=items.find(i=>i.recipe.type==='desk'),chair=items.find(i=>i.recipe.type==='chair');if(desk&&chair)move(chair,desk,0,desk.recipe.depth/2+clearance+chair.recipe.depth/2+.15,Math.PI);
 const bed=items.find(i=>i.recipe.type==='bed');if(bed)items.filter(i=>i.recipe.type==='nightstand').forEach((i,j)=>{const x=(j%2?1:-1)*(bed.recipe.width/2+i.recipe.width/2+.15),z=-bed.recipe.depth/2+i.recipe.depth/2;move(i,bed,x,z,0)||move(i,bed,-x,z,0);});
 const sofa=items.find(i=>i.recipe.type==='sofa');if(sofa)items.filter(i=>i.recipe.type==='armchair').forEach((i,j)=>move(i,sofa,(j?1:-1)*.65,sofa.recipe.depth/2+clearance+i.recipe.depth/2+.15,Math.PI));
 return {...layout,links,navigation:navigation(items,width,length,doorX,radius)};
}
