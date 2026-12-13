import React, {useEffect,useRef,useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {palettes} from './reference';
import groups from './catalog.json';

const relations=[
  ['Flush with','도어 앞면을 양옆의 벽 마감선에 맞춥니다.','M25 52H65V67H25ZM131 52H170V67H131Z','M65 52H131V62H65Z','M16 52H181'],
  ['Offset from','벽면에서 가구를 일정 거리만큼 띄웁니다.','M23 27H168V36H23Z','M55 64H138V88H55Z','M46 36V64M42 36H50M42 64H50'],
  ['Recessed into','수납장 앞면을 벽면 기준선보다 안쪽에 넣습니다.','M23 38H65V61H131V38H170V78H23Z','M70 52H126V61H70Z','M16 38H182'],
  ['Parallel to','테이블의 긴 변을 벽과 평행하게 둡니다.','M25 24H168V33H25Z','M43 59H150V79H43Z','M26 50H166'],
  ['Perpendicular to','테이블의 긴 변을 벽에서 직각으로 뻗게 둡니다.','M25 24H168V33H25Z','M88 33H108V92H88Z','M108 44H120V33'],
  ['Evenly spaced','같은 폭의 스툴 세 개를 동일한 간격으로 둡니다.','M20 24H174V35H20Z','M30 56H54V80H30ZM85 56H109V80H85ZM140 56H164V80H140Z','M54 68H85M109 68H140']
];
function Material({rough,metal}) {
  const canvas=useRef();
  useEffect(()=>{
    const c=canvas.current,ctx=c.getContext('2d');
    const image=ctx.createImageData(c.width,c.height), size=c.width;
    const color=[0.52,0.32,0.16];
    for(let py=0;py<size;py++) for(let px=0;px<size;px++){
      const x=(2*px+1)/size-1,y=1-(2*py+1)/size,z2=1-x*x-y*y;
      if(z2<=0)continue;
      const z=Math.sqrt(z2), normalLight=Math.max(0,-0.48*x+0.58*y+0.66*z);
      const rx=2*x*z,ry=2*y*z,rz=2*z*z-1;
      const dot=Math.max(0,rx*(-0.49)+ry*0.57+rz*0.66);
      const highlight=Math.pow(dot,2+150*Math.pow(1-rough,3))*(1.8-rough);
      const horizon=(1+Math.tanh((ry+0.18)/(0.02+rough*0.52)))/2;
      const index=4*(py*size+px);
      color.forEach((base,ch)=>{
        const diffuse=base*(0.19+0.76*normalLight)*(1-metal);
        const reflection=(0.06*(1-metal)+base*metal)*(0.09+horizon*0.85+highlight*2.6);
        image.data[index+ch]=255*Math.pow(Math.min(1,diffuse+reflection),1/2.2);
      });
      image.data[index+3]=255;
    }
    ctx.putImageData(image,0,0);
  },[rough,metal]);
  return <canvas width="224" height="224" ref={canvas} role="img" aria-label={`재질 구체. 거칠기 ${rough}, 금속성 ${metal}`}/>;
}
export function Lab({copy,browse}) {
  const [mm,setMm]=useState(28),[rough,setRough]=useState(0.35),[metal,setMetal]=useState(0);
  const fov=2*Math.atan(18/mm)*180/Math.PI,half=65*18/mm;
  return <>
    <header className="pagehead"><p className="kicker" lang="en">Visual studies</p><h1>비주얼 랩</h1><p>렌즈와 표면 속성을 바꿔 보고, 장면에 쓸 색과 배치 관계를 고르세요.</p></header>
    <section className="labs">
      <section className="instrument"><h2>렌즈와 화각</h2><p>같은 위치에서 초점거리만 바꿉니다. 36 mm 센서 폭을 기준으로 계산한 수평 화각입니다.</p>
        <figure className="lens"><img alt="고정된 거실 시점의 초점거리별 프레임 비교" src="./assets/blend/interior.webp" style={{transform:'scale('+mm/18+')'}}/></figure>
        <label>초점거리 <output aria-hidden="true">{mm} mm</output><input aria-label="초점거리" aria-valuetext={mm+" mm, 수평 화각 "+fov.toFixed(1)+"도"} type="range" min="18" max="50" step="1" value={mm} onChange={e=>setMm(+e.target.value)}/></label>
        <section className="presets" aria-label="렌즈 선택">{[18,24,28,35,50].map(v=><button key={v} aria-pressed={mm===v} onClick={()=>setMm(v)}>{v} mm</button>)}</section>
        <figure className="fov"><svg viewBox="0 0 200 86" role="img" aria-label={`수평 화각 ${fov.toFixed(1)}도`}><path d={`M100 78 L${100-half} 13 L${100+half} 13 Z`} fill="currentColor" opacity=".24"/><path d={`M${100-half} 13 L100 78 L${100+half} 13`} fill="none" stroke="currentColor"/><circle cx="100" cy="78" r="4"/></svg><figcaption>수평 화각 <strong>{fov.toFixed(1)}°</strong></figcaption></figure>
      </section>
      <section className="instrument"><h2>표면 거칠기와 금속성</h2><p>거칠기를 높이면 하이라이트가 넓어집니다. 금속성을 높이면 재질의 색이 반사광에 더 강하게 나타납니다.</p>
        <figure className="sphere"><Material rough={rough} metal={metal}/></figure>
        <label>Roughness <output aria-hidden="true">{rough.toFixed(2)}</output><input aria-label="Roughness" type="range" min="0" max="1" step=".05" value={rough} onChange={e=>setRough(+e.target.value)}/></label>
        <p className="endpoints"><small>0 · Glossy</small><small>1 · Matte</small></p>
        <label>Metallic <output aria-hidden="true">{metal.toFixed(2)}</output><input aria-label="Metallic" type="range" min="0" max="1" step=".05" value={metal} onChange={e=>setMetal(+e.target.value)}/></label>
        <p className="endpoints"><small>0 · Non-metal</small><small>1 · Metal</small></p>
        <Button label="소재 설정 프롬프트 복사" onClick={()=>copy(`Use a Principled BSDF with Roughness set to ${rough.toFixed(2)} and Metallic set to ${metal.toFixed(2)}.`)}/>
        <p className="fine">속성 비교를 위한 간이 시각화입니다. 실제 Blender 렌더는 광원과 셰이더 설정에 따라 달라집니다.</p>
      </section>
    </section>
    <section className="chapter"><h2>컬러 팔레트</h2><p>색상을 누르면 HEX 코드가 복사됩니다.</p><section className="palettegrid">{palettes.map(([name,ko,colors])=><figure key={name}>
      <figcaption><strong lang="en">{name}</strong> · {ko}</figcaption><section className="swatches">{colors.split(' ').map(c=><button key={c} aria-label={'#'+c+' 복사'} onClick={()=>copy('#'+c)}><i style={{backgroundColor:'#'+c}}/>{'#'+c}</button>)}</section>
    </figure>)}</section></section>
    <section className="chapter"><h2>색온도</h2><p>왼쪽의 따뜻한 전구색에서 오른쪽의 푸른 하늘빛으로 이동합니다. 광원과 화이트 밸런스에 따라 실제 색은 달라집니다.</p>
      <figure className="kelvin"><figcaption>{['2700 K','3500 K','4500 K','5500 K','6500 K'].map(v=><small key={v}>{v}</small>)}</figcaption></figure></section>
    <section className="chapter"><h2>공간 관계</h2><p>평면도에서 짙은 면은 기준 구조, 황토색 면은 배치할 물체, 점선은 기준선 또는 간격입니다.</p>
      <section className="relations">{relations.map(([en,ko,wall,item,guide])=><figure key={en}><svg viewBox="0 0 196 105" role="img" aria-label={ko}><path d={wall} className="wall"/><path d={item} className="object"/><path d={guide} fill="none" stroke="currentColor" strokeDasharray="4 3"/></svg><figcaption><strong lang="en">{en}</strong><p>{ko}</p></figcaption></figure>)}</section></section>
    <section className="chapter"><h2>이미지 레퍼런스</h2><p>분류를 선택해 용어와 장면을 함께 비교하세요. 이 용어집을 위해 새로 생성한 예시 이미지입니다.</p>
      <section className="presets">{[1,3,5,6,8,10,11].map(i=><Button key={i} label={groups[i].ko} onClick={()=>browse(i)}/>)}</section></section>
  </>;
}
