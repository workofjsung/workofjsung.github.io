// Artwork presets. The two control values are illustrative, not measured SI units.
// Each optical palette is [background light, background dark, rim, body, transmission].
export const fluids = [
  {viscosity:14,tension:72, note:'가볍게 흐르다가 맞닿은 부분이 둥글게 이어집니다.',
    colors:[[237,253,255],[138,205,241],[5,65,154],[20,108,208],[129,243,255]]},
  {viscosity:94,tension:46, note:'앞쪽은 두툼하고, 뒤쪽은 긴 실처럼 남아 느리게 따라옵니다.',
    colors:[[255,250,230],[250,212,153],[146,55,0],[233,119,0],[255,222,52]]},
  {viscosity:56,tension:81, note:'방향을 바꿀 때 눌렸던 면이 탄력 있게 부풀고 다시 흔들립니다.',
    colors:[[255,243,248],[249,188,211],[171,12,77],[235,38,108],[255,157,178]]},
  {viscosity:85,tension:27, note:'두 방울 사이가 길게 늘어나고 굵은 꼬리가 뒤늦게 당겨집니다.',
    colors:[[243,255,224],[171,224,189],[21,114,52],[64,185,58],[207,255,83]]},
  {viscosity:9,tension:12, note:'가는 흐름이 휘어지면서 경계가 퍼지고 겹친 곳은 짙어집니다.',
    colors:[[251,248,255],[210,210,250],[134,109,249],[53,29,137],[153,116,255]]},
  {viscosity:22,tension:98, note:'둥근 구슬로 빠르게 돌아오며 굴곡을 따라 반사광이 이동합니다.',
    colors:[[248,251,255],[171,192,213],[18,31,54],[66,86,112],[219,233,249]]},
  {viscosity:71,tension:34, note:'불투명한 색 덩어리가 밀려나면서 가장자리에 두꺼운 자국을 남깁니다.',
    colors:[[255,247,237],[255,212,184],[175,36,15],[244,62,28],[255,133,66]]},
  {viscosity:38,tension:29, note:'넓고 납작하게 퍼지며 매끄러운 막을 따라 가는 빛이 흐릅니다.',
    colors:[[255,254,237],[231,226,173],[150,114,18],[232,181,18],[255,250,142]]}
];

const {min,max,sin,cos,sqrt,exp,atan2,hypot}=Math;
const tau=Math.PI*2;
const limit=v=>max(0,min(1,v));
const sq=x=>x*x;
const mix=(a,b,k)=>a+(b-a)*k;
const smooth=x=>{const t=limit(x);return t*t*(3-2*t)};
const wave=x=>.5+.5*cos(x);
const rand=i=>wave(i*2.3999632297+.6);
export const cycle=36;

// Every drop has a stable path, independent of the number of other drops.
// Periodic forcing is sampled at earlier phases for drag and the trailing filament.
// This also makes seeking and adjusting a paused frame deterministic.
function position(i,t,settings){
  const {kind,viscosity,tension,gather}=settings;
  const v=viscosity/100,s=tension/100, f=i*2.39996323+.8, group=i%3;
  const a=tau*t/cycle, g=group*tau/3+.35;
  const phase=a+g+.32*sin(2*a+g)+.16*sin(a+f);
  const orbit=(i%2?1:-1)*a+f+.38*sin(2*a+f);
  const u=wave(2*a+f+.31*g), drift=1-.28*v;
  const gatherPulse=wave(a-3.34+.23*cos(f));
  const clump=gather/100;
  const expansion=(1-.89*clump*sq(gatherPulse))*(1-.16*clump);
  const offset=(.21+.79*drift)*(.17+.83*wave(2*a+g+.53))*(1-.88*clump*gatherPulse);
  let x=.33*cos(phase)*expansion+.17*offset*cos(orbit)+.032*sin(2*a+.65);
  let y=.315*sin(phase)*expansion+.19*offset*sin(orbit)+.044*cos(a*2);
  const freedom=(1-.64*clump*gatherPulse)*(1-.43*v);
  x+=freedom*(.087*cos(2*a+f)+.051*sin(3*a+2*f));
  y+=freedom*(.135*sin(2*a+f)+.047*cos(3*a+2*f));
  // Viscous drag attenuates fine eddies. Surface tension draws nearby lobes together.
  const pull=1-.15*s*(.35+u);
  x*=pull; y*=pull;
  if(kind===2){x+=.018*sin(8*a+f);y+=.03*cos(7*a+f)}
  if(kind===4){x+=.035*sin(3*a+f);y+=.053*cos(4*a+f)}
  if(kind===7){x+=.043*sin(a+g);y*=.88}
  return [x,y];
}

