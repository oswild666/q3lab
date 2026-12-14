import {terrain} from './terrain.mjs';
let previous=null;
self.onmessage=({data:{id,recipe}})=>{try{const a=terrain(recipe,previous);previous=a;const heights=Float64Array.from(a.heights);self.postMessage({id,heights},[heights.buffer]);}catch(e){self.postMessage({id,error:e.message});}};
