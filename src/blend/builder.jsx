import React,{useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {List, ListItem} from '@astryxdesign/core/List';
import {Selector} from '@astryxdesign/core/Selector';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Text, Heading} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import groups from './catalog.json';
import {formula,palettes} from './reference';

const original = `Create a fully modeled, photorealistic scandinavian living room in Blender.

SPACE & DIMENSIONS
Use real-world metric dimensions: 7 m wide, 5 m long, and 2.8 m ceiling height. Create a open-plan layout with functional circulation and balanced spatial proportions.

ARCHITECTURE & FURNITURE
Model the architectural elements and appropriate furniture as separate, editable objects. Align architectural details precisely and maintain realistic furniture proportions and clearances.

MATERIALS & FINISHES
Use White oak, limewash plaster, natural limestone and linen. Apply physically based materials with accurate texture scale, realistic roughness, subtle surface imperfections, and appropriate edge bevels.

LIGHTING
Use soft diffused daylight with realistic indirect illumination, natural reflections, and physically plausible shadows.

CAMERA
Set the camera to an eye-level two-point perspective, 28mm lens. Preserve straight architectural verticals where appropriate and avoid excessive perspective distortion.

ART DIRECTION
Use refined furniture, subtle material textures, minimal decoration, and a warm neutral color palette.

RENDERING & MODELING REQUIREMENTS
Use Cycles with appropriate sampling, denoising, and AgX color management. Organize objects into logically named collections, use non-destructive modifiers where possible, avoid unintended mesh intersections, and keep all geometry and materials editable. Render a high-quality 3840 × 2160 image.`;
const cameras=[
  ['Eye-level two-point perspective','눈높이 2점 투시'],['Straight-on view','정면 구도'],
  ['Three-quarter view','사선 구도'],['Low-angle shot','낮은 시점'],['Detail shot','디테일 숏'],
  ['Orthographic top-down view','수직 평행 투영'],['Isometric view','등각 투영']
];
const defaults={room:'Living room',style:'Scandinavian',layout:'Open-plan layout',width:'7',length:'5',height:'2.8',
  architecture:'Floor-to-ceiling window',furniture:'',placement:'',materials:'White oak, limewash plaster, natural limestone and linen',
  palette:'Warm Neutral',lighting:'Diffused daylight',camera:cameras[0][0],lens:'28',engine:'Cycles',
  resolution:'3840 × 2160',direction:'Use refined furniture, subtle material textures and minimal decoration.'};
const dimensions=['width','length','height'];
const isOrtho=c=>c==='Isometric view'||c==='Orthographic top-down view';
function makePrompt(v) {
  const palette=palettes.find(p=>p[0]===v.palette);
  const projection=isOrtho(v.camera)?'Use an orthographic camera.':'Use a '+v.lens+' mm perspective lens on a 36 mm wide sensor.';
  return [
    'Create a fully modeled, photorealistic '+v.room.toLowerCase()+' in Blender in the '+v.style+' style.',
    'SPACE & DIMENSIONS\nUse real-world metric dimensions of '+v.width+' m wide by '+v.length+' m long with a '+v.height+' m ceiling. Use the following layout: '+v.layout.toLowerCase()+'. Maintain functional circulation.',
    'ARCHITECTURE & FURNITURE\nInclude this architectural feature: '+v.architecture.toLowerCase()+'. '+(v.furniture?'Include this furniture or fixture: '+v.furniture.toLowerCase()+'. ':'Furnish the space for its intended use. ')+(v.placement.trim()?v.placement.trim()+' ':'')+'Keep architectural details and furniture separate and editable. Maintain realistic proportions and clearances.',
    'MATERIALS & FINISHES\nUse '+v.materials.trim().replace(/[.!]+$/,'')+'. Apply physically based materials at real-world texture scale, add subtle imperfections and bevel exposed edges. Use the '+v.palette.toLowerCase()+' palette ('+palette[2].split(' ').map(c=>'#'+c).join(', ')+').',
    'LIGHTING\nLight the scene using '+v.lighting.toLowerCase()+', with physically plausible bounce light and contact shadows.',
    'CAMERA\nCompose the image using the following view: '+v.camera.toLowerCase()+'. '+projection,
    v.direction.trim() && 'ART DIRECTION\n'+v.direction.trim(),
    'RENDERING & MODELING REQUIREMENTS\nRender in '+v.engine+' at '+v.resolution+' using AgX color management. '+(v.engine==='Cycles'?'Choose appropriate path-tracing samples and enable denoising. ':'Adjust render samples and check shadow and reflection quality. ')+'Organize objects into named collections. Use non-destructive modifiers, avoid unintended mesh intersections and keep geometry and materials editable.'
  ].filter(Boolean).join('\n\n');
}
const layoutOptions=groups[2].terms.filter(([name])=>
  name.includes('layout') || name==='Double-height space' || name==='Sunken living room');
const rooms=[...groups[0].terms,['Bedroom','침실']];
const furniture=[['','공간에 맞게 구성'],...groups[4].terms,...groups[5].terms];
const resolutions=[['3840 × 2160'],['1920 × 1080'],['2048 × 2048'],['1080 × 1920']];
const lenses=[18,24,28,35,50].map(n=>[String(n)]);

function PromptText({text}) {
  return <VStack gap={4} lang="en">
    {text.split('\n\n').map((paragraph,index)=>{
      const [title,...lines]=paragraph.split('\n');
      return <VStack gap={1} key={index}>
        {lines.length>0 && <Text type="supporting" weight="bold" color="secondary">{title}</Text>}
        <Text as="p" className="prompt-text">{lines.length?lines.join('\n'):title}</Text>
      </VStack>;
    })}
  </VStack>;
}

