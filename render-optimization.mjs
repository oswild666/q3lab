import {coveredFaces} from './surface-visibility.mjs';
export function renderCoverage(items, resident){return coveredFaces(items.map((p,i)=>resident[i]&&!p.editorHidden?p:{...p,convex:null}));}