function emit(t,settings,stamp){
  const {kind,count,size,viscosity,tension}=settings;
  const v=viscosity/100,s=tension/100;
  const flow=t*tau/cycle;
  for(let i=0;i<count;i++){
    const f=2.4*i+.8,scale=size/100;
    const radius=(i%4===3 ? .021+.014*rand(i) : .045+.057*rand(i+2))*scale;
    const [x,y]=position(i,t,settings);
    const [px,py]=position(i,t-.42,settings);
    const dx=(x-px)*16/9,dy=y-py, angle=atan2(dy,dx);
    const speed=min(1,hypot(dx,dy)*14);
    const bounce=kind===2 ? (.22*sin(10*flow+f)+.09*cos(7*flow+f))*min(1,speed*4) : 0;
    const stretch=1+speed*(.04+(1-s)*(.24+.60*v))+bounce;
    const spread=kind===7?1.20:kind===4?1.07:1;
    // A soft boundary, avoiding the sharp reversal of a hard wall.
    const bound=(p,b)=>b*Math.tanh(p*1.23/b);
    const bx=max(.24,.48-radius*.56),by=max(.19,.48-radius);
    const X=xx=>.5+bound(xx,bx),Y=yy=>.5+bound(yy,by);
    const r=radius*spread*(1+.027*sin(4*flow+f));
    const tail=(kind===4?2.7:kind===3?2.2:kind===1?1.9:1)*v*(1-.64*s);
    const length=(kind===4?2.75+v:tail*1.24)*min(1,r/.055);
    const steps=Math.ceil(length*13);
    for(let j=steps;j>0;j--){
      const k=j/steps,[tx,ty]=position(i,t-length*k,settings);
      const trail=kind===4 ? .72 : kind===1 ? .33 : kind===3 ? .55 : .43;
      const width=trail*r*(1-.61*k)*min(1,tail*2+(kind===4?1:0));
      if(width>.002){
        const [ox,oy]=position(i,t-length*k-.08,settings);
        const deltaX=(X(tx)-X(ox))*16/9,deltaY=Y(ty)-Y(oy);
        const elongation=min(2.9,1.14+.47*hypot(deltaX,deltaY)/width);
        stamp(X(tx),Y(ty),width,elongation,atan2(deltaY,deltaX),.34*(1-k*k));
      }
    }
    stamp(X(x),Y(y),r,stretch,angle,1);
  }
}

// Precompute the lighting for every normal. Highlights move continuously across
// the shared surface instead of remaining attached to individual particles.
function optics(kind){
  const [,,rim,body,lit]=fluids[kind].colors;
  const lut=new Uint8ClampedArray(256*256*3);
  const metal=[[0,[37,53,76]],[.13,[193,217,241]],[.26,[255,255,255]],[.32,[133,155,184]],
    [.43,[38,54,76]],[.49,[10,21,38]],[.52,[238,249,255]],[.62,[166,195,221]],
    [.78,[70,86,107]],[.9,[16,31,55]],[1,[214,240,255]]];
  const spot=(a,b)=>1/(1+sq(a*a+b*b));
  for(let j=0;j<256;j++)for(let i=0;i<256;i++){
    const x=(i-127.5)/128,y=(j-127.5)/128,d=hypot(x,y);
    const h=x*.48+y*.88, side=x*.88-y*.48;
    const band=smooth((d-.76)/.24);
    const spec=spot((side+.04)/.39,(h+.67)/.083);
    const arc=spot((d-.77)/.077,(h-.91)/.56);
    const dot=spot((x+.59)/.067,(y+.36)/.074);
    const gloss=spot((d-.94)/.033,(h+.72)/.83);
    const shine=[1,.96,.83,.74,0,1,.33,.87][kind];
    const reflect=limit(spec*1.39+dot*1.27+gloss*.80+arc*(kind===6 ? .13 : .84))*shine;
    const u=limit(.5+.45*y+.077*sin(x*4+y*3)+.028*x);
    let k=1;
    while(metal[k][0]<u)k++;
    for(let c=0;c<3;c++){
      let color=mix(body[c],lit[c],smooth(.46+h*.52+.16*side));
      if(kind===5)color=mix(metal[k-1][1][c],metal[k][1][c],(u-metal[k-1][0])/(metal[k][0]-metal[k-1][0]));
      if(kind===7)color=mix(color,255,.42);
      color=mix(color,rim[c],band*(kind===6 ? .33 : .87));
      lut[(j*256+i)*3+c]=mix(color,255,reflect);
    }
  }
  return lut;
}

