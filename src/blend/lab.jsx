import React, {useEffect,useRef,useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Slider} from '@astryxdesign/core/Slider';
import {Heading, Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Stack';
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
function Property({label,value,onChange,from,to}) {
  return <VStack gap={1}>
    <Slider label={label} value={value} min={0} max={1} step={0.05} width="100%"
      valueDisplay="text" formatValue={n=>n.toFixed(2)} onChange={onChange}/>
    <HStack justify="between">
      <Text type="supporting" color="secondary">0 · {from}</Text>
      <Text type="supporting" color="secondary">1 · {to}</Text>
    </HStack>
  </VStack>;
}

export function Lab({copy,browse,mobile}) {
  const [mm,setMm]=useState(28);
  const [rough,setRough]=useState(0.35);
  const [metal,setMetal]=useState(0);
  const fov=2*Math.atan(18/mm)*180/Math.PI;
  const half=65*18/mm;
  const padding=mobile?4:6;
  return <VStack gap={6}>
    <VStack gap={2}>
      <Heading level={1} type={mobile?'display-3':'display-2'}>비주얼 랩</Heading>
      <Text color="secondary">렌즈와 표면 속성을 바꿔 보고, 장면에 쓸 색과 배치 관계를 고르세요.</Text>
    </VStack>
    <Grid columns={{minWidth:410,max:2}} gap={5}>
      <Card padding={padding}>
        <VStack gap={4}>
          <Heading level={2}>렌즈와 화각</Heading>
          <Text color="secondary">같은 위치에서 초점거리만 바꿉니다. 36 mm 센서 폭을 기준으로 수평 화각을 계산합니다.</Text>
          <figure className="lens">
            <img alt="고정된 거실 시점의 초점거리별 프레임 비교" src="./assets/blend/interior.webp" style={{transform:'scale('+mm/18+')'}}/>
          </figure>
          <Slider label="초점거리" min={18} max={50} step={1} value={mm} width="100%" valueDisplay="text"
            formatValue={n=>n+' mm'} onChange={setMm}/>
          <HStack gap={1} wrap="wrap" aria-label="렌즈 선택">
            {[18,24,28,35,50].map(v=><Button key={v} label={v+' mm'} aria-pressed={mm===v}
              size="sm" variant={mm===v?'primary':'secondary'} onClick={()=>setMm(v)}/>)}
          </HStack>
          <HStack align="center" justify="center" gap={4}>
            <svg className="fov" viewBox="0 0 200 86" role="img" aria-label={`수평 화각 ${fov.toFixed(1)}도`}>
              <path d={`M100 78 L${100-half} 13 L${100+half} 13 Z`} fill="currentColor" opacity=".24"/>
              <path d={`M${100-half} 13 L100 78 L${100+half} 13`} fill="none" stroke="currentColor"/>
              <circle cx="100" cy="78" r="4"/>
            </svg>
            <VStack gap={1} role="status">
              <Text color="secondary" type="supporting">수평 화각</Text>
              <Text size="xl" weight="semibold" hasTabularNumbers>{fov.toFixed(1)}°</Text>
            </VStack>
          </HStack>
        </VStack>
      </Card>
      <Card padding={padding}>
        <VStack gap={4}>
          <Heading level={2}>표면 거칠기와 금속성</Heading>
          <Text color="secondary">거칠기는 반사광의 퍼짐을, 금속성은 반사광에 비치는 재질의 색을 바꿉니다.</Text>
          <figure className="sphere"><Material rough={rough} metal={metal}/></figure>
          <Property label="Roughness" value={rough} onChange={setRough} from="Glossy" to="Matte"/>
          <Property label="Metallic" value={metal} onChange={setMetal} from="Non-metal" to="Metal"/>
          <Button label="소재 설정 프롬프트 복사" onClick={()=>copy(`Use a Principled BSDF with Roughness set to ${rough.toFixed(2)} and Metallic set to ${metal.toFixed(2)}.`)}/>
          <Text type="supporting" color="secondary">속성 비교를 위한 간이 시각화입니다. 실제 Blender 렌더는 광원과 셰이더 설정에 따라 달라집니다.</Text>
        </VStack>
      </Card>
    </Grid>
    <Divider/>
    <VStack gap={3}>
      <Heading level={2}>컬러 팔레트</Heading>
      <Text color="secondary">색상을 누르면 HEX 코드가 복사됩니다.</Text>
      <Grid columns={{minWidth:400,max:2}} gap={6}>
        {palettes.map(([name,ko,colors])=><VStack as="figure" key={name} gap={2}>
          <HStack as="figcaption" gap={2} align="center" wrap="wrap">
            <Text lang="en" weight="semibold">{name}</Text><Text color="secondary">{ko}</Text>
          </HStack>
          <Grid columns={5} gap={0} className="swatches">
            {colors.split(' ').map(c=><button key={c} aria-label={'#'+c+' 복사'} onClick={()=>copy('#'+c)}>
              <i style={{backgroundColor:'#'+c}}/>{'#'+c}
            </button>)}
          </Grid>
        </VStack>)}
      </Grid>
    </VStack>
    <Divider/>
    <VStack gap={3}>
      <Heading level={2}>색온도</Heading>
      <Text color="secondary">왼쪽의 따뜻한 전구색에서 오른쪽의 푸른 하늘빛으로 이동합니다. 광원과 화이트 밸런스에 따라 실제 색은 달라집니다.</Text>
      <VStack as="figure" className="kelvin" gap={2}>
        <HStack as="figcaption" justify="between">
          {['2700 K','3500 K','4500 K','5500 K','6500 K'].map(v=><Text type="supporting" key={v}>{v}</Text>)}
        </HStack>
      </VStack>
    </VStack>
    <Divider/>
    <VStack gap={3}>
      <Heading level={2}>공간 관계</Heading>
      <Text color="secondary">평면도에서 짙은 면은 기준 구조, 황토색 면은 배치할 물체, 점선은 기준선 또는 간격입니다.</Text>
      <Grid columns={{minWidth:250,max:3}} gap={5}>
        {relations.map(([en,ko,wall,item,guide])=><VStack as="figure" key={en} gap={2}>
          <svg className="diagram" viewBox="0 0 196 105" role="img" aria-label={ko}>
            <path d={wall} className="wall"/><path d={item} className="object"/>
            <path d={guide} fill="none" stroke="currentColor" strokeDasharray="4 3"/>
          </svg>
          <VStack as="figcaption" gap={1}>
            <Text lang="en" weight="semibold">{en}</Text><Text color="secondary">{ko}</Text>
          </VStack>
        </VStack>)}
      </Grid>
    </VStack>
    <Divider/>
    <VStack gap={3}>
      <Heading level={2}>이미지 레퍼런스</Heading>
      <Text color="secondary">분류를 선택해 용어와 장면을 함께 비교하세요. 이 용어집을 위해 새로 생성한 예시 이미지입니다.</Text>
      <HStack gap={2} wrap="wrap">
        {[1,3,5,6,8,10,11].map(i=><Button key={i} label={groups[i].ko} onClick={()=>browse(i)}/>)}
      </HStack>
    </VStack>
  </VStack>;
}
