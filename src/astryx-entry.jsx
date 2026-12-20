import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import korean from '@astryxdesign/core/locales/ko-KR.generated.js';
import {stoneTheme} from '@astryxdesign/theme-stone/built';
import '@astryxdesign/theme-stone/theme.css';
import '@astryxdesign/theme-stone/fonts.css';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Carousel} from '@astryxdesign/core/Carousel';
import {SaveTerm, SavedButton, TermDialog, useSavedTerms} from './saved-terms';
import {LayoutGrid, UserRound, Zap, Images, WandSparkles, Layers, Sun, Camera, CircleHelp} from 'lucide-react';
import {Catalog, Frame, GroupTitle, PageTitle, Terms, useCopy, useView} from './library-ui';
import {all, sections, byId, norm, rank} from './model.js';
import {pages, tools} from './blend/pages';
import {useModule} from './use-module';

const loadDictionary=()=>import('./blend/dictionary');
const loadGlossary=()=>import('./blend/library');
const loadLab=()=>import('./blend/lab');
const loadBuilder=()=>import('./blend/builder');

const icons = [UserRound, Zap, Images, WandSparkles, Layers, Sun, Camera];

function QuickFilters({groups, selected, onChange}) {
  const touch = useMediaQuery('(pointer: coarse)');
  const carousel = useRef(null);
  const index = groups.findIndex(g=>g.s===selected)+1;
  useEffect(()=>{carousel.current?.scrollTo(index);},[index]);
  return <Carousel label="하위 분류" gap={2} hasSnap hasButtons={!touch} handleRef={carousel}>
    <Button label="전체" variant={selected===-1?'primary':'secondary'} aria-pressed={selected===-1} onClick={()=>onChange(-1)}/>
    {groups.map(({s,label,items})=><Button key={s} label={label} aria-pressed={selected===s}
      variant={selected===s?'primary':'secondary'} onClick={()=>onChange(selected===s?-1:s)}
      endContent={<Text color={selected===s?'inherit':'secondary'} size="sm" hasTabularNumbers>{items.length}</Text>}/>)}
  </Carousel>;
}

function Highlight({text, query}) {
  const key = norm(query);
  if (!key) return text;
  const indexes = [];
  let flattened = '';
  for (let i = 0; i < text.length; i++) {
    const character = norm(text[i]);
    if (character) { indexes.push(i); flattened += character; }
  }
  const parts = [];
  let start = flattened.indexOf(key), end = 0;
  while (start >= 0) {
    parts.push(text.slice(end, indexes[start]));
    end = indexes[start + key.length - 1] + 1;
    parts.push(<mark key={start}>{text.slice(indexes[start], end)}</mark>);
    start = flattened.indexOf(key, start + key.length);
  }
  parts.push(text.slice(end));
  return parts;
}
function useKeywords(query,category,subcategory) {
  const term = query.trim(), key = norm(term) || term.toLowerCase();
  const groups = useMemo(() => all.map(g => {
    const items = g.items.map(a => ({...a, score: rank(a, g, key)})).filter(a => a.score < 4);
    const parts = new Map();
    for (const item of items) { if (!parts.has(item.section)) parts.set(item.section, []); parts.get(item.section).push(item); }
    return {...g, items: [...parts.values()].map(p => p.sort((a,b) => a.score-b.score)).sort((a,b) => a[0].score-b[0].score).flat()};
  }).filter(g => g.items.length).sort((a,b) => a.items[0].score-b.items[0].score), [key]);
  const count = entries => entries.reduce((sum,g) => sum + g.items.length, 0);
  const scope = groups.filter(g => category === -1 || g.c === category);
  const filtered = scope.filter(g => subcategory === -1 || g.s === subcategory);
  const options = [{value:-1, label:'전체 보기', n:count(groups), icon:LayoutGrid},
    ...sections.map(([label],i)=>{
      const matching = groups.filter(g=>g.c===i);
      return {value:i,label,n:count(matching),icon:icons[i],
        items:matching.map(g=>({value:g.s,label:g.label,n:g.items.length}))};
    })];
  return {category,options,scope,filtered,term,count:count(filtered)};
}

function KeywordResults({matches,limit,...props}) {
  const {category,filtered,term}=matches;
  let remaining=limit;
  return filtered.map(group=>{
    if (remaining<=0) return null;
    const size=Math.min(remaining,group.items.length);
    remaining-=size;
    return <KeywordGroup key={group.c+'-'+group.s} {...{group,size,category,term,...props}}/>;
  });
}

