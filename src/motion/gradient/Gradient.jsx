import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Slider} from '@astryxdesign/core/Slider';
import {Selector} from '@astryxdesign/core/Selector';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Play, Pause, RotateCcw, Copy} from 'lucide-react';
import {Prompt, columns} from '../liquid/Guide';
import {renderer, tint} from './art';
import {samples, groups} from './content';

export const gradientSections = {
  gradient:'샘플 모션', 'gradient-compare':'전체 비교',
  'gradient-terms':'용어와 표현', 'gradient-prompts':'프롬프트'
};
const route = sample=>'gradient-'+sample.slug;
export const isGradientSample = hash=>samples.some(s=>route(s)===hash);
const media = name=>'./gradient/'+name;
const cycles = [3,6,12].map(n=>({label:n+'초',value:String(n)}));
const timing = [{label:'일정하게',value:'linear'},{label:'양끝을 느리게',value:'ease'}];
const frameStyle = {width:'100%',height:'auto',borderRadius:'var(--radius-container)'};
const reduced = ()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const direction = (s,seconds=6,ease=false)=>s.brief+' '+seconds+'초마다 끊김 없이 반복해 주세요.'+
  (ease?' 시작과 끝은 천천히 움직여 주세요.':'');
const english = (s,seconds=6,ease=false)=>s.prompt+' Seamless '+seconds+'-second loop. Locked camera.'+
  (ease?' Ease in and out at the loop boundary.':'');

function Stage({index, colors, seconds, ease, small}) {
  const canvas=useRef(null), draw=useRef(null), phase=useRef(0);
  const [playing,setPlaying]=useState(()=>!reduced());
  const [progress,setProgress]=useState(0);
  const width=small?480:768;
  useLayoutEffect(()=>{
    draw.current=renderer(canvas.current,index);
  },[index,width]);
  useLayoutEffect(()=>{
    draw.current(phase.current,ease,colors);
  },[index,width,colors,ease]);
  useEffect(()=>{
    if(!playing)return;
    let id, last;
    function tick(now){
      if(last===undefined)last=now;
      if(now-last>=30){
        phase.current=(phase.current+Math.min(125,now-last)/(seconds*1000))%1;
        last=now;
        draw.current(phase.current,ease,colors);
        setProgress(Math.round(phase.current*1000));
      }
      id=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(id);
      last=undefined;
      if(entry.isIntersecting)id=requestAnimationFrame(tick);
    });
    observer.observe(canvas.current);
    return ()=>{observer.disconnect(); cancelAnimationFrame(id)};
  },[playing,seconds,ease,colors]);
  function seek(n){
    setPlaying(false);
    phase.current=n/1000;
    setProgress(n);
    draw.current(phase.current,ease,colors);
  }
  const action=playing?'일시정지':'재생';
  const time=n=>(n*seconds/1000).toFixed(2);
  return <VStack gap={3} style={{flex:'6 1 32rem',minWidth:0}}>
    <canvas ref={canvas} role="img" aria-label={samples[index].note} width={width} height={width*9/16} style={frameStyle}/>
    <HStack gap={3} align="center" role="group" aria-label="그라데이션 모션 재생">
      <IconButton variant="primary" label={action} tooltip={action} icon={<Icon icon={playing?Pause:Play}/>}
        onClick={()=>setPlaying(!playing)}/>
      <Slider label="재생 위치" isLabelHidden value={progress} min={0} max={1000} step={1}
        valueDisplay="none" formatValue={n=>time(n)+'초'} onChange={seek} containerStyle={{flex:1,minWidth:0}}/>
      <Text type="code" size="sm" textWrap="nowrap">{time(progress)} / {seconds}s</Text>
    </HStack>
  </VStack>;
}

