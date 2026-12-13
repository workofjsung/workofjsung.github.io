import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {HStack} from '@astryxdesign/core/HStack';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Popover} from '@astryxdesign/core/Popover';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Switch} from '@astryxdesign/core/Switch';
import {Dialog} from '@astryxdesign/core/Dialog';
import {AppIcon} from './icons.jsx';
import {List, ListItem} from '@astryxdesign/core/List';
import {themes, defaultThemeSlug} from '../astryx-themes.js';
import {all, sections, byId, restoreIds, norm, rank} from './model.js';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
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
  const [showKorean, setShowKorean] = useState(() => read('ik-korean', true));
  const [alpha, setAlpha] = useState(() => read('ik-alpha', false));
  const [list, setList] = useState(() => read('ik-list', false));
  useEffect(() => { save('ik-list', list); }, [list]);
  const [panel, setPanel] = useState(null);
  const [notice, setNotice] = useState('');
  const dialog = useRef(null), input = useRef(null), dragged = useRef(null), timer = useRef(null);
  const term = query.trim(), key = norm(term) || term.toLowerCase();
  const multi = !!term || favorites || category === -1;
  const groups = useMemo(() => all.filter(g => multi || g.c === category).map(g => {
    const items = g.items.filter(a => !favorites || book.has(a.id)).map(a => ({...a, score: rank(a, g, key)})).filter(a => a.score < 4);
    const parts = new Map();
    for (const item of items) { if (!parts.has(item.section)) parts.set(item.section, []); parts.get(item.section).push(item); }
    return {...g, items: [...parts.values()].map(p => p.sort((a,b) => a.score-b.score)).sort((a,b) => a[0].score-b[0].score).flat()};
  }).filter(g => g.items.length).sort((a,b) => a.items[0].score-b.items[0].score), [category, multi, favorites, book, key]);
  const count = entries => entries.reduce((sum, group) => sum + group.items.length, 0);
  useEffect(() => {
    if (subcategory !== -1 && !groups.some(group => (multi ? group.c : group.s) === subcategory)) {
      setSubcategory(-1);
    }
  }, [groups, multi, subcategory]);
  const filtered = groups.filter(g => subcategory === -1 || (multi ? g.c : g.s) === subcategory);
  const visibleGroups = alpha && filtered.length ? [{items: filtered.flatMap(g => g.items).sort((a,b) => a.en.localeCompare(b.en, 'en', {sensitivity:'base'}))}] : filtered;
  const title = term ? '검색 결과' : favorites ? '저장됨' : category === -1 ? '전체 보기' : subcategory === -1 ? sections[category][0] : filtered[0]?.label || '전체 보기';
  useEffect(() => { save('ik-korean', showKorean); }, [showKorean]);
  useEffect(() => { save('ik-alpha', alpha); }, [alpha]);
  useEffect(() => { save('ik-prompt', promptIds); }, [promptIds]);
  useEffect(() => {
    const handler = event => { if (document.querySelector('dialog[open], [aria-haspopup="dialog"][aria-expanded="true"]')) return; if (event.key === '/' && document.activeElement !== input.current) { event.preventDefault(); input.current.focus(); } if (event.key === 'Escape') { setQuery(''); setSubcategory(-1); input.current.blur(); } };
    document.addEventListener('keydown', handler); return () => document.removeEventListener('keydown', handler);
  }, []);
  useEffect(() => {
    const measure = () => { document.documentElement.style.setProperty('--hh', document.querySelector('#library > header')?.offsetHeight + 'px'); document.documentElement.style.setProperty('--nh', document.querySelector('#categories')?.offsetHeight + 'px'); };
    const observer = new ResizeObserver(measure); observer.observe(document.querySelector('#library > header')); observer.observe(document.querySelector('#categories')); measure(); return () => observer.disconnect();
  }, []);
  function choose(value) { setCategory(value); setSubcategory(-1); setFavorites(false); setQuery(''); }
  function toggleBook(id) { setBook(old => { const next = new Set(old); next.has(id) ? next.delete(id) : next.add(id); save('mj-library-v1', [...next]); return next; }); }
  function togglePrompt(id) { setPromptIds(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]); }
  function move(from, to) { setPromptIds(old => { if (from < 0 || to < 0 || from >= old.length || to >= old.length || from === to) return old; const next = [...old]; next.splice(to, 0, next.splice(from, 1)[0]); return next; }); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const area = document.createElement('textarea'); area.value = text; (dialog.current?.open ? dialog.current : document.body).append(area); area.select(); const ok = document.execCommand('copy'); area.remove(); if (!ok) { window.prompt('용어를 복사하세요', text); return; } }
    setNotice(`복사됨 · ${text}`); clearTimeout(timer.current); timer.current = setTimeout(() => setNotice(''), 1700);
  }
  const sideOptions = multi ? sections.map(([name], i) => [i, name, count(groups.filter(g => g.c === i))]).filter(x => x[2]) : groups.map(g => [g.s, g.label, g.items.length]);
  const action = (label, onClick, props = {}) => <Button label={label} variant="ghost" size="sm" onClick={onClick} {...props} />;
  const phrase = promptIds.map(id => byId.get(id).en).join(', ');
  const detail = panel && panel !== 'builder' ? byId.get(panel) : null;
  return <>
    <VStack id="library" gap={0}>
      <HStack as="header" align="center" gap={4}>
        <HStack align="center" gap={2}>
          <strong>PROMPT LIBRARY</strong>
          <Button href="./blendprompt.html" label="Blender Prompt ↗" size="sm"/>
        </HStack>
        <HStack as="search" align="center">
          <TextInput ref={input} id="q" type="search" label="전체 용어 검색" isLabelHidden value={query}
            placeholder="한글·영어 검색 (예: 몽환적인)" startIcon={<AppIcon index={7}/>}
            onChange={value => {setQuery(value); setSubcategory(-1);}}/>
          <kbd>/</kbd>
        </HStack>
        <HStack gap={2}>
          {action(`저장됨 ${book.size}`, () => {setFavorites(!favorites); setQuery(''); setSubcategory(-1);},
            {'aria-pressed':favorites, children:<>저장됨 <b>{book.size}</b></>})}
          {action(`내 프롬프트 ${promptIds.length}`, () => setPanel('builder'),
            {'aria-haspopup':'dialog', children:<>내 프롬프트 <b>{promptIds.length}</b></>})}
        </HStack>
      </HStack>
      <VStack as="section" lang="en" gap={0}>
        <Heading level={1}>Visual Keywords for AI Image Generation</Heading>
        <Text as="p" type="supporting" id="library-counts" lang="en">{byId.size} keywords<Text type="inherit" id="category-counts"> · {sections.length} categories · {all.length} subcategories</Text></Text>
      </VStack>
      <HStack id="categories" align="center">
        <TabList aria-label="카테고리" value={!multi ? String(category) : '-1'} onChange={value => choose(Number(value))} overflow="scroll">
          <Tab value="-1" label="전체 보기"/>
          {sections.map(([name], i) => <Tab key={name} value={String(i)} label={name} icon={<AppIcon index={[5,4,0,10,2,3,1][i]}/>}/>)}
        </TabList>
        <Popover label="보기 설정" alignment="end" width="18rem" closeButtonLabel="보기 설정 닫기" content={
          <VStack gap={3}>
            <HStack align="center" justify="between" gap={2}>
              <Text>보기 방식</Text>
              <SegmentedControl label="보기 방식" size="sm" value={list?'list':'grid'} onChange={value => setList(value==='list')}>
                <SegmentedControlItem label="격자" value="grid" icon={<AppIcon index={0}/>}/>
                <SegmentedControlItem label="목록" value="list" icon={<AppIcon index={8}/>}/>
              </SegmentedControl>
            </HStack>
            <HStack align="center" justify="between" gap={2}>
              <Text>정렬</Text>
              <SegmentedControl label="정렬" size="sm" value={alpha?'alpha':'meaning'} onChange={value => setAlpha(value==='alpha')}>
                <SegmentedControlItem label="의미별" value="meaning"/>
                <SegmentedControlItem label="알파벳순" value="alpha"/>
              </SegmentedControl>
            </HStack>
            <Button href="./blendprompt.html" label="Blender 인테리어 용어집 ↗"/>
            <Button href="./investment.html" label="Investment ↗"/>
            <Switch label="한국어 뜻" value={showKorean} onChange={setShowKorean} width="100%" labelPosition="start" labelSpacing="spread"/>
          </VStack>
        }>
          <Button label="보기 설정" icon={<AppIcon index={12}/>} variant="ghost" size="sm"/>
        </Popover>
      </HStack>
      <HStack as="main" data-multi={multi ? "true" : "false"}>
        {!multi && <VStack as="aside" aria-label="하위 분류" gap={0}>
          {[[-1,'전체',count(groups)], ...sideOptions].map(([value,name,n]) =>
            <Button key={value} label={`${name} ${n}`} variant="ghost" size="sm" aria-pressed={subcategory===value}
              endContent={<small>{n}</small>} onClick={() => setSubcategory(value)}>{name}</Button>)}
        </VStack>}
        <article data-view={list?'list':'grid'} data-sort={alpha?'alpha':'meaning'}>
          <HStack align="center" gap={2}>
            <Heading level={2}>{title}<small>{count(filtered)}개</small></Heading>
            <Text type="supporting">용어를 클릭하면 복사됩니다</Text>
          </HStack>
          {!filtered.length && <VStack align="start">
            <Text>{term?'검색 결과가 없습니다. 다른 용어를 입력해 보세요.':'저장한 용어가 없습니다. 용어 옆의 북마크를 눌러 보세요.'}</Text>
            {action('전체 용어로 돌아가기', () => choose(-1))}
          </VStack>}
          {visibleGroups.map((g,gi) => {
            const segments = [];
            for (const item of g.items) {
              const heading = alpha ? item.en.charAt(0).toUpperCase() : item.section;
              if (segments.at(-1)?.heading !== heading) segments.push({heading,items:[]});
              segments.at(-1).items.push(item);
            }
            return <section key={gi}>
              {!alpha && (multi || subcategory===-1) && <HStack align="center" gap={2}>
                <Heading level={3}><Highlight text={(multi ? g.name+' / ' : '')+g.label} query={term}/></Heading>
                <Text type="supporting">{g.items.length}</Text>
              </HStack>}
              {segments.map(({heading,items}) => <React.Fragment key={heading}>
                {(alpha || !key || g.items.length>1 || norm(heading).includes(key)) &&
                  <Heading level={4}><Highlight text={heading} query={term}/></Heading>}
                <List density="compact" edge="flush">{items.map(item => {
                  const {description, example} = item;
                  return <ListItem key={item.id} itemKey={item.id}
                    label={action(item.en, () => copy(item.en), {title:`${item.ko} · ${description}\n${example}`,
                      children:<Text type="inherit"><Highlight text={item.en} query={term}/>
                        {item.score===2 && <small>연관어</small>}
                        {showKorean && <Text type="supporting" lang="ko" display="block"><Highlight text={item.ko} query={term}/></Text>}
                      </Text>})}
                    endContent={<HStack align="center" gap={0}>
                      <IconButton label={`${item.en} 설명과 사용 예시`} icon={<Text type="inherit">ⓘ</Text>} variant="ghost" size="sm" onClick={() => setPanel(item.id)}/>
                      <IconButton label={`${item.en} 프롬프트 추가 또는 제거`} icon={<Text type="inherit">{promptIds.includes(item.id)?'✓':'+'}</Text>} variant="ghost" size="sm" onClick={() => togglePrompt(item.id)} aria-pressed={promptIds.includes(item.id)}/>
                      <IconButton label={`${item.en} 북마크`} icon={<AppIcon index={6} filled={book.has(item.id)}/>} variant="ghost" size="sm" onClick={() => toggleBook(item.id)} aria-pressed={book.has(item.id)}/>
                    </HStack>}
                  />;
                })}</List>
              </React.Fragment>)}
            </section>;
          })}
        </article>
      </HStack>
    </VStack>
    <Dialog isOpen={!!panel} ref={dialog} onOpenChange={open => {if (!open) setPanel(null);}}
      id="panel" aria-labelledby="panelTitle" width="min(650px,94vw)" maxHeight="84dvh" padding={0}>
      <HStack as="header" align="center" justify="between" padding={4}>
        <Heading level={2} id="panelTitle">{detail?detail.en:'내 프롬프트'}</Heading>
        {action('닫기', () => setPanel(null), {id:'dismiss'})}
      </HStack>
      <VStack id="panelBody" align="stretch" gap={3}>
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
          {action('전체 복사', () => copy(phrase))}
        </>) : detail && <>
          <Text type="supporting">{[detail.group.name,detail.group.label,detail.section].join(' / ')}</Text>
          <Text>{detail.ko} · {detail.description}</Text>
          <Heading level={3}>사용 예시</Heading><blockquote>{detail.example}</blockquote>
          <HStack wrap="wrap" gap={2}>
            {action('영어 단어 복사', () => copy(detail.en))}
            {action('예시 복사', () => copy(detail.example))}
            {action(promptIds.includes(detail.id)?'프롬프트에서 빼기':'내 프롬프트에 추가', () => togglePrompt(detail.id))}
          </HStack>
        </>}
      </VStack>
    </Dialog>
    <Text as="div" id="toast" role="status">{notice}</Text>
  </>;
}
createRoot(document.getElementById('app')).render(<Theme theme={themes[defaultThemeSlug]} mode="light"><App/></Theme>);
