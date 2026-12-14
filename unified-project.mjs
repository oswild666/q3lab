// Portable container; native documents remain authoritative and lossless.
export const PROJECT_SCHEMA='q3lab-project';
export function documentKind(d){
 if(d?.schema==='q3lab'&&d.version===1&&d.settings&&typeof d.settings==='object'&&!Array.isArray(d.settings))return 'game';
 if(d?.version===2&&d.kind==='q3lab-world'&&Array.isArray(d.items)&&Array.isArray(d.archived))return 'world';
 if(d?.version===1&&Array.isArray(d.items))return 'scene';
 throw Error('Unsupported native document');
}
export function readProject(p){
 if(p?.schema!==PROJECT_SCHEMA||p.version!==1||typeof p.name!=='string'||!p.name.trim()||p.name.length>100||!p.documents||typeof p.documents!=='object'||Array.isArray(p.documents))throw Error('Invalid project envelope');
 const keys=Object.keys(p.documents);if(!keys.length||keys.some(k=>!['game','world','scene'].includes(k)))throw Error('Invalid project sections');
 for(const k of keys)if(documentKind(p.documents[k])!==k)throw Error('Section type mismatch: '+k);
 return structuredClone(p);
}
export function createProject(name,documents){return readProject({schema:PROJECT_SCHEMA,version:1,name,documents});}
export function nativeDocument(raw,allowed){const d=raw?.schema===PROJECT_SCHEMA?readProject(raw).documents: {[documentKind(raw)]:raw};for(const k of allowed)if(d[k])return d[k];throw Error('Project has no '+allowed.join(' / ')+' section');}
