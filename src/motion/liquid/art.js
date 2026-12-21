export function liquidArt(i,t,ink,light,shade){
  const {sin,cos,PI,exp,sqrt,abs,pow,max,min}=Math, tau=PI*2;
  const clamp=x=>max(0,min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x)), ramp=(a,b)=>smooth((t-a)/(b-a));
  const n=x=>Math.round(x*100)/100, pt=(x,y)=>n(x)+' '+n(y);
  const path=(d,c=ink,o=1)=>'<path fill="'+c+'" opacity="'+n(o)+'" d="'+d+'"/>';
  const line=(d,c,w,o=1)=>'<path fill="none" stroke="'+c+'" opacity="'+n(o)+'" stroke-width="'+n(w)+'" stroke-linecap="round" d="'+d+'"/>';
  const dot=(x,y,a,b=a,c=ink,o=1)=>'<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(a)+'" ry="'+n(b)+'" fill="'+c+'" opacity="'+n(o)+'"/>';
  const shine=(x,y,r)=>line('M'+pt(x-r*.71,y-r*.29)+'q'+pt(.1*r,-r*.29)+' '+pt(.4*r,-.42*r),light,r*.105,.87);
  const drop=(x,y,r,sy=1)=>'<g transform="translate('+pt(x,y)+') scale('+pt(1/sy,sy)+')">'+dot(0,0,r)+shine(0,0,r)+'</g>';
  const curve=(lo,hi,f,step=2)=>{let d='';for(let x=lo;x<=hi;x+=step)d+=(x===lo?'M':'L')+pt(x,f(x));return d};
  let g='';
  if(i===0){
    const q=ramp(.045,.46)-ramp(.62,.955), d=83*(1-q), R=34;
    const k=39*smooth(d/29), y=x=>sqrt(max(0,R*R-(abs(x)-d)**2+max(0,k*k-4*abs(x)*d)**2/(4*k*k||1)));
    const edge=d+R, count=96, start=y(0)>0?0:d-R>=k*k/(4*d)?d-R:sqrt(max(0,(d*d-R*R-k*k/4)/(4*d*d/(k*k)-1)));
    let area=0,points=[];
    for(let j=0;j<=count;j++){const a=j*PI/count, x=start+(edge-start)*(1-cos(a))/2;points.push([x,y(x)]);if(j)area+=(x-points[j-1][0])*(y(x)+points[j-1][1]);}
    const s=sqrt(PI*R*R/area), z=max(0,t-.39), w=1-.14*sin(49*z)*exp(-13*z);
    if(start===0)points=points.slice(1).reverse().map(([x,v])=>[-x,v]).concat(points);
    let shape='M'+points.map(([x,v])=>pt(x,-v)).join('L')+'L'+points.slice().reverse().map(([x,v])=>pt(x,v)).join('L')+'Z';
    g='<g transform="translate(160 96) rotate('+n(-8+8*q)+') scale('+pt(s*w,s/w)+')">'+path(shape)+(start>0?'<g transform="scale(-1 1)">'+path(shape)+'</g>':'')+
    shine(-d,0,R)+'<g opacity="'+n(1-smooth((q-.59)/.32))+'">'+shine(d,0,R)+'</g></g>';
  }else if(i===1){
    const a=ramp(.03,.52), f=clamp((t-.52)/.30), r=t>.8?10*ramp(.8,1):10+14*a, y=t>.8?19+11*ramp(.8,1):30+73*a+140*f*f+18*f;
    const w=t>.8?11*ramp(.8,1):11*(1-ramp(.21,.52)), neck=t>.8?18+3*ramp(.8,1):21+28*a, u=ramp(.52,.69)-ramp(.8,1);
    g=path('M0 0H320V16C245 16 214 8 184 19 Q'+pt(160,25+8*(1-u))+' 136 19C106 8 75 16 0 16Z');

    if(t<.52||t>.80){
      g+=path('M124 15 C150 15 '+pt(160-w,neck-12)+' '+pt(160-w,neck)+' C'+pt(160-w,neck+19*(t>.8?0:a))+' '+pt(160-r,y-.91*r)+' '+pt(160-r,y)+' a'+pt(r,r)+' 0 0 0 '+pt(2*r,0)+' C'+pt(160+r,y-.91*r)+' '+pt(160+w,neck+19*(t>.8?0:a))+' '+pt(160+w,neck)+' C'+pt(160+w,neck-12)+' 170 15 196 15Z')+shine(160,y,r);
    }else{
      const v=49-27*u;
      g+=path('M124 15Q153 14 158 '+n(v-6)+'Q160 '+n(v+6)+' 162 '+n(v-6)+'Q167 14 196 15Z');
      const h=1+.16*exp(-7*f)*sin(18*f);
      g+=path('M136 '+n(y)+'Q137 '+n(y-r*h)+' 160 '+n(y-r*h-28*(1-ramp(.52,.59)))+'Q183 '+n(y-r*h)+' 184 '+n(y)+'a24 24 0 0 1 -48 0Z')+shine(160,y,r);
      g+=dot(160,54+168*f*f,3.6*smooth(f*12),4.5*smooth(f*12));

    }
  }else if(i===2){
    const p=t-.25, h=ramp(.25,.39)*(1-ramp(.39,.63)), jet=ramp(.43,.60)*(1-ramp(.60,.815));
    const b=38+38*ramp(.25,.62), bell=x=>exp(-x*x), base=143;
    const wave=x=>{let v=x-160;return base+h*(19*bell(v/22)-70*bell((abs(v)-b)/11)-21*bell((abs(v)-b*.79)/21))-jet*53*bell(v/15)-7*bell((abs(v)-max(0,p)*216)/10)*ramp(.31,.52)*(1-ramp(.58,.98))};
    if(p<.055)g+=drop(160,-20+153*(t/.25)**2,16,1+.14*ramp(.04,.23));
    if(h>0)g+=path('M'+pt(160-b,base)+'v'+n(-65*h)+'q'+pt(b,45*h)+' '+pt(2*b,0)+'V178H'+n(160-b)+'Z',shade);
    g+=path(curve(0,320,wave)+'V192H0Z');
    for(let side of [-1,1]){
      [[.305,.355,67,48,5],[.34,.28,43,36,3.2],[.365,.39,84,67,3.8],[.385,.265,53,23,2.6]].forEach(([s,l,H,X,r],j)=>{
        const a=(t-s-.008*j*side)/l;
        if(a>0&&a<1)g+=dot(160+side*(39+a*X*1.36),base-28*(1-a)-4*H*a*(1-a),r,r*(1+.45*abs(2*a-1)));
      });
    }
    if(jet>0)g+=dot(160,base-74*jet,5*jet,6*jet);
    g+=line(curve(0,320,x=>wave(x)+8),light,2.2,.58);
  }else if(i===3){
    for(let j=0;j<3;j++){
      const a=(t-j*.105)/.78;
      if(a<=0||a>=1)continue;
      const r=2+148*pow(a,.8), o=smooth(a/.095)*(1-smooth((a-.24)/.76)), w=(1-a)*8+1;
      g+='<g transform="translate(160 96) scale(1 .56)" opacity="'+n(o)+'">'+
      line('M'+pt(-r,0)+'a'+pt(r,r)+' 0 1 0 '+pt(r*2,0)+'a'+pt(r,r)+' 0 1 0 '+pt(-r*2,0),ink,w)+
      line('M'+pt(-r*.83,-r*.56)+'A'+pt(r,r)+' 0 0 1 '+pt(-r*.12,-r*.993),light,w*.43)+'</g>';
    }
    const r=10*sin(PI*clamp(t/.31));if(r>.01)g+=drop(160,96-31*sin(PI*t/.31),r);
  }else if(i===4){
    const z=max(0,t-.18), k=ramp(0,.18)*(1-ramp(.8,1)), amp=45*k*cos(22*z)*exp(-3.85*z);
    const surf=(x,back)=>{const u=(x-160)/96;return 100+amp*(sin(u*1.55)+.22*sin(4.4*u-14*z+back))*(back ? .73 : 1)-back*8};
    const hull='M61 33V145Q61 169 85 169H235Q259 169 259 145V33';
    const tank='V145Q259 169 235 169H85Q61 169 61 145Z';
    g=path(curve(61,259,x=>surf(x,1))+tank,shade,.64)+path(curve(61,259,x=>surf(x,0))+tank)+
    line(curve(67,253,x=>surf(x,0)+6),light,2.5,.72)+line(hull,ink,4);
  }else{
    const m=ramp(.07,.435)-ramp(.67,.975), z=max(0,t-.426), a=m+.085*sin(45*z)*exp(-13*z);
    const angle=tau*.25*m, radius=b=>1+a*(.42*cos(4*b)+.065*cos(8*b))+.075*sin(t*tau)*sin(3*b)*(1-m);
    const k=48/sqrt(1+.09*a*a);
    let d='';
    for(let j=0;j<192;j++){
      const b=j*tau/192, r=radius(b)*k, rot=b+angle+.21*(1-r/k)*sin(PI*m);
      d+=(j?'L':'M')+pt(160+cos(rot)*r,96+sin(rot)*r);
    }
    g=path(d+'Z');
    for(let j=0;j<4;j++){
      const b=angle+j*PI/2, q=sin(PI*m), r=49+q*30;
      g+=dot(160+cos(b)*r,96+sin(b)*r,q*5);
    }
  }
  return g;
}