// Compact, additive fields provide continuous bridges between overlapping drops.
// Reuse the frame buffers and only splat within each ellipse's bounding box.
// Low-resolution diffusion of the silhouette at several scales approximates
// a rounded height field. Small and large drops share one continuous surface.
function relief(w,h,field,pitch,pad) {
  const stride=3, cols=Math.ceil(w/stride)+2, rows=Math.ceil(h/stride)+2;
  const layer=new Float32Array(cols*rows),sum=new Float32Array(layer.length);
  const dx=new Float32Array(layer.length),dy=new Float32Array(layer.length);
  function refresh(s) {
    layer.fill(0);sum.fill(0);
    for(let y=1;y<rows-1;y++){
      for(let x=1;x<cols-1;x++){
        const p=pad+((y-1)*pitch+x-1)*stride;
        layer[y*cols+x]=limit((field[p]-1)*1.5+.5);
      }
    }
    for(const r of [1.2,3.2,7.5,16,32]){
      const alpha=1-exp(-2/r);
      for(let pass=0;pass<2;pass++){
        for(let y=0;y<rows;y++){
          const base=y*cols;
          for(let p=base+1;p<base+cols;p++)layer[p]=mix(layer[p-1],layer[p],alpha);
          for(let p=base+cols-2;p>=base;p--)layer[p]=mix(layer[p+1],layer[p],alpha);
        }
        for(let p=cols;p<layer.length;p++)layer[p]=mix(layer[p-cols],layer[p],alpha);
        for(let p=layer.length-cols-1;p>=0;p--)layer[p]=mix(layer[p+cols],layer[p],alpha);
      }
      for(let p=0;p<layer.length;p++)sum[p]+=layer[p]*r;
    }
    for(let p=cols+1;p<layer.length-cols-1;p++){
      const a=.5*(sum[p-1]-sum[p+1]),b=.5*(sum[p-cols]-sum[p+cols]);
      const m=sqrt(a*a+b*b)+.00001;
      const strength=(1-exp(-(2.13+.44*s)*m))/m;
      dx[p]=a*strength;dy[p]=b*strength;
    }
  }
  function sample(data,p,a,b){
    return mix(mix(data[p],data[p+1],a),mix(data[p+cols],data[p+cols+1],a),b);
  }
  return {refresh,dx,dy,cols,stride,sample};
}

