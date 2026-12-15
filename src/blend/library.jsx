// Adapted from the Astryx library page template, Copyright (c) Meta Platforms, Inc. and affiliates.
import React, {useEffect, useState} from 'react';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Grid} from '@astryxdesign/core/Grid';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
import {LayoutGrid, House, Armchair, PanelsTopLeft, Columns3, Sofa, CookingPot, Layers, Scan,
  Grid2X2, Palette, Sun, Camera, Box, Aperture, Move, Pencil, Copy, SlidersHorizontal,
  WandSparkles, BookOpen} from 'lucide-react';
import {AlphabeticalTerms, Catalog, Frame, GroupTitle, PageTitle, Terms, mountLibrary, useCopy, useView} from '../library-ui';
import groups from './catalog.json';
import {gallery, examples} from './reference';
import {Lab} from './lab';
import {Builder} from './builder';

const pages = {library:'용어 사전', lab:'비주얼 랩', builder:'프롬프트 생성기'};
const currentPage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'library';
const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const icons = [House,Armchair,PanelsTopLeft,Columns3,Sofa,CookingPot,Layers,Scan,
  Grid2X2,Palette,Sun,Camera,Box,Aperture,Move,Pencil];
const total = groups.reduce((sum,g)=>sum+g.terms.length,0);
const highlights = [
  {index:1, title:'스타일', images:['interior']},
  {index:6, title:'소재', images:['materials-2','materials-3','materials-9']},
  {index:10, title:'조명', images:['lighting-2']}
];

function Highlights({browse,mobile}) {
  return <Grid columns={3} gap={mobile?2:5} aria-label="이미지로 탐색">
    {highlights.map(({index,title,images})=><ClickableCard key={index} padding={0} width="100%"
      label={title+' · '+groups[index].en} onClick={()=>browse(index)}>
      <VStack gap={0}>
        <AspectRatio ratio={mobile?1.4:3.2}>
          <section className="montage">{images.map(name=>
            <img key={name} src={'./assets/blend/'+name+'.webp'} alt=""/>)}</section>
        </AspectRatio>
        <HStack padding={mobile?2:3} align="center" justify={mobile?'center':'between'}>
          <HStack gap={2} align="center">
            <Text weight="semibold">{title}</Text>
            {!mobile && <Text color="secondary" lang="en">{groups[index].en}</Text>}
          </HStack>
          {!mobile && <Text color="secondary" aria-hidden="true">↗</Text>}
        </HStack>
      </VStack>
    </ClickableCard>)}
  </Grid>;
}

function ImageStrip({index,terms,expanded}) {
  const plate=gallery[index];
  if (!plate) return null;
  const visible=plate[1].map((cap,i)=>({cap,i,term:groups[index].terms[i]}))
    .filter(item=>terms.includes(item.term));
  if (!visible.length) return null;
  return <Collapsible defaultIsOpen={expanded} trigger={'이미지로 보기 · '+visible.length}>
    <Carousel hasSnap gap={4} label={groups[index].ko+' 이미지 비교'}>
      {visible.map(({cap,i,term})=><VStack as="figure" key={term[0]} gap={2} width="min(16rem, 70vw)">
        <AspectRatio ratio={1.38} fit="cover" className="photo">
          <img loading="lazy" alt={cap} src={'./assets/blend/'+plate[0]+'-'+(i+1)+'.webp'}/>
        </AspectRatio>
        <VStack as="figcaption" gap={1}>
          <Text weight="semibold">{term[0]} · {term[1]}</Text>
          <Text color="secondary">{cap}</Text>
        </VStack>
      </VStack>)}
    </Carousel>
  </Collapsible>;
}

function matchGlossary(query,category) {
  const norm=normalize(query) || query.trim();
  const matches=groups.map((group,index)=>{
    const categoryMatches=normalize(group.en+' '+group.ko).includes(norm);
    const terms=group.terms.filter(([en,ko])=>categoryMatches || normalize(en+' '+ko).includes(norm));
    const items=terms.map(([en,ko])=>({id:index+'-'+en,en,ko,index}));
    return {group,index,terms,items};
  });
  const results=matches.filter(g=>(category===-1 || category===g.index) && g.items.length);
  const count=rows=>rows.reduce((sum,g)=>sum+g.items.length,0);
  const options=[{value:-1,label:'전체 보기',icon:LayoutGrid,n:count(matches)},
    ...matches.map(({group,index,items})=>({value:index,label:group.ko,icon:icons[index],n:items.length}))];
  const title=norm?'검색 결과':options[category+1].label;
  return {results,options,title,count:count(results),norm};
}

