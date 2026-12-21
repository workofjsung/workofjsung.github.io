import React,{useEffect,useRef,useState} from 'react';
import {VStack,HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Text,Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Slider} from '@astryxdesign/core/Slider';
import {Selector} from '@astryxdesign/core/Selector';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Play,Pause,StepBack,StepForward} from 'lucide-react';
import {Swarm} from './Swarm';
import {liquidArt} from './art';
import {materials,swarm,studies} from './content';
import {columns,Prompt,Terms,Prompts,Guide} from './Guide';

export const liquidSections={
  liquid:'기본 동작', 'liquid-materials':'재질 비교', 'liquid-drops':'물방울 군집',
  'liquid-terms':'용어와 표현', 'liquid-prompts':'프롬프트', 'liquid-guide':'제작과 참고 자료'
};
const speeds=['0.25','0.5','0.75','1','1.5','2'].map(value=>({value,label:value+'×'}));
const options=materials.map(([label],i)=>({label,value:String(i)}));
const frameStyle={width:'100%',height:'auto',borderRadius:'var(--radius-container)'};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

// Render only the media and controls on a tick. The glossary and prompts stay static.
function Transport({video,graphics,frames,fps,small}) {
  const [running,setRunning]=useState(()=>!reduced());
  const [speed,setSpeed]=useState('0.75');
  const [frame,setFrame]=useState(()=>video ? (reduced() ? Math.round(fps*2.15) : 0) : 27);
  const current=useRef(frame);
  const lastPaint=useRef(-1);
  function paint(f) {
    current.current=f;
    const i=Math.floor(f);
    if(lastPaint.current===i) return;
    lastPaint.current=i;
    setFrame(i);
    if(graphics) graphics.current.forEach((svg,j)=>{
      if (!svg) return;
      // The markup is generated exclusively from numeric paths in art.js.
      svg.innerHTML=liquidArt(j,i/frames,'currentColor','var(--color-background-surface)',
        'color-mix(in srgb, currentColor 52%, var(--color-background-surface))');
    });
  }
  useEffect(()=>{
    if(video && current.current>0) video.current.currentTime=(current.current+.25)/fps;
  },[video,fps]);
  useEffect(()=>{
    const movie=video?.current;
    if(movie){
      movie.playbackRate=Number(speed);
      if(running) movie.play().catch(error=>{if(error.name!=='AbortError')setRunning(false)});
      else movie.pause();
    }
    paint(current.current);
    if(!running) return;
    let last=performance.now(),id;
    function tick(now){
      if(movie)paint(Math.min(frames-1,movie.currentTime*fps));
      else paint((current.current+Math.min(100,Math.max(0,now-last))*fps*Number(speed)/1000)%frames);
      last=now;
      id=requestAnimationFrame(tick);
    }
    id=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(id);
  },[running,speed]);
  function seek(i) {
    const f=(i+frames)%frames;
    setRunning(false);
    if(video?.current) {
      video.current.pause();
      video.current.currentTime=(f+.25)/fps;
    }
    paint(f);
  }
  const action=running?'일시정지':'재생';
  return <VStack gap={1} paddingBlock={2} style={{position:'sticky',top:0,zIndex:2,background:'var(--color-background-surface)'}}>
    <HStack role="group" aria-label="리퀴드 모션 재생" align="center" gap={small?1:3} width="100%">
      <IconButton label={action} tooltip={action} variant="primary" icon={<Icon icon={running?Pause:Play}/>} onClick={()=>setRunning(!running)}/>
      <IconButton label="이전 프레임" icon={<Icon icon={StepBack}/>} onClick={()=>seek(frame-1)}/>
      <IconButton label="다음 프레임" icon={<Icon icon={StepForward}/>} onClick={()=>seek(frame+1)}/>
      {!small && <Scrub {...{frame,frames,seek}}/>}
      <Text type="code" size="sm" textWrap="nowrap">{frame+1} / {frames}</Text>
      <Selector label="재생 속도" isLabelHidden variant="secondary" options={speeds} value={speed} onChange={setSpeed} width="5.25rem"/>
    </HStack>
    {small && <Scrub {...{frame,frames,seek}}/>}
  </VStack>;
}

