import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Dialog} from '@astryxdesign/core/Dialog';
import {List, ListItem} from '@astryxdesign/core/List';
import {LayoutGrid, UserRound, Zap, Images, WandSparkles, Layers, Sun, Camera, Bookmark,
  CircleHelp, Check, Plus, ListPlus} from 'lucide-react';
import {AlphabeticalTerms, Catalog, Frame, GroupTitle, PageTitle, Terms, mountLibrary, read, save, useCopy, useView} from './library-ui';
import {all, sections, byId, restoreIds, norm, rank} from './model.js';

const icons = [UserRound, Zap, Images, WandSparkles, Layers, Sun, Camera];

function Subcategories({compact, groups, selected, onChange}) {
  const list = useRef(null);
  useLayoutEffect(() => {
    // Reveal the new branch inside the sidebar without scrolling the results.
    const branch = list.current;
    const sidebar = branch?.closest('aside');
    if (!sidebar) return;
    const parent = branch.previousElementSibling;
    const top = sidebar.getBoundingClientRect().top;
    const overflow = branch.getBoundingClientRect().bottom - top - sidebar.clientHeight;
    if (overflow > 0) sidebar.scrollTop += Math.min(overflow, parent.getBoundingClientRect().top - top);
  }, [compact]);
  const buttons = groups.map(({s,label,items})=>
    <Button key={s} label={label} aria-pressed={selected===s} size={compact?'md':'sm'}
      variant={selected===s?'primary':compact?'secondary':'ghost'}
      endContent={<Text color={selected===s?'inherit':'secondary'} size="sm" hasTabularNumbers>{items.length}</Text>}
      onClick={()=>onChange(selected===s?-1:s)}/>);
  if (compact) return <Carousel label="하위 분류" gap={2} hasSnap>
    <Button label="전체" variant={selected===-1?'primary':'secondary'} aria-pressed={selected===-1} onClick={()=>onChange(-1)}/>
    {buttons}
  </Carousel>;
  return <VStack ref={list} role="group" aria-label="하위 분류" className="subcategories" gap={1} paddingInlineStart={3}>
    {buttons}
  </VStack>;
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
  const [category, setCategory] = useState(-1);
  const [subcategory, setSubcategory] = useState(-1);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState(false);
  const [book, setBook] = useState(() => new Set(restoreIds(read('mj-library-v1', []))));
  const [promptIds, setPromptIds] = useState(() => {
    return restoreIds(read('ik-prompt', []));
  });
  const view = useView();
  const {alpha} = view;
  const {copy,feedback} = useCopy();
  const [panel, setPanel] = useState(null);
  const dragged = useRef(null);
  const term = query.trim(), key = norm(term) || term.toLowerCase();
  const groups = useMemo(() => all.map(g => {
    const items = g.items.filter(a => !favorites || book.has(a.id)).map(a => ({...a, score: rank(a, g, key)})).filter(a => a.score < 4);
    const parts = new Map();
    for (const item of items) { if (!parts.has(item.section)) parts.set(item.section, []); parts.get(item.section).push(item); }
    return {...g, items: [...parts.values()].map(p => p.sort((a,b) => a.score-b.score)).sort((a,b) => a[0].score-b[0].score).flat()};
  }).filter(g => g.items.length).sort((a,b) => a.items[0].score-b.items[0].score), [favorites, book, key]);
  const count = entries => entries.reduce((sum,g) => sum + g.items.length, 0);
  const scope = groups.filter(g => category === -1 || g.c === category);
  const filtered = scope.filter(g => subcategory === -1 || g.s === subcategory);
  const options = [{value:-1, label:'전체 보기', n:count(groups), icon:LayoutGrid},
    ...sections.map(([label],i)=>({value:i,label,n:count(groups.filter(g=>g.c===i)),icon:icons[i]}))];
  useEffect(() => {
    if (subcategory !== -1 && !filtered.length) setSubcategory(-1);
  }, [subcategory, filtered.length]);
  const title = term ? '검색 결과' : favorites ? '저장됨' : options[category+1].label;
  useEffect(() => { save('ik-prompt', promptIds); }, [promptIds]);
  function choose(value) { setCategory(value); setSubcategory(-1); }
  function search(value) { setQuery(value); setSubcategory(-1); }
  function reset() { choose(-1); search(''); setFavorites(false); }
  function toggleBook(id) { setBook(old => { const next = new Set(old); next.has(id) ? next.delete(id) : next.add(id); save('mj-library-v1', [...next]); return next; }); }
  function togglePrompt(id) { setPromptIds(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]); }
  function move(from, to) { setPromptIds(old => { if (from < 0 || to < 0 || from >= old.length || to >= old.length || from === to) return old; const next = [...old]; next.splice(to, 0, next.splice(from, 1)[0]); return next; }); }
  const action = (label, onClick, props = {}) => <Button label={label} variant="ghost" size="sm" onClick={onClick} {...props} />;
  const phrase = promptIds.map(id => byId.get(id).en).join(', ');
  const detail = panel && panel !== 'builder' ? byId.get(panel) : null;
  const render = text => <Highlight text={text} query={term}/>;
  function actions(item) {
    const added=promptIds.includes(item.id), saved=book.has(item.id);
    return <HStack align="center" gap={0} className="row-actions">
      <IconButton label={item.en+' 설명과 사용 예시'} icon={<Icon icon={CircleHelp}/>} tooltip="설명과 사용 예시"
        variant="ghost" size="sm" onClick={()=>setPanel(item.id)}/>
      <IconButton label={item.en+' 프롬프트 추가 또는 제거'} tooltip={added?'프롬프트에서 빼기':'프롬프트에 추가'}
        icon={<Icon icon={added?Check:Plus}/>} variant={added?'secondary':'ghost'} size="sm"
        onClick={()=>togglePrompt(item.id)} aria-pressed={added}/>
      <IconButton label={item.en+' 북마크'} icon={<Icon icon={Bookmark} style={{fill:saved?'currentColor':'none'}}/>}
        tooltip={saved?'저장 취소':'저장'} variant="ghost" size="sm" onClick={()=>toggleBook(item.id)} aria-pressed={saved}/>
    </HStack>;
  }
  return <>
    <Frame actions={<HStack align="center" gap={2}>
      <Button label={'저장됨 '+book.size} icon={<Icon icon={Bookmark}/>} aria-pressed={favorites}
        variant={favorites?'primary':'secondary'} onClick={()=>{reset(); setFavorites(!favorites);}}/>
      <Button label={'내 프롬프트 '+promptIds.length} variant="primary" icon={<Icon icon={ListPlus}/>}
        aria-haspopup="dialog" onClick={()=>setPanel('builder')}/>
    </HStack>}>
      <PageTitle title="Visual Keywords">이미지 생성 키워드 {byId.size}개 · 카테고리 {sections.length}개<Text className="sub-count" type="inherit"> · 하위 분류 {all.length}개</Text></PageTitle>
      <Catalog {...{view,query,category,subcategory,choose,options,reset,title}} count={count(filtered)} setQuery={search}
        empty={favorites && !book.size ? '저장한 용어가 없습니다. 용어 옆의 북마크를 눌러 보세요.' : undefined}
        renderSubcategories={compact=>category!==-1 && scope.length>0 &&
          <Subcategories key={category} compact={compact} groups={scope} selected={subcategory} onChange={setSubcategory}/>}>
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
    <Dialog isOpen={!!panel} onOpenChange={open => {if (!open) setPanel(null);}}
      id="panel" aria-labelledby="panelTitle" width="min(40rem,94vw)" maxHeight="84dvh" padding={0}>
      <HStack as="header" align="center" justify="between" padding={4}>
        <Heading level={2} id="panelTitle">{detail?detail.en:'내 프롬프트'}</Heading>
        {action('닫기', () => setPanel(null), {id:'dismiss'})}
      </HStack>
      <VStack id="panelBody" padding={5} align="stretch" gap={3}>
        {panel==='builder' ? (!promptIds.length ? <Text type="supporting">단어 옆의 + 버튼으로 프롬프트에 추가하세요.</Text> : <>
          <List density="compact">{promptIds.map((id,i) => <ListItem key={id} itemKey={id}
            label={<Text type="inherit" draggable onDragStart={e => {dragged.current=id; e.dataTransfer.setData('text/plain',id);}}
              onDragEnd={() => {dragged.current=null;}} onDragOver={e => e.preventDefault()} onDrop={e => {
                e.preventDefault(); move(promptIds.indexOf(dragged.current),i);
              }}>{byId.get(id).en}</Text>}
            endContent={<HStack gap={1}>
              {action('↑', () => move(i,i-1), {'aria-label':`${byId.get(id).en} 위로`, isDisabled:i===0})}
              {action('↓', () => move(i,i+1), {'aria-label':`${byId.get(id).en} 아래로`, isDisabled:i===promptIds.length-1})}
              {action('삭제', () => togglePrompt(id))}
            </HStack>}
          />)}</List>
          <output>{phrase}</output>
          <Button label="전체 복사" variant="primary" onClick={()=>copy(phrase)}/>
        </>) : detail && <>
          <Text type="supporting">{[detail.group.name,detail.group.label,detail.section].join(' / ')}</Text>
          <Text>{detail.ko} · {detail.description}</Text>
          <Heading level={3}>사용 예시</Heading><blockquote>{detail.example}</blockquote>
          <HStack wrap="wrap" gap={2}>
            <Button label="영어 단어 복사" variant="primary" size="sm" onClick={()=>copy(detail.en)}/>
            {action('예시 복사', () => copy(detail.example))}
            {action(promptIds.includes(detail.id)?'프롬프트에서 빼기':'내 프롬프트에 추가', () => togglePrompt(detail.id))}
          </HStack>
        </>}
      </VStack>
      {panel && feedback}
    </Dialog>
    {!panel && feedback}
  </>;
}
mountLibrary(App);