// Appending a batch should only render the new rows and any partially shown group.
const KeywordGroup=React.memo(function KeywordGroup({group:g,size,category,term,view,saved,copy,setPanel}) {
  const render = text => <Highlight text={text} query={term}/>;
  function actions(item) {
    return <HStack align="center" gap={0} className="row-actions">
      <IconButton label={item.en+' 설명과 사용 예시'} icon={<Icon icon={CircleHelp}/>} tooltip="설명과 사용 예시"
        variant="ghost" size="sm" onClick={()=>setPanel(item.id)}/>
      <SaveTerm saved={saved} en={item.en}/>
    </HStack>;
  }
  const segments = [];
  for (const item of g.items.slice(0,size)) {
    const heading = item.section;
    if (segments.at(-1)?.heading !== heading) segments.push({heading,items:[]});
    segments.at(-1).items.push(item);
  }
  return <VStack as="section" gap={3}>
    <GroupTitle count={g.items.length}>
      <Highlight text={(category===-1 ? g.name+' / ' : '')+g.label} query={term}/>
    </GroupTitle>
    {segments.map(({heading,items})=><VStack gap={1} key={heading}>
      <HStack align="center" gap={3} className="subheading">
        <Heading level={4} color="secondary"><Highlight text={heading} query={term}/></Heading>
      </HStack>
      <Terms {...{items,copy,view,actions,render}}/>
    </VStack>)}
  </VStack>;
});

// A single address, with one history entry per view. Old links can still
// request a specific view by fragment, including the two Blender tools.
function currentPage() {
  const name=location.hash.slice(1) || history.state?.libraryPage;
  return Object.hasOwn(pages,name) ? name : 'visual';
}
history.scrollRestoration='manual';
function usePage() {
  const [page,setPage]=useState(currentPage);
  useEffect(()=>{
    function sync() {
      const next=currentPage();
      history.replaceState({libraryPage:next},'',location.pathname+location.search);
      setPage(next);
    }
    sync();
    window.addEventListener('popstate',sync);
    window.addEventListener('hashchange',sync);
    return ()=>{
      window.removeEventListener('popstate',sync);
      window.removeEventListener('hashchange',sync);
    };
  },[]);
  useEffect(()=>{document.title=pages[page]+' · Prompt Library';},[page]);
  return page;
}

function LoadStatus({error}) {
  return error ? <VStack gap={2} role="alert">
    <Text>목록이나 도구를 불러오지 못했습니다.</Text>
    <Button label="새로고침" onClick={()=>location.reload()}/>
  </VStack> : <Text role="status" color="secondary">불러오는 중…</Text>;
}

