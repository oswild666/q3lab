export function gait(phase,speed,l,clearance,strideScale){
 const duty=speed>2.2?.43:.62, frequency=1.3+speed*.45;
 const stride=Math.min(l*1.35,speed/frequency*duty)*strideScale;
 const p=((phase%1)+1)%1, stance=p<duty, t=stance?p/duty:(p-duty)/(1-duty);
 const smooth=t*t*(3-2*t);
 const z=stance?stride*(.5-t):stride*(smooth-.5);
 const lift=stance?0:clearance*Math.sin(Math.PI*t)**1.5;
 const y=Math.max(l*.65,2*l-.055-lift-(stance?.035*Math.sin(Math.PI*t):0));
 const r=Math.min(2*l-.001,Math.hypot(y,z));
 const knee=2*Math.acos(r/(2*l));
 const hip=-Math.atan2(z,y)+knee/2;
 return {hip,knee:-knee,ankle:-hip+knee,stance,label:stance?(t<.3?'LOAD':t>.75?'PUSH':'SUPPORT'):'SWING',frequency};
}

// Stylized asymmetric low-clearance gait, independent of the normal gait.
export function fettyGait(phase,side,speed,[a,b],scale,slump,irregular){
 const p=((phase+(side>0?.5:0))%1+1)%1;
 const duty=.72+side*.045*irregular, stance=p<duty;
 const t=stance?p/duty:(p-duty)/(1-duty);
 const smooth=t*t*(3-2*t);
 const stride=Math.min((a+b)*.48,speed*.65)*scale*(1+side*.16*irregular);
 const z=stride*(stance?.5-t:smooth-.5);
 const lift=stance?0:.045*Math.sin(Math.PI*t)**1.5;
 const y=Math.max(Math.abs(a-b)+.02,a+b-.065-.075*slump-lift-(stance?.025*Math.sin(Math.PI*t):0));
 const r=Math.max(Math.abs(a-b)+.001,Math.min(a+b-.001,Math.hypot(y,z)));
 const knee=Math.PI-Math.acos(Math.max(-1,Math.min(1,(a*a+b*b-r*r)/(2*a*b))));
 const hip=-Math.atan2(z,y)+Math.acos(Math.max(-1,Math.min(1,(a*a+r*r-b*b)/(2*a*r))));
 return {hip,knee:-knee,ankle:knee-hip,stance,label:stance?(t<.3?'LOAD':t>.75?'PUSH':'SUPPORT'):'SWING'};
}