export function Builder({copy,mobile,terms}) {
  const [v,set]=useState(defaults);
  const update=(key,value)=>set(prev=>({...prev,[key]:value}));
  const invalid=dimensions.some(key=>!/^([0-9]+\.?[0-9]*|\.[0-9]+)$/.test(v[key])
    || Number(v[key])<=0 || !Number.isFinite(Number(v[key])));
  const valid=!invalid && Boolean(v.materials.trim());
  const prompt=valid?makePrompt(v):'';
  const included=new Set(v.direction.split(/[,\n]/).map(word=>word.trim()));
  const additions=terms.filter(word=>!included.has(word));

  function select(key,label,options) {
    return <Selector label={label} width="100%" presentation="adaptive" hasSearch={options.length>10}
      searchPlaceholder="한글 또는 영어 검색" emptySearchText="일치하는 항목이 없습니다."
      value={v[key] || 'auto'} onChange={value=>update(key,value==='auto'?'':value)}
      options={options.map(([value,ko])=>({value:value||'auto',label:ko&&value?ko+' · '+value:ko||value}))}/>;
  }
  function textArea(key,label,placeholder='') {
    return <TextArea label={label} width="100%" value={v[key]} rows={3} placeholder={placeholder}
      onChange={value=>update(key,value)}
      status={key==='materials'&&!v.materials.trim()?{type:'error',message:'소재를 한 가지 이상 입력하세요.'}:undefined}/>;
  }
  return <VStack gap={6}>
    <Grid className="builder-grid" columns={{minWidth:420,max:2}} gap={6} align="start">
      <VStack gap={6}>
        <VStack gap={4}>
          <Heading level={2}>공간과 구조</Heading>
          {select('room','공간 유형',rooms)}
          {select('style','인테리어 스타일',groups[1].terms)}
          {select('layout','레이아웃',layoutOptions)}
          <Grid columns={{minWidth:76,max:3}} gap={2}>
            {dimensions.map((key,i)=><TextInput key={key} label={['가로','세로','높이'][i]+' (m)'}
              width="100%" inputMode="decimal" value={v[key]} onChange={value=>update(key,value)}/>)}
          </Grid>
          {invalid && <Text role="alert">가로, 세로, 높이에 각각 0보다 큰 수를 입력하세요.</Text>}
          {select('architecture','건축 요소',groups[3].terms)}
          {select('furniture','가구 · 주방 설비',furniture)}
          {textArea('placement','배치 지시 (선택 · 영문)','Place the sofa parallel to the window.')}
        </VStack>
        <Divider/>
        <VStack gap={4}>
          <Heading level={2}>소재와 분위기</Heading>
          {textArea('materials','사용할 소재 (영문)')}
          {select('palette','컬러 팔레트',palettes)}
          {select('lighting','조명',groups[10].terms.slice(0,16))}
          {textArea('direction','추가 작업 지시 (선택 · 영문)')}
          {terms.length>0 && <Button label={additions.length?'저장한 단어 '+additions.length+'개 추가':'저장한 단어 추가 완료'} size="sm"
            isDisabled={!additions.length}
            onClick={()=>update('direction',[v.direction.trim(),additions.join(', ')].filter(Boolean).join('\n'))}/>}
        </VStack>
        <Divider/>
        <VStack gap={4}>
          <Heading level={2}>카메라와 렌더링</Heading>
          {select('camera','카메라 구도',cameras)}
          {!isOrtho(v.camera)&&select('lens','초점거리 (mm)',lenses)}
          {select('engine','렌더 엔진',[['Cycles'],['EEVEE']])}
          {select('resolution','출력 해상도',resolutions)}
        </VStack>
      </VStack>
      <VStack as="aside" className="preview-column">
        <Card variant="muted" padding={mobile?4:6}>
          <VStack gap={5}>
            <HStack align="center" justify="between" gap={3} wrap="wrap">
              <Heading level={2}>생성된 프롬프트</Heading>
              <Button label="전체 프롬프트 복사" variant="primary" isDisabled={!valid} onClick={()=>copy(prompt)}/>
            </HStack>
            <Divider/>
            {valid?<VStack className="preview-scroll" tabIndex={0} role="region" aria-label="영문 프롬프트"
              style={{'--font-family-body':'var(--font-family-code)'}}>
              <PromptText text={prompt}/>
            </VStack>:<Text>치수와 소재를 입력하면 결과가 표시됩니다.</Text>}
          </VStack>
        </Card>
      </VStack>
    </Grid>
    <CollapsibleGroup type="multiple" density="spacious" hasDividers>
      <Collapsible value="formula" trigger="원문의 프롬프트 구성 순서">
        <List listStyle="decimal" edge="flush">
          {formula.map(([en,ko])=><ListItem key={en} itemKey={en} label={en} description={ko}/>)}
        </List>
      </Collapsible>
      <Collapsible value="sample" trigger="원문의 예시 프롬프트 · Scandinavian living room">
        <VStack gap={4}>
          <Text color="secondary">기본 치수와 해상도는 예시값입니다. 실제 작업 공간에 맞게 수정하세요.</Text>
          <PromptText text={original}/>
          <Button label="원문 예시 복사" onClick={()=>copy(original)}/>
        </VStack>
      </Collapsible>
    </CollapsibleGroup>
  </VStack>;
}