function Scrub({frame,frames,seek}) {
  return <Slider label="프레임 이동" isLabelHidden min={0} max={frames-1} step={1}
    value={frame} onChange={seek} valueDisplay="none" formatValue={f=>(f+1)+' 프레임'}
    containerStyle={{flex:'1 1 auto',minWidth:0}}/>;
}

function Basics({small,copy}) {
  const graphics=useRef([]);
  return <>
    <Transport graphics={graphics} frames={72} fps={24} small={small}/>
    <Grid columns={columns} columnGap={4} rowGap={6}>
      {studies.map(([title,en,desc,ko,prompt],i)=>{
        const hue=['blue','orange','teal'][i%3];
        return <VStack key={en} as="article" gap={3}>
          <svg ref={node=>{graphics.current[i]=node}} viewBox="0 0 320 192" role="img" aria-label={title}
            style={{...frameStyle,background:'var(--color-background-'+hue+')',color:'var(--color-icon-'+hue+')'}}/>
          <VStack gap={1}>
            <HStack align="center" gap={2}>
              <Text type="code" color="secondary">0{i+1}</Text><Heading level={2} weight="semibold">{title}</Heading>
            </HStack>
            <Text color="secondary" weight="medium">{en}</Text>
          </VStack>
          <Text as="p">{desc}</Text>
          <Prompt ko={ko+' 카메라 고정, 플랫 2D 모션.'} en={prompt+' Locked camera, flat 2D motion graphics.'} copy={copy}/>
        </VStack>;
      })}
    </Grid>
    <HStack wrap="wrap" gap={4} justify="between">
      <Text color="secondary">3초 반복 · 24fps · 형태와 타이밍을 강조한 2D 예시</Text>
      <Link href="./liquid/liquid-motion.gif" download>기본 동작 GIF 다운로드</Link>
    </HStack>
  </>;
}

// Both crops come from one decoded frame, so they stay aligned at every speed.
function Pair({video}) {
  const canvas=useRef(null);
  const [left,setLeft]=useState('1'), [right,setRight]=useState('3');
  useEffect(()=>{
    const source=video.current,ctx=canvas.current.getContext('2d');
    let id;
    function draw(){
      if(source.readyState<2)return;
      [left,right].forEach((choice,j)=>{
        const i=Number(choice);
        ctx.drawImage(source,35+i%4*462,105+Math.floor(i/4)*470,462,460,j*462,0,462,460);
      });
    }
    function onFrame(){draw();id=source.requestVideoFrameCallback(onFrame)}
    draw();
    if(source.requestVideoFrameCallback)id=source.requestVideoFrameCallback(onFrame);
    source.addEventListener('timeupdate',draw);
    source.addEventListener('seeked',draw);
    source.addEventListener('loadeddata',draw);
    return ()=>{
      if(id!==undefined)source.cancelVideoFrameCallback(id);
      source.removeEventListener('timeupdate',draw);
      source.removeEventListener('seeked',draw);
      source.removeEventListener('loadeddata',draw);
    };
  },[video,left,right]);
  return <VStack gap={3} maxWidth="58rem" width="100%" style={{marginInline:'auto'}}>
    <Grid columns={2} gap={2}>
      <Selector label="왼쪽 재질" isLabelHidden options={options} value={left} onChange={setLeft} width="100%"/>
      <Selector label="오른쪽 재질" isLabelHidden options={options} value={right} onChange={setRight} width="100%"/>
    </Grid>
    <canvas width={924} height={460} style={frameStyle} ref={canvas} aria-label={materials[left][0]+' · '+materials[right][0]+' 비교'}/>
  </VStack>;
}

