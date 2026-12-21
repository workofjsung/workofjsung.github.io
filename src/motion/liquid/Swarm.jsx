import React,{useEffect,useRef,useState} from 'react';
import {VStack,HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Slider} from '@astryxdesign/core/Slider';
import {Selector} from '@astryxdesign/core/Selector';
import {Divider} from '@astryxdesign/core/Divider';
import {Play,Pause,StepBack,StepForward,RotateCcw} from 'lucide-react';
import {materials} from './content';
import {fluids,cycle,makeSurface} from './droplets';

const fps=30, frames=cycle*fps;
const options=materials.map(([label,en],i)=>({label:label+' · '+en,value:String(i)}));
const controls=[
  ['count','방울 개수',1,40,1,n=>n+'개'],
  ['size','방울 크기',40,165,5,n=>n+'%'],
  ['viscosity','점도',0,100,1,String],
  ['tension','표면장력',0,100,1,String],
  ['gather','모이는 정도',0,100,1,String],
  ['speed','이동 속도',10,200,5,n=>(n/100).toFixed(2)+'×']
];

function preset(kind,base={count:21,size:100,gather:82,speed:100}){
  const {viscosity,tension}=fluids[kind];
  return {...base,kind,viscosity,tension};
}

function LiveCanvas({settings}){
  const canvas=useRef(null),time=useRef(0),latest=useRef(settings);
  const [frame,setFrame]=useState(0);
  const [running,setRunning]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const display=useRef(null);
  useEffect(()=>{
    const node=canvas.current,ctx=node.getContext('2d',{alpha:false});
    let draw,image;
    function resize(){
      // Keep working buffers bounded on high-density displays.
      const units=Math.min(17,Math.max(9,Math.round(node.clientWidth*devicePixelRatio/48)))*3;
      if(node.width===units*16 && draw)return;
      node.width=units*16;node.height=units*9;
      image=ctx.createImageData(node.width,node.height);
      draw=makeSurface(node.width,node.height,image.data);
      display.current();
    }
    display.current=()=>{
      draw(time.current,latest.current);
      ctx.putImageData(image,0,0);
    };
    resize();
    const observer=new ResizeObserver(resize);
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    latest.current=settings;
    if(!running)display.current();
  },[settings,running]);
  useEffect(()=>{
    if(!running)return;
    let id,last=performance.now(),rendered=last;
    let visible=true;
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting});
    observer.observe(canvas.current);
    const tick=now=>{
      const dt=Math.min(80,Math.max(0,now-last));
      last=now;
      if(!document.hidden && visible){
        time.current=(time.current+dt/1000*(latest.current.speed/100))%cycle;
        // Use elapsed time for the path so slow frames never change its shape.
        if(now-rendered>=1000/fps-1){
          rendered=now;
          display.current();
          setFrame(Math.floor(time.current*fps));
        }
      }
      id=requestAnimationFrame(tick);
    };
    id=requestAnimationFrame(tick);
    return ()=>{observer.disconnect();cancelAnimationFrame(id)};
  },[running]);
  function seek(i) {
    const next=(i+frames)%frames;
    time.current=next/fps;
    setFrame(next);setRunning(false);display.current();
  }
  const action=running?'일시정지':'재생';
  return <VStack gap={3} style={{flex:'6 1 32rem',minWidth:0}}>
    <canvas ref={canvas} role="img" aria-label={materials[settings.kind][0]+' 방울 '+settings.count+'개의 실시간 군집 모션'}
      style={{width:'100%',aspectRatio:'16/9',height:'auto',borderRadius:'var(--radius-container)'}}/>
    <HStack align="center" gap={2} role="group" aria-label="군집 재생">
      <IconButton variant="primary" label={action} tooltip={action} icon={<Icon icon={running?Pause:Play}/>} onClick={()=>setRunning(!running)}/>
      <IconButton label="이전 프레임" icon={<Icon icon={StepBack}/>} onClick={()=>seek(frame-1)}/>
      <IconButton label="다음 프레임" icon={<Icon icon={StepForward}/>} onClick={()=>seek(frame+1)}/>
      <Slider label="프레임 이동" min={0} max={frames-1} step={1} value={frame} onChange={seek}
        valueDisplay="none" isLabelHidden formatValue={n=>(n+1)+' 프레임'} containerStyle={{flex:1,minWidth:0}}/>
      <Text type="code" size="sm" textWrap="nowrap">{(frame/fps).toFixed(2)} / {cycle}s</Text>
    </HStack>
  </VStack>;
}

export function Swarm({small}){
  const [settings,setSettings]=useState(()=>preset(0));
  const {kind}=settings;
  const layout=useRef(null);
  const [wide,setWide]=useState(false);
  useEffect(()=>{
    const observer=new ResizeObserver(([entry])=>{
      const rem=parseFloat(getComputedStyle(document.documentElement).fontSize);
      setWide(entry.contentRect.width>=50*rem);
    });
    observer.observe(layout.current);
    return ()=>observer.disconnect();
  },[]);
  const choose=value=>setSettings(old=>preset(Number(value),old));
  return <VStack gap={4}>
    <HStack align="center" wrap="wrap" justify="between" gap={2}>
      {small ? <Selector label="군집 재질" isLabelHidden options={options} value={String(kind)}
        onChange={choose} width="min(60vw, 14rem)"/> :
        <HStack align="center" wrap="wrap" gap={1} role="group" aria-label="군집 재질">
          {materials.map(([name],i)=><Button key={name} label={name} size="sm" variant={kind===i?'primary':'secondary'}
            aria-pressed={kind===i} onClick={()=>choose(i)}/>)}
        </HStack>}
      <Button label="초기화" size="sm" icon={<Icon icon={RotateCcw}/>} variant="ghost"
        tooltip="현재 재질의 기본값으로 복원" onClick={()=>setSettings(preset(kind))}/>
    </HStack>
    <HStack ref={layout} align="start" gap={4} wrap={wide?'nowrap':'wrap'}>
      <LiveCanvas settings={settings}/>
      <VStack gap={3} style={{flex:wide?'1 1 16rem':'1 1 100%',minWidth:0}}>
        <Grid columns={wide?1:small?2:3} columnGap={5} rowGap={wide?4:3}>
          {controls.map(([key,label,min,max,step,format])=>
            <Slider key={key} {...{label,min,max,step}} width="100%" value={settings[key]} valueDisplay="text"
              formatValue={format} onChange={value=>setSettings(old=>({...old,[key]:value}))}/>)}
        </Grid>
      </VStack>
    </HStack>
    <Text as="p"><Text weight="semibold">{materials[kind][0]} · {materials[kind][1]}　</Text>{fluids[kind].note}</Text>
    <Divider/>
    <Grid columns={{minWidth:240,max:2}} gap={4}>
      <VStack gap={1}>
        <Text weight="semibold">점도와 표면장력</Text>
        <Text as="p" color="secondary">점도를 높이면 잔움직임이 줄고 꼬리가 오래 남습니다. 표면장력을 높이면 방울이 더 둥글게 모입니다. 두 값은 0~100 범위의 연출용 상대값입니다.</Text>
      </VStack>
      <VStack gap={1}>
        <Text weight="semibold">같은 순간에서 비교하기</Text>
        <Text as="p" color="secondary">재생을 멈추고 재질을 바꾸면 점도와 표면장력만 해당 재질의 기본값으로 바뀝니다. 방울 개수는 합쳐지기 전 기준입니다. 모이는 정도를 낮추면 방울이 더 넓게 흩어집니다.</Text>
      </VStack>
    </Grid>
  </VStack>;
}
