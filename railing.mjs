import {carvedPanel} from './carving.mjs';
export const railStyles=['classic','industrial','scroll','artNouveau','baroque','twisted','avantGarde','organic','geometric','carvedWood','glass','stone','customCarved'];
// Panels follow a sloped or horizontal handrail, with vertical ornament axes.
export function railPanel(a,b,style='classic',seed=42){
 if(!railStyles.includes(style))throw Error('Invalid rail style');
 const L=Math.hypot(b[0]-a[0],b[2]-a[2]);if(L<.025)return [];
 const out=[],point=(u,v,z=0)=>[a[0]+(b[0]-a[0])*u-(b[2]-a[2])/L*z,a[1]+(b[1]-a[1])*u+v,a[2]+(b[2]-a[2])*u+(b[0]-a[0])/L*z];
 const color=style==='carvedWood'?'#896442':style==='stone'?'#b9b4a5':style==='glass'?'#a6c9c8':'#454947';
 const line=(p,q,width=.018)=>{if(Math.hypot(...p.map((v,i)=>v-q[i]))>1e-6)out.push({a:p,b:q,width,role:'ornament',color});};
 const path=(fn,n=16,w=.018)=>{let prev=fn(0);for(let i=1;i<=n;i++){const next=fn(i/n);line(prev,next,w);prev=next;}};
 const N=Math.max(1,Math.ceil(L/.42));
 line(point(0,-.8),point(1,-.8),.025);
 for(let j=0;j<N;j++){const u=(j+.5)/N,du=.43/N, P=(x,y,z=0)=>point(u+x*du,y,z);const stem=()=>line(P(0,-.8),P(0,-.04),.024);
 if(style==='classic'){stem();continue;}
 if(style==='industrial'){stem();for(const y of [-.3,-.55])line(point(j/N,y),point((j+1)/N,y),.025);continue;}
 if(['scroll','baroque'].includes(style)){stem();for(const y of [-.22,-.62])for(const sign of [-1,1])path(t=>{const r=t*.98,ang=t*Math.PI*2.15;return P(sign*(.5+r*.48*Math.cos(ang)),y+r*.15*Math.sin(ang));},18,style==='baroque'?.024:.014);continue;}
 if(style==='artNouveau'){for(const sign of [-1,1])path(t=>P(sign*.85*Math.sin(t*2*Math.PI),-.8+.76*t),20);continue;}
 if(style==='twisted'){for(const sign of [-1,1])path(t=>P(sign*.35*Math.cos(t*8*Math.PI),-.8+.76*t,sign*.022*Math.sin(t*8*Math.PI)),32,.019);continue;}
 if(style==='avantGarde'){const v=Math.sin(seed+j*91.7)*.5;const pts=[P(-.7,-.8),P(.8,-.52+v*.12),P(-.6,-.3),P(.7,-.04)];for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i],.028);path(t=>P(.65*Math.cos(t*2*Math.PI),-.42+.13*Math.sin(t*2*Math.PI)),20);continue;}
 if(style==='organic'){path(t=>P(.55*Math.sin(t*5),-.8+.76*t),16,.027);for(const sign of [-1,1])path(t=>P(sign*.9*t,-.55+.48*t),10);continue;}
 if(style==='geometric'){const pts=[P(0,-.8),P(1,-.42),P(0,-.04),P(-1,-.42),P(0,-.8)];for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i]);continue;}
 if(style==='glass'){for(let i=0;i<8;i++)line(P(-.85+i*.24,-.78),P(-.85+i*.24,-.06),L/N*.12);continue;}
 for(let i=0;i<12;i++){const t=i/12,w=.035+.045*Math.pow(Math.sin(t*Math.PI*2),2);line(P(0,-.8+t*.76),P(0,-.8+(i+1)/12*.76),w);}
 }return out;
}
export function decorateRails(parts,style,seed,settings={}){if(style==='classic'||!style)return parts;return [...parts,...parts.filter(b=>b.role==='rail'&&b.a&&Math.hypot(b.a[0]-b.b[0],b.a[2]-b.b[2])>.025).flatMap(b=>style==='customCarved'?carvedPanel(b.a,b.b,settings):railPanel(b.a,b.b,style,seed))];}
