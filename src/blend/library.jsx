// Adapted from the Astryx library page template, Copyright (c) Meta Platforms, Inc. and affiliates.
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import korean from '@astryxdesign/core/locales/ko-KR.generated.js';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Layout, LayoutHeader, LayoutContent} from '@astryxdesign/core/Layout';
import {HStack, VStack, StackItem} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Link} from '@astryxdesign/core/Link';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Selector} from '@astryxdesign/core/Selector';
import {List, ListItem} from '@astryxdesign/core/List';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
import {Badge} from '@astryxdesign/core/Badge';
import {Divider} from '@astryxdesign/core/Divider';
import {Toast} from '@astryxdesign/core/Toast';
import {Dialog} from '@astryxdesign/core/Dialog';
import {themes, defaultThemeSlug} from '../../astryx-themes.js';
import {AppIcon} from '../icons';
import groups from './catalog.json';
import {gallery, examples} from './reference';
import {Lab} from './lab';
import {Builder} from './builder';

const pages = {library:'용어 사전', lab:'비주얼 랩', builder:'프롬프트 생성기'};
const pageIcons = {library:8, lab:12, builder:10};
const currentPage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'library';
const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const categories = [
  {value:'all', label:'전체 카테고리'},
  ...groups.map((group,i)=>({value:String(i),label:group.ko,description:group.en}))
];
const highlights = [
  {index:1, title:'스타일', images:['interior']},
  {index:6, title:'소재', images:['materials-2','materials-3','materials-9']},
  {index:10, title:'조명', images:['lighting-2']}
];

function Navigation({page, mobile}) {
  const brand = <Link href="./" weight="bold" size="lg" hasUnderline={false}>Work of J Sung</Link>;
  const related = <Button label="Image Keywords" variant="ghost" size="sm" icon={<AppIcon index={0}/>} href="./prompt.html"/>;
  const tabs = <TabList aria-label="인테리어 도구" value={page} hasDivider={false}
    size={mobile?'sm':'md'} layout={mobile?'fill':'hug'} overflow="scroll" onChange={id=>{location.hash=id}}>
    {Object.entries(pages).map(([id,label])=><Tab key={id} label={label} value={id} href={'#'+id}
      icon={mobile?undefined:<AppIcon index={pageIcons[id]}/>}/>)}
  </TabList>;
  return mobile ? <VStack gap={2} width="100%">
    <HStack align="center" justify="between">{brand}{related}</HStack>{tabs}
  </VStack> : <HStack width="100%" align="center" justify="between" gap={4}>{brand}{tabs}{related}</HStack>;
}