function App() {
  const page=usePage();
  const visual=page==='visual';
  const catalog=visual || page==='blender';
  const mobile=useMediaQuery('(max-width: 46rem)');
  const saved=useSavedTerms();
  const view=useView();
  const {copy,feedback}=useCopy();
  const [panel,setPanel]=useState(null);
  const detail=byId.get(panel);
  useEffect(()=>setPanel(null),[page]);
  const [keywordCategory,setKeywordCategory]=useState(-1);
  const [subcategory,setSubcategory]=useState(-1);
  const [blendCategory,setBlendCategory]=useState(-1);
  const [keywordQuery,setKeywordQuery]=useState('');
  const [blendQuery,setBlendQuery]=useState('');
  const category=visual?keywordCategory:blendCategory;
  const query=visual?keywordQuery:blendQuery;
  const globalSearch=catalog && category===-1 && Boolean(query.trim());
  const keywords=useKeywords(visual || globalSearch ? query : '',visual?category:-1,visual?subcategory:-1);
  const blenderQuery=page==='blender' || globalSearch ? query : '';
  const historyRef=useRef({});
  const needsDictionary=!visual || globalSearch;
  const dictionary=useModule(loadDictionary,needsDictionary);
  const blender=useMemo(()=>needsDictionary && dictionary.module
    ? dictionary.module.matchGlossary(blenderQuery,visual?-1:category)
    : null,[needsDictionary,dictionary.module,blenderQuery,category,visual]);
  const glossary=useModule(loadGlossary,page==='blender' || (globalSearch && blender?.count>0));
  const lab=useModule(loadLab,page==='lab');
  const builder=useModule(loadBuilder,page==='builder');
  const Glossary=glossary.module?.Glossary;
  const Lab=lab.module?.Lab;
  const Builder=builder.module?.Builder;
  const pending=needsDictionary && !blender ? <LoadStatus error={dictionary.error}/>
    : blender?.count && !Glossary ? <LoadStatus error={glossary.error}/> : null;
  function choose(value,child=-1) {
    if (visual) {
      setKeywordCategory(value);
      setSubcategory(child);
    } else if (catalog) {
      setBlendCategory(value);
    } else {
      browse(value);
    }
  }
  function search(value) {
    if (visual) {
      setKeywordQuery(value);
      setSubcategory(-1);
    } else setBlendQuery(value);
  }
  function browse(index) {
    setBlendQuery('');
    setBlendCategory(index);
    if (page!=='blender') location.hash='blender';
  }
  const intro=visual ?
    <PageTitle title="Visual Keywords">이미지 생성 키워드 {byId.size}개 · 카테고리 {sections.length}개<Text className="sub-count" type="inherit"> · 하위 분류 {all.length}개</Text></PageTitle>
    : dictionary.module?.blenderIntro[page];
  const navigation=visual ? {category,subcategory,options:keywords.options,choose}
    : {tools,title:pages.blender,category,options:blender?.options ?? [],choose};
  const title=globalSearch?'통합 검색 결과':query.trim()?'검색 결과':navigation.options[category+1]?.label;
  const blendCount=blender?.count ?? 0;
  const count=globalSearch?keywords.count+blendCount:visual?keywords.count:blendCount;
  function results(limit) {
    const keywordLimit=visual ? limit : limit-blendCount;
    const blendLimit=visual ? limit-keywords.count : limit;
    const keywordRows=keywords.count>0 && keywordLimit>0 && <>
      {globalSearch && <Heading level={2}>Visual Keywords · {keywords.count}</Heading>}
      <KeywordResults matches={keywords} limit={keywordLimit} {...{view,saved,copy,setPanel}}/>
    </>;
    const blenderRows=Glossary && blendCount>0 && blendLimit>0 && <>
      {globalSearch && <Heading level={2}>Blender · {blendCount}</Heading>}
      <Glossary matches={blender} limit={blendLimit} {...{saved,view,copy,mobile,category,browse}}/>
    </>;
    return <>
      {visual?keywordRows:blenderRows}
      {globalSearch && (visual?blenderRows:keywordRows)}
      {pending}
    </>;
  }
  return <>
    {(!visual || (globalSearch && blendCount>0)) && <link rel="stylesheet" href="../assets/blend/atlas.css?v=spa1"/>}
    <Frame {...{page,navigation,intro}} scrollContext={catalog?JSON.stringify([category,query,visual?subcategory:-1]):page} actions={<SavedButton saved={saved}/>}>
      {catalog && <Catalog key={page} {...{page,historyRef,pending,view,query,category,title,count}} setQuery={search}
        subcategory={visual?subcategory:-1} reset={()=>{choose(-1); search('');}}
        quickFilters={visual && category!==-1 && keywords.scope.length>0 &&
          <QuickFilters key={category} groups={keywords.scope} selected={subcategory} onChange={setSubcategory}/>}>
        {results}
      </Catalog>}
      {Lab ? <section hidden={page!=='lab'}><Lab {...{copy,browse,mobile}}/></section>
        : page==='lab' && <LoadStatus error={lab.error}/>}
      {Builder ? <section hidden={page!=='builder'}><Builder {...{copy,mobile}} terms={saved.terms}/></section>
        : page==='builder' && <LoadStatus error={builder.error}/>}
    </Frame>
    {detail && <TermDialog title={detail.en} onClose={()=>setPanel(null)} feedback={feedback}>
      <Text type="supporting">{[detail.group.name,detail.group.label,detail.section].join(' / ')}</Text>
      <Text>{detail.ko} · {detail.description}</Text>
      <Heading level={3}>사용 예시</Heading><blockquote>{detail.example}</blockquote>
      <HStack wrap="wrap" gap={2}>
        <Button label="영어 단어 복사" variant="primary" size="sm" onClick={()=>copy(detail.en)}/>
        <Button label="예시 복사" variant="ghost" size="sm" onClick={()=>copy(detail.example)}/>
        <SaveTerm saved={saved} en={detail.en}/>
      </HStack>
    </TermDialog>}
    {!panel && feedback}
  </>;
}
function mountLibrary(App) {
  createRoot(document.getElementById('app')).render(
    <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
      <Theme theme={stoneTheme} mode="light"><App/></Theme>
    </InternationalizationProvider>
  );
}

mountLibrary(App);