function Movie({small,copy,drops}) {
  const video=useRef(null);
  const [pair,setPair]=useState(false),[error,setError]=useState(false);
  const file='./liquid/'+(drops?'water-orbit':'eight-materials');
  const seconds=drops?12:6;
  return <>
    <Transport video={video} small={small} frames={seconds*30} fps={30}/>
    {!drops && <HStack align="center" gap={2} wrap="wrap">
      <Button label="8종 전체" aria-pressed={!pair} variant={pair?'ghost':'secondary'} onClick={()=>setPair(false)}/>
      <Button label="두 재질 확대" aria-pressed={pair} variant={pair?'secondary':'ghost'} onClick={()=>setPair(true)}/>
      {!small && <Text color="secondary">45프레임 전후의 충돌과 반동을 비교해 보세요.</Text>}
    </HStack>}
    <video ref={video} hidden={pair} width={1920} height={1080} muted loop playsInline preload="auto"
      src={file+'.mp4'} poster={file+'.webp'} onError={()=>setError(true)}
      style={{...frameStyle,aspectRatio:'16/9',objectFit:'contain'}}
      aria-label={drops?'여러 물방울이 합쳐졌다 흩어지는 모션':'여덟 가지 재질별 낙하와 변형'}/>
    {pair && <Pair video={video}/>}
    {error && <Text role="alert">영상을 재생할 수 없습니다. 아래 MP4 파일을 내려받아 확인하세요.</Text>}
    <HStack wrap="wrap" justify="between" gap={2}>
      <Text color="secondary">{seconds}초 반복 · 30fps · 1920 × 1080</Text>
      <Link download href={file+'.mp4'}>{drops?'물방울 군집':'재질 비교'} MP4 다운로드</Link>
    </HStack>
    {drops ? <>
      <Heading level={2}>곡선을 따라 움직이는 물방울</Heading>
      <Text as="p">큰 방울 아홉 개와 작은 방울들이 서로 다른 속도로 유영합니다. 세 무리가 중앙에서 합쳐졌다가 연결부가 가늘어지면서 흩어집니다. 맞닿은 자리가 하나의 곡선으로 이어지는 순간과 반사광의 움직임을 관찰하세요.</Text>
      <Text color="secondary">Organic floating · Metaball blending · Coalescence · Pinch-off · Seamless loop</Text>
      <Prompt ko={swarm[0]} en={swarm[1]} copy={copy}/>
    </> : <>
      <Text as="p">잉크는 물속에서 퍼지는 모습으로, 다른 재질은 표면에 닿는 모습으로 표현했습니다. 물성 차이를 강조한 그래픽 예시로 실제 유체 시뮬레이션과 차이가 있습니다.</Text>
      <Grid columns={{minWidth:290,max:2}} gap={5}>
        {materials.map(([name,en,words,ko,prompt])=><VStack key={en} gap={2}>
          <Heading level={2}>{name} · {en}</Heading>
          <Text color="secondary">{words}</Text><Text as="p">{ko}</Text>
          <Prompt ko={ko} en={prompt} copy={copy}/>
        </VStack>)}
      </Grid>
    </>}
  </>;
}

function Droplets(props) {
  const [original,setOriginal]=useState(false);
  return <>
    <Swarm small={props.small}/>
    <HStack align="center" gap={3} wrap="wrap">
      <Button label={original?'원본 영상 닫기':'12초 원본 영상 보기'} size="sm"
        aria-expanded={original} onClick={()=>setOriginal(!original)}/>
      {!original && <Link download href="./liquid/water-orbit.mp4">원본 MP4 다운로드</Link>}
    </HStack>
    {original ? <Movie {...props} drops/> : <Prompt label="원본 영상 한영 프롬프트" ko={swarm[0]} en={swarm[1]} copy={props.copy}/>}
  </>;
}

const sections={liquid:Basics,'liquid-materials':Movie,'liquid-drops':Droplets,
  'liquid-terms':Terms,'liquid-prompts':Prompts,'liquid-guide':Guide};

export function Liquid({page,small,copy}) {
  const Section=sections[page];
  const links=Object.entries(liquidSections).map(([key,label])=>
    <Button key={key} label={small && key==='liquid-guide'?'제작·참고':label} size="sm" href={'#'+key} aria-current={key===page?'page':undefined}
      variant={key===page?'primary':'ghost'}/>);
  return <>
    {small ? <Grid columns={3} gap={1}>{links}</Grid> :
      <HStack as="nav" aria-label="리퀴드 모션" gap={2} wrap="wrap">{links}</HStack>}
    <Section small={small} copy={copy}/>
  </>;
}