function Highlights({browse,mobile}) {
  return <Grid columns={3} gap={mobile?2:5} aria-label="이미지로 탐색">
    {highlights.map(({index,title,images})=><ClickableCard key={index} padding={0} width="100%"
      label={title+' · '+groups[index].en} onClick={()=>browse(index)}>
      <VStack gap={0}>
        <AspectRatio ratio={mobile?1.12:2.35}>
          <section className="montage">{images.map(name=>
            <img key={name} src={'./assets/blend/'+name+'.webp'} alt=""/>)}</section>
        </AspectRatio>
        <HStack padding={mobile?2:4} align="center" justify={mobile?'center':'between'}>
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

function ImageStrip({index,terms}) {
  const plate=gallery[index];
  if (!plate) return null;
  const visible=plate[1].map((cap,i)=>({cap,i,term:groups[index].terms[i]}))
    .filter(item=>terms.includes(item.term));
  if (!visible.length) return null;
  return <Collapsible defaultIsOpen trigger={'이미지로 보기 · '+visible.length}>
    <Grid columns={{minWidth:240,max:3}} gap={5}>
      {visible.map(({cap,i,term})=><VStack as="figure" key={term[0]} gap={2}>
        <AspectRatio ratio={1.38} fit="cover" className="photo">
          <img loading="lazy" alt={cap} src={'./assets/blend/'+plate[0]+'-'+(i+1)+'.webp'}/>
        </AspectRatio>
        <VStack as="figcaption" gap={1}>
          <Text weight="semibold">{term[0]} · {term[1]}</Text>
          <Text color="secondary">{cap}</Text>
        </VStack>
      </VStack>)}
    </Grid>
  </Collapsible>;
}

function Terms({index,terms,copy}) {
  const [description,example]=examples[index];
  return <VStack gap={4} paddingBlock={3}>
    <Text>{description}</Text>
    <Section variant="muted" padding={4}><Text lang="en">{example}</Text></Section>
    <ImageStrip index={index} terms={terms}/>
    <List edge="flush" density="compact" hasDividers>
      {terms.map(([en,ko])=><ListItem key={en} itemKey={en} label={<Text weight="semibold" lang="en">{en}</Text>}
        description={ko} endContent={<IconButton label={en+' 복사'} tooltip="영문 용어 복사"
          icon={<AppIcon index={9}/>} variant="ghost" onClick={()=>copy(en)}/>}/>)}
    </List>
  </VStack>;
}

function CategoryList({results,filtered,mobile,copy}) {
  const [open,setOpen]=useState(()=>filtered?results.map(r=>String(r.index)):[]);
  return <CollapsibleGroup type="multiple" hasDividers density="spacious" value={open} onChange={setOpen}>
    {results.map(({group,index,terms})=><Collapsible value={String(index)} key={index}
      trigger={<HStack align="center" gap={mobile?2:4}>
        <Text type="supporting" hasTabularNumbers color="secondary">{String(index+1).padStart(2,'0')}</Text>
        <StackItem size="fill">
          <Grid columns={mobile?1:2} gap={mobile?1:4} align="center">
            <Text lang="en" weight="semibold">{group.en}</Text>
            <Text color="secondary" type={mobile?'supporting':'body'}>{group.ko}</Text>
          </Grid>
        </StackItem>
        <Badge label={String(terms.length)}/>
      </HStack>}>
      {open.includes(String(index)) && <Terms index={index} terms={terms} copy={copy}/>}
    </Collapsible>)}
  </CollapsibleGroup>;
}

function Glossary({copy,category,setCategory,query,setQuery,mobile}) {
  const norm=normalize(query) || query.trim();
  const results=groups.map((group,index)=>{
    const categoryMatches=normalize(group.en+' '+group.ko).includes(norm);
    const terms=group.terms.filter(([en,ko])=>categoryMatches || normalize(en+' '+ko).includes(norm));
    return {group,index,terms};
  }).filter(g=>(category==='all' || Number(category)===g.index) && g.terms.length);
  const filtered=Boolean(norm) || category!=='all';
  const count=results.reduce((sum,g)=>sum+g.terms.length,0);
  return <VStack as="section" id="terms" gap={4} aria-labelledby="terms-title">
    <HStack align="center" gap={3} wrap="wrap">
      <Heading level={2} id="terms-title">용어 사전</Heading>
      <Text color="secondary" role="status">{results.length}개 카테고리 · {count}개 용어</Text>
    </HStack>
    <Grid columns={mobile?1:2} gap={3} className="filters">
      <TextInput label="용어 검색" isLabelHidden type="search" width="100%" hasClear
        startIcon={<AppIcon index={7}/>} placeholder="한글 또는 영어 검색" value={query} onChange={setQuery}/>
      <Selector label="카테고리" isLabelHidden width="100%" value={category} onChange={setCategory}
        presentation="adaptive" options={categories}/>
    </Grid>
    {!results.length ? <VStack align="center" gap={3} paddingBlock={8}>
      <Text>일치하는 용어가 없습니다. 검색어나 카테고리를 바꿔 보세요.</Text>
      <Button label="검색 초기화" onClick={()=>{setQuery('');setCategory('all')}}/>
    </VStack> : <CategoryList key={category+'–'+norm} {...{results,filtered,mobile,copy}}/>}
  </VStack>;
}

function App() {
  const mobile=useMediaQuery('(max-width: 46rem)');
  const [page,setPage]=useState(currentPage);
  const [category,setCategory]=useState('all');
  const [query,setQuery]=useState('');
  const [notice,setNotice]=useState(0);
  const [manual,setManual]=useState('');
  const content=useRef(null);
  const termsAnchor=useRef(false);
  useEffect(()=>{
    const navigate=()=>setPage(currentPage());
    window.addEventListener('hashchange',navigate);
    return ()=>window.removeEventListener('hashchange',navigate);
  },[]);
  useEffect(()=>{
    document.title=pages[page]+' · Blender Interior Prompt Library';
    const target=termsAnchor.current?document.getElementById('terms'):content.current;
    target?.scrollIntoView({block:'start'});
    termsAnchor.current=false;
  },[page]);
  function browse(index) {
    setQuery('');
    setCategory(String(index));
    if (page==='library') requestAnimationFrame(()=>document.getElementById('terms').scrollIntoView());
    else {termsAnchor.current=true;location.hash='library'}
  }
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(Date.now());
    } catch {
      setManual(value);
    }
  }
  const pad=mobile?4:6;
  return <VStack className="atlas-frame" height="100dvh" gap={0}>
    <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();content.current.focus()}}>본문으로 이동</a>
    <Layout contentWidth="74rem" header={<LayoutHeader hasDivider padding={4}>
      <Navigation page={page} mobile={mobile}/>
    </LayoutHeader>} content={<LayoutContent role="main" padding={pad}>
      <VStack as="article" ref={content} id="main-content" tabIndex={-1} gap={8} paddingBlock={mobile?1:3}>
        <section hidden={page!=='library'}>
          <VStack gap={mobile?5:8}>
            <HStack justify="between" align="center" gap={4} wrap="wrap">
              <VStack gap={2}>
                <Heading level={1} type={mobile?'display-3':'display-1'} lang="en">Blender Interior Prompt Library</Heading>
                <Text color="secondary">인테리어 용어를 찾아보고, Blender에 사용할 영문 프롬프트를 만드세요.</Text>
              </VStack>
              <Button label="프롬프트 만들기" variant="primary" href="#builder" size="lg"/>
            </HStack>
            <Highlights mobile={mobile} browse={browse}/>
            <Glossary {...{copy,category,setCategory,query,setQuery,mobile}}/>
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
        <Divider/>
        <HStack as="footer" justify="between" gap={3} wrap="wrap">
          <Link href="./" color="secondary">Work of J Sung</Link>
          <Link href="./prompt.html" color="secondary">Image Keywords ↗</Link>
        </HStack>
      </VStack>
    </LayoutContent>}/>
    {notice>0 && <VStack className="copy-toast" role="status">
      <Toast key={notice} body="클립보드에 복사했습니다." isAutoHide autoHideDuration={2200} onDismiss={()=>setNotice(0)}/>
    </VStack>}
    <Dialog isOpen={Boolean(manual)} onOpenChange={open=>{if(!open)setManual('')}} aria-labelledby="copy-title" width="min(28rem,90vw)">
      <VStack gap={4}>
        <Heading level={2} id="copy-title">텍스트 복사</Heading>
        <TextArea label="텍스트를 선택해 복사하세요." value={manual} isReadOnly rows={6}
          onFocus={e=>e.target.select()} width="100%"/>
        <Button label="닫기" onClick={()=>setManual('')}/>
      </VStack>
    </Dialog>
  </VStack>;
}

createRoot(document.getElementById('app')).render(
  <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
    <Theme theme={themes[defaultThemeSlug]} mode="light"><App/></Theme>
  </InternationalizationProvider>
);
