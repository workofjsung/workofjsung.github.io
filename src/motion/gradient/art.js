// Cyclic color stops and displacement fields shared with the original MP4 renders.
const colors=[
["7F124B","E42C3F","FF6338","FFAA5A","FFECB4","FFFEEC","FFE3B8","FF8186","E23156","8C1246","4D0B39","570C42"],
["140F4D","232078","3848D9","559AFF","81F4EC","F0FFD5","C1FF87","52D5AB","0D9588","074C63","0D2352","140F4D"],
["24105E","5513DA","7377FF","9EDFFF","FFF9EB","FFC8DF","FF6D9C","F51370","950559","521581","B875FF","6C4EE0"],
["12144B","282289","9885E4","DCD4FF","FFF7D3","F5FB8A","BDFA38","58DE78","00A78D","006066","063348","12144B"],
["100D41","251591","334BEE","6396FF","D2ECFF","FFF6E6","FFAE9D","F86EAE","9D4FDA","482FC3","24117E","100D41"],
["FF5062","FF8436","FFE567","BCF65B","3BE587","38E8C8","57C8FF","596DFA","8251FF","C557EF","FD68BF","FF5799"]
];
const TAU=2*Math.PI,{cos,sin,atan2,sqrt,floor,min,exp}=Math;
function sq(x){return x*x;}
function field(k,x,y,t,p) {
 if(k===0) return .42+.50*x+.25*y-p;
 if(k===2){
  const a=atan2(y,x)/TAU-p+.14;
  return a;
 }
 if(k===3){
  const a=exp(-3.4*sq(x+.52-.34*cos(t))-5.4*sq(y-.08-.34*sin(t)));
  const b=exp(-3.9*sq(x-.39-.33*sin(t))-6.2*sq(y+.18-.29*cos(t)));
  const c=exp(-4.6*sq(x+.06+.46*sin(t))-7.4*sq(y-.48+.19*cos(2*t)));
  return .44+.24*x-.12*y-.33*a+.30*b+.25*c;
 }
 if(k===4){
  const u=x+.22*sin(3.3*y-1.5*x+t)+.09*cos(4.4*x+2*t);
  const v=y+.27*sin(3.5*u-t)+.19*cos(3.7*y+1.6*u+t);
  const w=1.8*v+.78*u+.17*sin(4.8*u+2.3*v+t);
  return .34+.285*w+.145*sin(3.6*w+u-t)+.09*sin(2.3*u+t);
 }
 const q=y+.42*x+.19*cos(3.8*x-2.5*y);
 return .67+.24*sin(3.1*q+.42*sin(4.8*x))+.09*x+p;
}
function shade(k,x,y){
 if(k===2) return .64+.36*min(1,sqrt(x*x+y*y)*1.55);
 if(k===5) return .42+.58*exp(-1.9*sq(y+.42*x+.19*cos(3.8*x-2.5*y)));
 return 1;
}
function white(k,x,y){
 if(k===2) return exp(-50*(x*x+y*y))*.95;
 if(k===5) return .73*exp(-24*sq(y+.42*x+.19*cos(3.8*x-2.5*y)));
 return 0;
}

// Interpolate once so that each pixel only needs a lookup during playback.
const tables=colors.map(stops=>{
 const values=stops.map(s=>parseInt(s,16)), lut=new Uint8ClampedArray(4096*3);
 for(let i=0;i<4096;i++){
  const m=i*12/4096,j=floor(m),u=m-j;
  for(let d=0;d<3;d++){
   const rgb=a=>(values[(j+a+12)%12]>>((2-d)*8))&255;
   const A=rgb(-1),B=rgb(0),C=rgb(1),D=rgb(2);
   lut[i*3+d]=B+.5*u*(C-A+u*(2*A-5*B+4*C-D+u*(3*(B-C)+D-A)));
  }
 }
 return lut;
});
export function tint(k,shift){
 const lut=new Uint8ClampedArray(4096*3);
 const c=cos(shift*TAU/360),s=sin(shift*TAU/360),base=tables[k];
 for(let i=0;i<lut.length;i+=3){
  const r=base[i],g=base[i+1],b=base[i+2],v=(r+g+b)/3;
  lut[i]=v+(r-v)*c+(b-g)*s*.57735;
  lut[i+1]=v+(g-v)*c+(r-b)*s*.57735;
  lut[i+2]=v+(b-v)*c+(g-r)*s*.57735;
 }
 return lut;
}
export function renderer(canvas,k) {
 const ctx=canvas.getContext('2d',{alpha:false});
 const W=canvas.width,H=canvas.height,frame=ctx.createImageData(W,H),pixels=frame.data;
 const grain=new Float32Array(W*H),map=new Float32Array(W*H),gain=new Float32Array(W*H),glow=new Float32Array(W*H);
 for(let i=0;i<grain.length;i++)grain[i]=(Math.random()+Math.random()+Math.random()-1.5)*5;
 // Cache stationary fields, highlights and radial distances between frames.
 if(k!==3 && k!==4){
   for(let j=0,i=0;j<H;j++){
     const y=(j+.5)/H-.5;
     for(let h=0;h<W;h++,i++){
       const x=(h+.5-.5*W)/H;
       map[i]=k===1?x*x+y*y+.00008:field(k,x,y,0,0);
       glow[i]=white(k,x,y);
       gain[i]=shade(k,x,y)*(1-glow[i]);
     }
   }
 }
 return function draw(phase,ease,lut){
   const p=ease?phase-sin(phase*TAU)/TAU:phase,t=p*TAU,sc=-.74/sq(.48-.19*cos(t));
   const offset=k===5?p:-p;
   for(let j=0,i=0;j<H;j++){
    const y=(j+.5)/H-.5;
    for(let h=0;h<W;h++,i++){
     const x=(h+.5-.5*W)/H;
     const z=k===4||k===3?field(k,x,y,t,p):k===1?.015+.89*(1-exp(sc*map[i])):map[i]+offset;
     const o=(floor(z*4096)&4095)*3;
     const a=k===2||k===5?gain[i]:1,b=glow[i]*254+grain[i];
     pixels[4*i]=a*lut[o]+b;
     pixels[4*i+1]=a*lut[o+1]+b;
     pixels[4*i+2]=a*lut[o+2]+b;
     pixels[4*i+3]=255;
    }
   }
   ctx.putImageData(frame,0,0);
 };
}
