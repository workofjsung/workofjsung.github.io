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
import {AlphabeticalTerms, Catalog, Frame, GroupTitle, PageTitle, Terms, mountLibrary, useCopy, useView} from './library-ui';
import {all, sections, byId, norm, rank} from './model.js';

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
function App() {
  const saved=useSavedTerms();
  const [category, setCategory] = useState(-1);
  const [subcategory, setSubcategory] = useState(-1);
  const [query, setQuery] = useState('');
  const view = useView();
  const {alpha} = view;
  const {copy,feedback} = useCopy();
  const [panel, setPanel] = useState(null);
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
  useEffect(() => {
    if (subcategory !== -1 && !filtered.length) setSubcategory(-1);
  }, [subcategory, filtered.length]);
  const title = term ? '검색 결과' : options[category+1].label;
  function choose(value, child=-1) { setCategory(value); setSubcategory(child); }
  function search(value) { setQuery(value); setSubcategory(-1); }
  function reset() { choose(-1); search(''); }
  const detail = byId.get(panel);
  const render = text => <Highlight text={text} query={term}/>;
  function actions(item) {
    return <HStack align="center" gap={0} className="row-actions">
      <IconButton label={item.en+' 설명과 사용 예시'} icon={<Icon icon={CircleHelp}/>} tooltip="설명과 사용 예시"
        variant="ghost" size="sm" onClick={()=>setPanel(item.id)}/>
      <SaveTerm saved={saved} en={item.en}/>
    </HStack>;
  }
  return <>
    <Frame navigation={{category,subcategory,options,choose}}
      intro={<PageTitle title="Visual Keywords">이미지 생성 키워드 {byId.size}개 · 카테고리 {sections.length}개<Text className="sub-count" type="inherit"> · 하위 분류 {all.length}개</Text></PageTitle>}
      actions={<SavedButton saved={saved}/>}>
      <Catalog {...{view,query,category,subcategory,reset,title}} count={count(filtered)} setQuery={search}
        quickFilters={category!==-1 && scope.length>0 &&
          <QuickFilters key={category} groups={scope} selected={subcategory} onChange={setSubcategory}/>}>
        {alpha ? <AlphabeticalTerms items={filtered.flatMap(g=>g.items)} {...{copy,view,actions,render}}/> :
          filtered.map(g=>{
            const segments = [];
            for (const item of g.items) {
              const heading = item.section;
              if (segments.at(-1)?.heading !== heading) segments.push({heading,items:[]});
              segments.at(-1).items.push(item);
            }
            return <VStack as="section" key={g.c+'-'+g.s} gap={3}>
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
          })}
      </Catalog>
    </Frame>
    {detail && <TermDialog title={detail.en} onClose={()=>setPanel(null)} feedback={feedback}>
      <Text type="supporting">{[detail.group.name,detail.group.label,detail.section].join(' / ')}</Text>
      <Text>{detail.ko} · {detail.description}</Text>
      <Heading level={3}>사용 예시</Heading><blockquote>{detail.example}</blockquote>
      <HStack wrap="wrap" gap={2}>
        <Button label="영어 단어 복사" variant="primary" size="sm" onClick={()=>copy(detail.en)}/>
        <Button label="예시 복사" variant="ghost" size="sm" onClick={()=>copy(detail.example)}/>
        <Button label={saved.terms.includes(detail.en)?'저장 취소':'저장'} size="sm" onClick={()=>saved.toggle(detail.en)}/>
      </HStack>
    </TermDialog>}
    {!panel && feedback}
  </>;
}
mountLibrary(App);
