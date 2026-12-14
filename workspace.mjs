export function fitPanels(width,left,right){
 const available=Math.max(0,width-12), min=Math.min(150,available/4), center=Math.min(280,available/2), budget=available-center;
 left=Math.max(min,Number.isFinite(left)?left:220);right=Math.max(min,Number.isFinite(right)?right:260);
 if(left+right>budget){const extra=left+right-2*min;const factor=extra?Math.max(0,budget-2*min)/extra:0;left=min+(left-min)*factor;right=min+(right-min)*factor;}
 return [left,right];
}
if(typeof document!=="undefined"){
const main=document.querySelector('main');
let preferred=[220,260];try{const p=JSON.parse(localStorage.getItem('q3lab.workspace'));if(Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))preferred=p;}catch{}
let actual=preferred;
function layout(){actual=fitPanels(main.clientWidth,...preferred);main.style.setProperty('--left',actual[0]+'px');main.style.setProperty('--right',actual[1]+'px');document.querySelectorAll('.splitter').forEach((el,i)=>el.setAttribute('aria-valuenow',Math.round(actual[i])));}
function save(){try{localStorage.setItem('q3lab.workspace',JSON.stringify(preferred));}catch{}}
function change(i,value){const next=actual.slice();const available=main.clientWidth-12;const min=Math.min(150,Math.max(0,available)/4);const center=Math.min(280,Math.max(0,available)/2);next[i]=Math.max(min,Math.min(value,available-center-next[1-i]));preferred=next;layout();save();}
for(const [i,el] of [...document.querySelectorAll('.splitter')].entries()){
 let start=null;el.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();start=[e.clientX,actual[i]];el.setPointerCapture(e.pointerId);el.classList.add('dragging');});
 el.addEventListener('pointermove',e=>{if(start)change(i,start[1]+(e.clientX-start[0])*(i===0?1:-1));});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,()=>{start=null;el.classList.remove('dragging');});
 el.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();change(i,actual[i]+(e.key==='ArrowRight'?1:-1)*(i===0?1:-1)*(e.shiftKey?40:10));});
 el.addEventListener('dblclick',()=>{preferred=[220,260];layout();save();});
}
new ResizeObserver(layout).observe(main);layout();

}
