import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {HStack} from '@astryxdesign/core/Stack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {Selector} from '@astryxdesign/core/Selector';
import {Slider} from '@astryxdesign/core/Slider';
import {Pause, Play} from 'lucide-react';
import {draw} from './draw';

const duration = 6000;
const rates = ['0.25', '0.5', '1', '2'].map(value=>({value, label:value+'×'}));
const seconds = ms => (ms/1000).toFixed(2);

export function Player({gallery, small, playback}) {
  const [running, setRunning] = useState(()=>playback.current.running ?? !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [speed, setSpeed] = useState(()=>playback.current.speed ?? '1');
  const [position, setPosition] = useState(()=>playback.current.position ?? 0);
  const elapsed = useRef(position);
  const visible = useRef(new Map());

  // Only the gallery owns a frame loop. Keep its last settings across guide visits.
  useLayoutEffect(()=>()=>{
    playback.current = {running, speed, position:Math.round(elapsed.current)};
  }, [playback, running, speed]);

  useEffect(()=>{
    const canvases = [...gallery.current.querySelectorAll('canvas')];
    function show(canvas, index) {
      const ctx = canvas.getContext('2d');
      visible.current.set(canvas, {ctx,index});
      draw(ctx, index, elapsed.current / duration);
    }
    if (!('IntersectionObserver' in window)) {
      canvases.forEach(show);
      return ()=>visible.current.clear();
    }
    const observer = new IntersectionObserver(entries=>{
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) show(target, canvases.indexOf(target));
        else visible.current.delete(target);
      }
    });
    canvases.forEach(canvas=>observer.observe(canvas));
    return ()=>{
      observer.disconnect();
      visible.current.clear();
    };
  }, [gallery, small]);

  function paint(ms) {
    elapsed.current = ms;
    for (const {ctx,index} of visible.current.values()) draw(ctx, index, ms / duration);
  }

  useLayoutEffect(()=>{
    if (!running) return;
    let last = performance.now(), lastUpdate = last, frame;
    function tick(now) {
      paint((elapsed.current + Math.max(0,now-last)*Number(speed)) % duration);
      last = now;
      // Keep React work local to the transport and let canvas run at display rate.
      if (now-lastUpdate >= 32) {
        setPosition(Math.round(elapsed.current));
        lastUpdate = now;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  }, [running, speed]);

  function seek(ms) {
    setRunning(false);
    paint(ms);
    setPosition(ms);
  }
  const action = running ? '일시정지' : '재생';
  return <HStack align="center" gap={small?2:4} width={small?'100%':'min(56%, 36rem)'} role="group" aria-label="모션 재생">
    <IconButton variant="primary" icon={<Icon icon={running?Pause:Play}/>} label={action} tooltip={action}
      onClick={()=>running ? seek(Math.round(elapsed.current)) : setRunning(true)}/>
    <Slider label="재생 위치" isLabelHidden min={0} max={duration} step={1} value={position}
      onChange={seek} formatValue={ms=>seconds(ms)+'초'} valueDisplay="none"
      containerStyle={{flex:1, minWidth:0}}/>
    <Text type="code" textWrap="nowrap" id="time">{seconds(position)}{small?' s':' / 6.00 s'}</Text>
    <Selector label="재생 속도" isLabelHidden variant="secondary" value={speed}
      options={rates} onChange={setSpeed} width="5.5rem"/>
  </HStack>;
}