function Palette({colors,copy}) {
  const hex=Array.from({length:6},(_,i)=>{
    const start=3*Math.round(i*4096/6);
    return '#'+Array.from(colors.slice(start,start+3),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
  });
  return <VStack gap={2}>
    <HStack align="center" justify="between">
      <Text weight="medium">주요 색상</Text>
      <Button label="HEX 복사" size="sm" variant="ghost" icon={<Icon icon={Copy}/>} onClick={()=>copy(hex.join(' '))}/>
    </HStack>
    <Grid columns={6} gap={0} aria-label={hex.join(', ')} style={{borderRadius:'var(--radius-element)',overflow:'hidden'}}>
      {hex.map((color,i)=><VStack key={i} title={color} style={{height:'2rem',background:color}}/>)}
    </Grid>
  </VStack>;
}

function Samples({hash,small,copy}) {
  const choice=samples.findIndex(s=>route(s)===hash);
  const index=choice<0?4:choice;
  const sample=samples[index];
  const [cycle,setCycle]=useState('6'), [shift,setShift]=useState(0), [speed,setSpeed]=useState('linear');
  const colors=useMemo(()=>tint(index,shift),[index,shift]);
  const ease=speed==='ease';
  return <>
    <Grid columns={small?3:6} gap={small?2:3}>
      {samples.map((s,i)=><VStack as="a" key={s.slug} href={'#'+route(s)} aria-current={i===index?'true':undefined}
        gap={1} align="center" style={{textDecoration:'none',color:'inherit',minWidth:0}}>
        <img src={media(s.file+'.webp')} alt="" width={400} height={125}
          style={{...frameStyle,borderRadius:'var(--radius-element)',outline:i===index?'var(--spacing-0-5) solid currentColor':undefined,outlineOffset:'var(--spacing-0-5)'}}/>
        <Text size="sm" weight={i===index?'bold':'medium'} color={i===index?'primary':'secondary'}>{s.en}</Text>
      </VStack>)}
    </Grid>
    <HStack wrap="wrap" gap={5} align="start">
      <Stage {...{index,colors,ease,small}} seconds={Number(cycle)}/>
      <VStack gap={3} style={{flex:'2 1 18rem',minWidth:0}}>
        <VStack gap={1} aria-live="polite">
          <Heading level={2}>{sample.en} · {sample.ko}</Heading>
          <Text color="secondary">{sample.kind} × {sample.value}</Text>
          <Text as="p">{sample.note}</Text>
        </VStack>
        <Grid columns={2} gap={2}>
          <Selector label="한 주기" options={cycles} value={cycle} onChange={setCycle} width="100%"/>
          <Selector label="시간 진행" options={timing} value={speed} onChange={setSpeed} width="100%"/>
        </Grid>
        <Slider label="색상 회전" min={-180} max={180} step={5} value={shift} valueDisplay="text"
          formatValue={v=>v+'°'} onChange={setShift}/>
        <Palette colors={colors} copy={copy}/>
        <HStack align="center" justify="between" wrap="wrap" gap={2}>
          <Button label="초기화" icon={<Icon icon={RotateCcw}/>} variant="ghost" size="sm"
            onClick={()=>{setCycle('6');setShift(0);setSpeed('linear')}}/>
          <Link download href={media(sample.file+'.mp4')}>6초 원본 MP4 다운로드</Link>
        </HStack>
      </VStack>
    </HStack>
    <VStack gap={2}>
      <Heading level={2}>{sample.use}</Heading>
      <Text as="p">{direction(sample,cycle,ease)}</Text>
      <Prompt ko={direction(sample,cycle,ease)} en={english(sample,cycle,ease)} copy={copy}/>
    </VStack>
  </>;
}

function Compare(){
  return <>
    <video controls muted playsInline loop autoPlay={!reduced()} preload="metadata"
      poster={media('gradient-motion.webp')} src={media('gradient-motion.mp4')}
      aria-label="그라데이션 모션 여섯 가지 동시 비교" style={{...frameStyle,aspectRatio:'16/9'}}/>
    <HStack align="center" wrap="wrap" gap={2} justify="between">
      <Text color="secondary">6초 반복 · 30fps · 1920 × 1080</Text>
      <Link download href={media('gradient-motion.mp4')}>비교 영상 MP4 다운로드</Link>
    </HStack>
    <Grid columns={columns} gap={4}>
      {samples.map(s=><VStack key={s.slug} gap={2}>
        <Divider/>
        <Link href={'#'+route(s)} weight="semibold">{s.en} · {s.ko} ↗</Link>
        <Text>{s.note}</Text>
      </VStack>)}
    </Grid>
  </>;
}

function Terms(){
  return <>
    <Heading level={2}>무엇을 움직일까요?</Heading>
    <Grid columns={columns} gap={4}>
      {samples.map(s=><VStack key={s.slug} gap={1}>
        <Link weight="semibold" href={'#'+route(s)}>{s.en} · {s.ko} ↗</Link>
        <Text color="secondary">{s.term} · {s.value}</Text>
        <Text>{s.note}</Text>
      </VStack>)}
    </Grid>
    <Divider/>
    <Grid columns={columns} gap={5}>
      {groups.map(([title,terms])=><VStack key={title} gap={4}>
        <Heading level={2}>{title}</Heading>
        {terms.map(([ko,en,desc])=><VStack key={en} gap={1}>
          <Divider/>
          <Text weight="semibold">{ko}</Text>
          <Text color="secondary" lang="en">{en}</Text>
          <Text as="p">{desc}</Text>
        </VStack>)}
      </VStack>)}
    </Grid>
  </>;
}

function Prompts({copy}) {
  const example='블루와 라벤더 컬러의 메시 그라데이션을 사용해 주세요. 색의 경계는 부드럽게 섞이고, 각각의 색점은 서로 다른 타이밍으로 천천히 떠다니게 해 주세요. 은은한 그레인을 더하고 6초 심리스 루프로 완성해 주세요.';
  return <>
    <VStack gap={3} maxWidth="48rem">
      <Heading level={2}>색과 움직임을 함께 지시하기</Heading>
      <Text>색상과 배치 → 움직일 부분 → 방향과 속도 → 경계와 질감 → 반복 시간 순으로 적어 보세요.</Text>
      <Text as="p">{example}</Text>
      <Prompt ko={example} en="Create a blue and lavender mesh gradient with soft transitions. Let each color point drift slowly with a different phase offset. Add subtle film grain and finish with a seamless six-second loop." copy={copy}/>
    </VStack>
    <Grid columns={columns} gap={5}>
      {samples.map(s=><VStack key={s.slug} gap={2}>
        <Link href={'#'+route(s)} weight="semibold">{s.en} · {s.ko} ↗</Link>
        <Text as="p">{direction(s)}</Text>
        <Prompt ko={direction(s)} en={english(s)} copy={copy}/>
      </VStack>)}
    </Grid>
  </>;
}

const views={gradient:Samples,'gradient-compare':Compare,'gradient-terms':Terms,'gradient-prompts':Prompts};
export function Gradient({page,...props}){
  const View=views[page];
  const short={gradient:'샘플','gradient-compare':'비교','gradient-terms':'용어'};
  return <>
    <HStack as="nav" aria-label="그라데이션 모션" wrap="wrap" gap={2}>
      {Object.entries(gradientSections).map(([key,label])=>
        <Button key={key} label={props.small ? short[key] || label : label} href={'#'+key} size="sm" variant={key===page?'primary':'ghost'}
          aria-current={key===page?'page':undefined}/>)}
    </HStack>
    <View {...props}/>
  </>;
}
