import {engineeringJob} from './engineering-jobs.mjs';
self.onmessage=({data})=>{try{self.postMessage({result:engineeringJob(data)});}catch(e){self.postMessage({error:e.message});}};
