import React, {useEffect,useRef,useState} from 'react';
import {HStack,VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {Slider} from '@astryxdesign/core/Slider';

const ease = x=>x*x*(3-2*x);
const curves = [
  ['Linear','등속',x=>x],['Ease In','가속',x=>x*x],['Ease Out','감속',x=>1-(1-x)**2],
  ['Ease In-Out','가속 후 감속',ease],['Overshoot','목표점 초과',x=>1+2.7*(x-1)**3+1.7*(x-1)**2]
];
const timing = [
  ['Together','동시 시작',()=>0],
  ['Center-out','안쪽부터',i=>3*Math.abs(i-10)],
  ['Outside-in','바깥쪽부터',i=>3*(10-Math.abs(i-10))]
];
const plane={background:'var(--color-background-body)',borderRadius:'var(--radius-container)'};
const ink='var(--color-text-primary)';
const accent='var(--color-text-blue)';

function Track({lines,fn,frame}) {
  const x=t=>16+508*fn(t);
  return lines ? <svg width="100%" style={{maxHeight:'6rem'}} preserveAspectRatio="none" viewBox="0 0 600 100" aria-hidden="true">
    {Array.from({length:21},(_,i)=>{
      const h=8+88*ease(Math.max(0,Math.min(1,(frame-fn(i))/30)));
      return <rect key={i} x={12+28*i} y={50-h/2} width={14} height={h} fill={i===10?accent:ink}/>;
    })}
  </svg> : <svg width="100%" viewBox="0 0 600 42" aria-hidden="true">
    <path d="M16 21H524 M524 4V38" stroke={ink} opacity=".28" strokeWidth="2"/>
    {Array.from({length:11},(_,i)=><circle key={i} cx={x(i/10)} cy="21" r="4.5" fill={ink} opacity=".4"/>)}
    <circle cx={x(frame/60)} cy="21" r="14" fill={accent}/>
  </svg>;
}

export function TimingLab({small}) {
  const [lines,setLines]=useState(false);
  const [frame,setFrame]=useState(22);
  const [playing,setPlaying]=useState(false);
  const start=useRef(0);
  useEffect(()=>{
    if(!playing) return;
    const t0=performance.now()-start.current*1000/30;
    let raf;
    function tick(t) {
      const f=Math.min(60,Math.max(0,Math.round((t-t0)*.03)));
      setFrame(f);
      if(f===60) setPlaying(false);
      else raf=requestAnimationFrame(tick);
    }
    raf=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(raf);
  },[playing]);
  function seek(f) {setPlaying(false);setFrame(f);}
  function toggle(){
    start.current=frame===60?0:frame;
    setPlaying(!playing);
  }
  return <VStack gap={4} as="section" aria-label="2초 모션 비교">
    <HStack gap={2} wrap="wrap">
      {['속도 변화','라인 시작 순서'].map((label,i)=><Button key={label} label={label}
        variant={lines===!!i?'primary':'secondary'} aria-pressed={lines===!!i}
        onClick={()=>{setLines(!!i);seek(22);}}/>)}
    </HStack>
    <VStack gap={small?4:3} padding={small?3:5} style={plane}>
      {(lines?timing:curves).map(([en,ko,fn])=><HStack key={en} align="center" gap={2}>
        <VStack gap={0} width={small?'6rem':'9rem'} style={{flexShrink:0}}>
          <Text weight="semibold" size={small?'sm':'base'}>{en}</Text><Text size="sm" color="secondary">{ko}</Text>
        </VStack>
        <VStack style={{flex:1,minWidth:0}}><Track lines={lines} fn={fn} frame={frame}/></VStack>
      </HStack>)}
      <Text size="sm" color="secondary">{lines?'각 선은 30프레임 동안 길어집니다. 순차 실행에서는 이웃한 선이 3프레임 차이로 출발합니다.':'작은 점은 6프레임마다의 위치입니다. 간격이 넓을수록 빠릅니다. 세로선은 도착점입니다.'}</Text>
      <Slider label="재생 위치" isLabelHidden value={frame} min={0} max={60} step={1} onChange={seek}
        formatValue={v=>v+'프레임'} valueDisplay="none"/>
      <HStack align="center" justify="between" gap={2} wrap="wrap">
        <HStack gap={2}>
          <Button size="sm" label={playing?'일시정지':frame===60?'다시 재생':'재생'} variant="primary" onClick={toggle}/>
          <Button size="sm" label="처음으로" onClick={()=>seek(0)}/>
        </HStack>
        <Text type="code" size="sm">{frame} / 60 f · {(frame/30).toFixed(2)} s</Text>
      </HStack>
    </VStack>
  </VStack>;
}
