import * as T from 'three';
export function studioMesh(p){const q=p.studioBuilding,[a,b,c,d,e,f]=q.bounds,model=new T.ObjectLoader().parse(q.model),g=new T.Group();model.position.x-=(a+d)/2;model.position.y-=b;model.position.z-=(c+f)/2;g.add(model);g.scale.set(p.w/(d-a),p.h/(e-b),p.d/(f-c));g.traverse(o=>{if(o.isMesh)o.userData.collision=p.collision!==false;});return g;}
