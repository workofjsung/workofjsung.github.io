import React,{useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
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
export function Builder({copy}){
  const [v,set]=useState(defaults);
  const update=(k,value)=>set(old=>({...old,[k]:value}));
  const invalid=dimensions.some(k=>!(Number(v[k])>0) || !Number.isFinite(Number(v[k])));
  const valid=!invalid && Boolean(v.materials.trim());
  const prompt=valid?makePrompt(v):'';
  function select(key,label,options){
    return <label>{label}<select value={v[key]} onChange={e=>update(key,e.target.value)}>{options.map(([value,ko])=><option key={value} value={value}>{ko?ko+(value?' · '+value:''):value}</option>)}</select></label>;
  }
  function textArea(key,label,placeholder=''){
    return <label>{label}<textarea value={v[key]} rows="2" placeholder={placeholder} onChange={e=>update(key,e.target.value)}/></label>;
  }
  return <>
    <header className="pagehead"><p className="kicker" lang="en">Prompt builder</p><h1>프롬프트 생성기</h1><p>장면의 조건을 고르면 영문 작업 지시가 바로 갱신됩니다. 직접 작성하는 항목은 영어로 입력하세요.</p></header>
    <section className="builder"><section className="controls">
      <fieldset><legend>공간과 구조</legend>
        {select('room','공간 유형',[...groups[0].terms,['Bedroom','침실']])}{select('style','인테리어 스타일',groups[1].terms)}
        {select('layout','레이아웃',groups[2].terms.filter(([en])=>en.includes('layout')||en==='Double-height space'||en==='Sunken living room'))}
        <section className="dimensions">{dimensions.map((key,i)=><label key={key}>{['가로','세로','높이'][i]} (m)<input type="number" min="0.001" step="any" required value={v[key]} onChange={e=>update(key,e.target.value)}/></label>)}</section>
        {invalid&&<p role="alert">가로, 세로, 높이에 각각 0보다 큰 수를 입력하세요.</p>}
        {select('architecture','건축 요소',groups[3].terms)}
        {select('furniture','가구 · 주방 설비',[['','공간에 맞게 구성'],...groups[4].terms,...groups[5].terms])}
        {textArea('placement','배치 지시 (선택 · 영문)','Place the sofa parallel to the window.')}
      </fieldset>
      <fieldset><legend>소재와 분위기</legend>{textArea('materials','사용할 소재 (영문)')}
        {!v.materials.trim()&&<p role="alert">소재를 한 가지 이상 입력하세요.</p>}
        {select('palette','컬러 팔레트',palettes)}{select('lighting','조명',groups[10].terms.slice(0,16))}
        {textArea('direction','추가 작업 지시 (선택 · 영문)')}</fieldset>
      <fieldset><legend>카메라와 렌더링</legend>{select('camera','카메라 구도',cameras)}
        {!isOrtho(v.camera)&&select('lens','초점거리 (mm)',[18,24,28,35,50].map(n=>[String(n)]))}
        {select('engine','렌더 엔진',[['Cycles'],['EEVEE']])}{select('resolution','출력 해상도',[['3840 × 2160'],['1920 × 1080'],['2048 × 2048'],['1080 × 1920']])}
      </fieldset>
    </section>
    <aside className="output"><p className="kicker" lang="en">English / Blender</p><h2>생성된 프롬프트</h2>
      <Button label="전체 프롬프트 복사" variant="primary" isDisabled={!valid} onClick={()=>copy(prompt)}/>
      {valid?<pre lang="en" tabIndex="0">{prompt}</pre>:<p>치수와 소재를 입력하면 결과가 표시됩니다.</p>}
    </aside></section>
    <details className="notes"><summary>원문의 프롬프트 구성 순서</summary><ol>{formula.map(([en,ko])=><li key={en}><strong lang="en">{en}</strong> · {ko}</li>)}</ol></details>
    <details className="notes"><summary>원문의 예시 프롬프트 · Scandinavian living room</summary><p>기본 치수와 해상도는 예시값입니다. 실제 작업 공간에 맞게 수정하세요.</p><pre lang="en">{original}</pre><Button label="원문 예시 복사" onClick={()=>copy(original)}/></details>
  </>;
}