function Glossary({matches,view,copy,mobile,category,choose,query,setQuery,active,browse}) {
  const {results,title,count,norm}=matches;
  function actions(item) {
    return <HStack className="row-actions" align="center" gap={1}>
      {view.alpha && <Button label={groups[item.index].ko} tooltip={groups[item.index].ko} isIconOnly={mobile} icon={mobile?<Icon icon={icons[item.index]}/>:undefined} size="sm" variant="ghost"
        onClick={()=>browse(item.index)}/>}
      <IconButton label={item.en+' 영어 복사'} tooltip="영문 용어 복사" icon={<Icon icon={Copy}/>}
        variant="ghost" size="sm" onClick={()=>copy(item.en)}/>
    </HStack>;
  }
  return <Catalog {...{view,query,setQuery,category,title,active,count}}
    reset={()=>{setQuery('');choose(-1);}}>
    {!norm && category===-1 && !view.alpha && <Highlights mobile={mobile} browse={browse}/>}
    {view.alpha ? <AlphabeticalTerms items={results.flatMap(g=>g.items)} {...{copy,view,actions}}/> :
      results.map(({group,index,items,terms})=>
        <VStack as="section" key={index} gap={3}>
          <GroupTitle count={items.length}>{group.ko} / {group.en}</GroupTitle>
          <ImageStrip key={category+'-'+Boolean(norm)} index={index} terms={terms} expanded={category!==-1 || Boolean(norm)}/>
          <Terms {...{items,copy,view,actions}}/>
          <Collapsible trigger="설명과 사용 예시" defaultIsOpen={false}>
            <VStack gap={3}>
              <Text>{examples[index][0]}</Text>
              <Section variant="muted" padding={4}>
                <HStack align="center" justify="between" gap={2}>
                  <Text lang="en">{examples[index][1]}</Text>
                  <IconButton label={group.ko+' 예시 복사'} icon={<Icon icon={Copy}/>} onClick={()=>copy(examples[index][1])}/>
                </HStack>
              </Section>
            </VStack>
          </Collapsible>
        </VStack>)}
  </Catalog>;
}

function App() {
  const mobile=useMediaQuery('(max-width: 46rem)');
  const narrow=useMediaQuery('(max-width: 23rem)');
  const [page,setPage]=useState(currentPage);
  const [category,choose]=useState(-1);
  const [query,setQuery]=useState('');
  const {copy,feedback}=useCopy();
  const matches=matchGlossary(query,category);
  function navigateCategory(value) {
    choose(value);
    if (page!=='library') location.hash='library';
  }
  const view=useView();
  useEffect(()=>{
    const navigate=()=>setPage(currentPage());
    window.addEventListener('hashchange',navigate);
    return ()=>window.removeEventListener('hashchange',navigate);
  },[]);
  useEffect(()=>{document.title=pages[page]+' · Blender Interior · Prompt Library';},[page]);
  function browse(index) {
    view.setAlpha(false);
    setQuery('');
    navigateCategory(index);
  }
  const intro={
    library:<PageTitle title="Blender Interior">인테리어 용어 {total}개 · 카테고리 {groups.length}개</PageTitle>,
    lab:<PageTitle title="비주얼 랩">렌즈와 표면 속성을 바꿔 보고, 장면에 쓸 색과 배치 관계를 고르세요.</PageTitle>,
    builder:<PageTitle title="프롬프트 생성기">설정을 바꾸면 영문 프롬프트가 갱신됩니다. 소재와 추가 작업 지시는 영어로 입력하세요.</PageTitle>
  };
  const actions=<HStack align="center" gap={2}>
    {Object.entries(pages).filter(([id])=>id!==page).map(([id,label])=>
      <Button key={id} label={label} href={'#'+id} size="md"
        variant={id==='builder'?'primary':'secondary'}
        icon={narrow?undefined:<Icon icon={{library:BookOpen,lab:SlidersHorizontal,builder:WandSparkles}[id]}/>}/>)}
  </HStack>;
  return <>
    <Frame blender page={page} intro={intro[page]} actions={actions}
      navigation={{category,options:matches.options,choose:navigateCategory}}>
      <section hidden={page!=='library'}>
        <VStack gap={4}>
          <Glossary {...{matches,view,copy,mobile,category,choose,query,setQuery,browse}} active={page==='library'}/>
          <Collapsible defaultIsOpen={false} trigger="이 용어집을 활용하는 방법">
            <VStack gap={3}>
              <Text>Blender에서 거실, 주방, 침실을 자연어로 제작할 때는 공간 구조, 가구 배치, 건축 요소, 소재, 조명, 카메라, 모델링 및 렌더링 용어를 함께 사용하세요. 추상적인 감성 표현에 물리적인 형태와 공간의 관계를 더하면 지시가 구체적이 됩니다.</Text>
              <Text>Blender와 MCP를 연동할 때는 Spatial Layout, Architectural Elements, Geometry &amp; Modeling, Object Placement &amp; Relationships를 먼저 참고하세요. 실제 치수, 구조, 오브젝트 사이의 관계와 이후 편집 가능성까지 지정할 수 있습니다.</Text>
            </VStack>
          </Collapsible>
        </VStack>
      </section>
      <section hidden={page!=='lab'}><Lab copy={copy} browse={browse} mobile={mobile}/></section>
      <section hidden={page!=='builder'}><Builder copy={copy} mobile={mobile}/></section>
    </Frame>
    {feedback}
  </>;
}

mountLibrary(App);