export function makeSurface(width,height,output) {
  const w=width,h=height, pitch=w+2,pad=pitch+1;
  const density=new Float32Array((w+2)*(h+2));
  const surface=relief(w,h,density,pitch,pad);
  const warpX=new Float32Array(h),warpY=new Float32Array(w);
  const bg=new Uint8ClampedArray(output.length);
  let kind=-1,lut,softness,warp;
  function stamp(cx,cy,r,stretch,angle,weight){
    const X=cx*w,Y=cy*h,R=r*h;
    const a=cos(angle),b=sin(angle),sx=1/(R*stretch),sy=stretch/R;
    const support=R*sqrt(1+1/softness);
    const extX=support*hypot(a*stretch,b/stretch)+1.4*warp;
    const extY=support*hypot(b*stretch,a/stretch)+1.4*warp;
    const x0=max(0,Math.floor(X-extX)),x1=min(w,Math.ceil(X+extX));
    const y0=max(0,Math.floor(Y-extY)),y1=min(h,Math.ceil(Y+extY));
    const xx=softness*(sq(a*sx)+sq(b*sy)),yy=softness*(sq(b*sx)+sq(a*sy));
    const xy=2*softness*a*b*(sx*sx-sy*sy);
    for(let y=y0;y<y1;y++){
      const d=y-Y,u0=X+warpX[y];
      let id=pad+y*pitch+x0;
      for(let x=x0;x<x1;x++,id++){
        const u=x-u0,l=d-warpY[x],z=1+softness-(xx*u*u+yy*l*l+xy*u*l);
        if(z>0){
          const v=z*z*z*weight;
          density[id]+=v;
        }
      }
    }
  }
  function prepare(next){
    kind=next;lut=optics(kind);
    const [light,dark]=fluids[kind].colors;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const t=limit(.14+.28*x/w+.48*y/h+.12*sin(x*6/w+3*y/h));
      const id=(y*w+x)*4;
      for(let c=0;c<3;c++)bg[id+c]=mix(light[c],dark[c],t);
      bg[id+3]=255;
    }
  }
  return (seconds,settings)=>{
    if(kind!==settings.kind)prepare(settings.kind);
    const s=settings.tension/100,v=settings.viscosity/100;
    softness=.72-.40*s-.09*v;
    density.fill(0);
    warp=(kind===4 ? .018 : kind===6 ? .006 : 0)*h;
    if(warp){
      const a=seconds*tau/cycle;
      for(let y=0;y<h;y++)warpX[y]=warp*(sin(y/h*31+3*a)+.3*sin(y/h*80+5*a));
      for(let x=0;x<w;x++)warpY[x]=warp*(sin(x/h*29-2*a)+.32*cos(x/h*71-4*a));
    }else{warpX.fill(0);warpY.fill(0)}
    emit(seconds,settings,stamp);
    output.set(bg);
    if(kind!==4)surface.refresh(s);
    const shiftX=Math.round(.006*h),shift=Math.round(.014*h)*pitch+shiftX;
    const rim=fluids[kind].colors[2];
    for(let y=0;y<h;y++){
      let id=y*pitch+pad;
      for(let x=0;x<w;x++,id++){
        const f=density[id],p=4*(y*w+x);
        const offset=id-shift;
        const cast=offset>=0&&x>=shiftX?density[offset]:0;
        if(f<.002 && cast<.04)continue;
        if(kind===4){
          const alpha=1-exp(-f*.64);
          const deep=limit(f*.21);
          for(let c=0;c<3;c++)output[p+c]=mix(bg[p+c],mix(rim[c],fluids[kind].colors[3][c],deep),alpha);
          continue;
        }
        const shade=.19*min(1,cast*.69)+.085*min(1,f);
        if(f<.66){
          for(let c=0;c<3;c++)output[p+c]=mix(bg[p+c],rim[c],shade);
          continue;
        }
        const dx=(density[id-1]-density[id+1])*.5,dy=(density[id-pitch]-density[id+pitch])*.5;
        const gradient=sqrt(dx*dx+dy*dy)+.00001;
        const alpha=limit(.5+(f-1)/gradient);
        const U=x/surface.stride,V=y/surface.stride;
        const row=(1+Math.floor(V))*surface.cols+1+Math.floor(U);
        const near=1-smooth((f-1)/gradient/4.2);
        const nx=mix(surface.sample(surface.dx,row,U-Math.floor(U),V-Math.floor(V)),dx/gradient,near);
        const ny=mix(surface.sample(surface.dy,row,U-Math.floor(U),V-Math.floor(V)),dy/gradient,near);
        const idx=(Math.round(127.5+127*nx)+256*Math.round(127.5+127*ny))*3;
        for(let c=0;c<3;c++)output[p+c]=mix(mix(bg[p+c],rim[c],shade),lut[idx+c],alpha);
      }
    }
  };
}
