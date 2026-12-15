import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import korean from '@astryxdesign/core/locales/ko-KR.generated.js';
import {stoneTheme} from '@astryxdesign/theme-stone/built';
import '@astryxdesign/theme-stone/theme.css';
import '@astryxdesign/theme-stone/fonts.css';
import {Layout, LayoutHeader, LayoutContent} from '@astryxdesign/core/Layout';
import {HStack, Stack, VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Dialog} from '@astryxdesign/core/Dialog';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {AppShell, useAppShellMobile} from '@astryxdesign/core/AppShell';
import {MobileNavToggle} from '@astryxdesign/core/MobileNav';
import {SideNav, SideNavHeading, SideNavItem, SideNavSection, useSideNavCollapse} from '@astryxdesign/core/SideNav';
import {List, ListItem} from '@astryxdesign/core/List';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Popover} from '@astryxdesign/core/Popover';
import {Switch} from '@astryxdesign/core/Switch';
import {Toast} from '@astryxdesign/core/Toast';
import {Divider} from '@astryxdesign/core/Divider';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Box, House, Images, Search, LayoutGrid, List as Rows, SlidersHorizontal, ArrowUp} from 'lucide-react';

export function mountLibrary(App) {
  createRoot(document.getElementById('app')).render(
    <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
      <Theme theme={stoneTheme} mode="light"><App/></Theme>
    </InternationalizationProvider>
  );
}

export function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Private browsing. */ }
}
function usePreference(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback));
  useEffect(() => save(key, value), [key, value]);
  return [value, setValue];
}
export function useView() {
  const [list, setList] = usePreference('ik-list', false);
  const [korean, setKorean] = usePreference('ik-korean', true);
  const [alpha, setAlpha] = usePreference('ik-alpha', false);
  return {list, setList, korean, setKorean, alpha, setAlpha};
}

export function useCopy() {
  const [notice, setNotice] = useState(0);
  const [manual, setManual] = useState('');
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice(Date.now());
    } catch {
      setManual(text);
    }
  }
  const feedback = manual ? <Dialog isOpen onOpenChange={open=>{if(!open) setManual('');}}
    aria-labelledby="manual-copy" width="min(30rem, 92vw)">
    <VStack gap={4}>
      <Heading level={2} id="manual-copy">텍스트 복사</Heading>
      <TextArea label="텍스트를 선택해 복사하세요." value={manual} isReadOnly rows={6}
        onFocus={e=>e.target.select()} width="100%"/>
      <Button label="닫기" onClick={()=>setManual('')}/>
    </VStack>
  </Dialog> : notice > 0 && <VStack role="status" className="copy-toast">
    <Toast key={notice} body="클립보드에 복사했습니다." type="info" isAutoHide autoHideDuration={1800}
      onDismiss={() => setNotice(0)}/>
  </VStack>;
  return {copy, feedback};
}

// Adapted from Astryx shell-side-nav and SideNavNestedItems.
// Copyright (c) Meta Platforms, Inc. and affiliates.
const railSize = {defaultWidth:300, minWidth:220, maxWidth:420, autoSaveId:'prompt-library-sidebar'};

function CategoryNav({title='카테고리', options, category, subcategory=-1, choose, active}) {
  const {isCollapsed} = useSideNavCollapse();
  const [expanded,setExpanded] = useState(category);
  useEffect(()=>setExpanded(category),[category]);
  const number = n => <Text color="secondary" hasTabularNumbers size="sm">{n}</Text>;
  function select(value, child=-1) {
    setExpanded(value);
    choose(value,child);
  }
  return <SideNavSection title={title}>
    {options.map(({value,label,n,icon,items})=>{
      const selected = active && category===value;
      const nested = items?.length>0;
      return <SideNavItem key={value} label={label} icon={icon}
        isSelected={selected && (subcategory===-1 || isCollapsed || expanded!==value)}
        endContent={number(n)} onClick={()=>select(value)}
        collapsible={nested && {isCollapsed:expanded!==value, onCollapsedChange:closed=>setExpanded(closed?-1:value)}}>
        {nested && <VStack gap={0.5} role="group" aria-label={label+' 하위 분류'}>
          {isCollapsed && <SideNavItem label={label+' 전체'} isSelected={selected && subcategory===-1}
            endContent={number(n)} onClick={()=>select(value)}/>}
          {items.map(item=>{
            const current = selected && subcategory===item.value;
            return <SideNavItem key={item.value} label={item.label} isSelected={current}
              onClick={()=>select(value,current?-1:item.value)} endContent={number(item.n)}/>;
          })}
        </VStack>}
      </SideNavItem>;
    })}
  </SideNavSection>;
}

export function Frame({blender=false, page='library', navigation, intro, actions, children}) {
  const content = useRef(null);
  function top() {
    content.current.focus({preventScroll:true});
    content.current.scrollIntoView({block:'start'});
  }
  useEffect(()=>{content.current.scrollIntoView({block:'start'});},[page]);
  const sideNav = <SideNav collapsible resizable={railSize}
    header={<SideNavHeading heading="Prompt Library" headingHref="./"/>}
    footer={<SideNavSection title="사이트" isHeaderHidden>
      <SideNavItem label="Work of J Sung" href="./" icon={House}/>
    </SideNavSection>}>
    <SideNavSection title="라이브러리" isHeaderHidden>
      <SideNavItem label="Visual Keywords" href="./prompt.html" icon={Images} isSelected={!blender}/>
      <SideNavItem label="Blender" href="./blendprompt.html" icon={Box} isSelected={blender}/>
    </SideNavSection>
    <Divider/>
    {navigation.tools && <>
      <SideNavSection title="도구">
        {navigation.tools.map(({id,label,icon})=>
          <SideNavItem key={id} label={label} icon={icon} href={'#'+id} isSelected={page===id}/>
        )}
      </SideNavSection>
      <Divider/>
    </>}
    <CategoryNav {...navigation} active={page==='library'}/>
  </SideNav>;
  return <VStack className="library" height="100dvh" gap={0}>
    <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();top();}}>본문으로 이동</a>
    <AppShell contentPadding={0} sideNav={sideNav} mobileNav={{breakpoint:'lg',hasToggle:false}}>
      <Workspace {...{intro,actions,content,top,blender}}>{children}</Workspace>
    </AppShell>
  </VStack>;
}

function Workspace({intro,actions,content,top,blender,children}) {
  const {isMobile,isMobileNavOpen,mobileNavId,toggleMobileNav} = useAppShellMobile();
  const small = useMediaQuery('(max-width: 40rem)');
  const pad = small ? 4 : 6;
  return <Layout height="fill" contentWidth="76rem" header={
    <LayoutHeader padding={0} hasDivider>
      <HStack width="100%" paddingInline={pad} paddingBlock={isMobile?3:5}
        align="center" justify="between" gap={small?1:4}>
        {!isMobile ? intro : blender ?
          <Button variant="ghost" icon={<Icon icon="menu"/>} label="도구 및 용어 사전"
            aria-expanded={isMobileNavOpen} aria-controls={mobileNavId} onClick={toggleMobileNav}/> :
          <MobileNavToggle label="라이브러리 및 카테고리 열기"/>}
        {actions}
      </HStack>
    </LayoutHeader>
  } content={
    <LayoutContent padding={0}>
      <VStack ref={content} id="main-content" tabIndex={-1} maxWidth="76rem" gap={5}
        paddingInline={pad} paddingBlock={isMobile?4:3}>
        {isMobile && intro}
        {children}
        <Divider/>
        <HStack as="footer" align="center" justify="end">
          <Button variant="ghost" label="맨 위로" icon={<Icon icon={ArrowUp}/>} onClick={top}/>
        </HStack>
      </VStack>
    </LayoutContent>
  }/>;
}

export function PageTitle({title, children}) {
  return <VStack gap={1} className="page-intro">
    <Heading level={1} type="display-3" weight="semibold">{title}</Heading>
    <Text color="secondary">{children}</Text>
  </VStack>;
}

function ViewOptions({view, compact}) {
  const {list,setList,korean,setKorean,alpha,setAlpha} = view;
  const layout = <SegmentedControl label="보기 방식" size={compact?"md":"lg"} value={list?'list':'grid'} onChange={v=>setList(v==='list')}>
    <SegmentedControlItem label="격자" value="grid" icon={<Icon icon={LayoutGrid}/>}/>
    <SegmentedControlItem label="목록" value="list" icon={<Icon icon={Rows}/>}/>
  </SegmentedControl>;
  return <>
    {!compact && layout}
    <Popover label="보기 설정" alignment="end" width="min(20rem, 92vw)" closeButtonLabel="보기 설정 닫기"
      content={<VStack gap={4}>
        {compact && <HStack align="center" justify="between" gap={2}><Text>보기 방식</Text>{layout}</HStack>}
        <HStack align="center" justify="between" gap={2}>
          <Text>정렬</Text>
          <SegmentedControl label="정렬" size="sm" value={alpha?'alpha':'meaning'} onChange={v=>setAlpha(v==='alpha')}>
            <SegmentedControlItem label="의미별" value="meaning"/>
            <SegmentedControlItem label="알파벳순" value="alpha"/>
          </SegmentedControl>
        </HStack>
        <Switch label="한국어 뜻" value={korean} onChange={setKorean} width="100%" labelPosition="start" labelSpacing="spread"/>
      </VStack>}>
      <Button label="보기 설정" size="lg" isIconOnly={compact} icon={<Icon icon={SlidersHorizontal}/>}/>
    </Popover>
  </>;
}

export function Catalog({view, query, setQuery, category, count, reset, title, children,
  quickFilters, subcategory, empty, active = true}) {
  const compact = useMediaQuery('(max-width: 40rem)');
  const {isMobile} = useAppShellMobile();
  const input = useRef(null);
  const toolbar = useRef(null);
  const [height,setHeight] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setHeight(entry.target.offsetHeight));
    observer.observe(toolbar.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!active) return;
    function shortcut(e) {
      if (e.defaultPrevented || e.isComposing || e.metaKey || e.ctrlKey || e.altKey ||
        document.querySelector('dialog[open], [aria-expanded="true"][aria-haspopup]')) return;
      if (e.key==='/' && !e.target.closest('input,textarea,[contenteditable]')) {
        e.preventDefault();
        input.current.focus();
      }
      if (e.key==='Escape' && e.target===input.current) {
        setQuery('');
        input.current.blur();
      }
    }
    document.addEventListener('keydown',shortcut);
    return () => document.removeEventListener('keydown',shortcut);
  }, [active, setQuery]);
  // Keep the first result visible when filters change far down a long list.
  useEffect(() => {
    if (active && toolbar.current.getBoundingClientRect().top > toolbar.current.parentElement.getBoundingClientRect().top + 1) {
      toolbar.current.parentElement.scrollIntoView({block:'start'});
    }
  }, [query, category, subcategory, title, active, view.alpha]);
  return <VStack gap={5} className="catalog" style={{'--toolbar-height':height+'px'}}>
    <VStack className="toolbar" gap={2} ref={toolbar} paddingBlock={3}>
      <HStack align="center" gap={3}>
        <HStack as="search" className="search">
          <TextInput type="search" size="lg" ref={input} label="용어 검색" isLabelHidden width="100%" hasClear
            placeholder={compact?'한글 또는 영어 검색':'한글 또는 영어로 검색  (단축키 /)'}
            startIcon={<Icon icon={Search}/>} value={query} onChange={setQuery}/>
        </HStack>
        <ViewOptions view={view} compact={compact}/>
      </HStack>
      {isMobile && quickFilters}
    </VStack>
    <VStack as="article" className="results" gap={5} data-list={view.list}>
      <HStack align="center" wrap="wrap" justify="between" gap={2}>
        <HStack gap={2} align="center" role="status">
          <Heading level={2}>{title}</Heading>
          <Text color="secondary" hasTabularNumbers>{count}개</Text>
        </HStack>
        <Text color="secondary" size="sm">누르면 영문 복사</Text>
      </HStack>
      {count ? children : <VStack align="center" paddingBlock={8} gap={4}>
        <Text>{empty || '검색 결과가 없습니다. 검색어나 카테고리를 바꿔 보세요.'}</Text>
        <Button label="전체 보기로 돌아가기" onClick={reset}/>
      </VStack>}
    </VStack>
  </VStack>;
}

export function GroupTitle({children, count}) {
  return <HStack gap={2} align="center" className="group-title" paddingInline={3} paddingBlock={2}>
    <Heading level={3}>{children}</Heading>
    <Text color="secondary" hasTabularNumbers>{count}</Text>
  </HStack>;
}

export function AlphabeticalTerms({items, ...props}) {
  const groups = new Map();
  for (const item of [...items].sort((a,b)=>a.en.localeCompare(b.en,'en',{sensitivity:'base'}))) {
    const initial = /^\d/.test(item.en) ? '0–9' : item.en.charAt(0).toUpperCase();
    if (!groups.has(initial)) groups.set(initial, []);
    groups.get(initial).push(item);
  }
  return [...groups].map(([initial,entries])=><VStack as="section" key={initial} gap={2}>
    <GroupTitle count={entries.length}>{initial}</GroupTitle>
    <Terms {...props} items={entries}/>
  </VStack>);
}

export function Terms({items, copy, view, actions, render = value=>value}) {
  return <List edge="flush" density="compact">
    {items.map(item=><ListItem key={item.id} itemKey={item.id}
      label={<Button className="term" label={item.en+' 복사'} aria-label={item.en+' 복사'} variant="ghost" width="100%"
        onClick={()=>copy(item.en)}>
        <Stack direction={view.list?'horizontal':'vertical'} wrap="wrap"
          align={view.list?'center':'start'} gap={view.list?2:0.5}>
          <Text lang="en" size="lg" weight="semibold">{render(item.en)}</Text>
          {view.korean && <Text color="secondary" lang="ko">{render(item.ko)}</Text>}
          {item.score===2 && <Text size="sm" color="secondary">연관어</Text>}
        </Stack>
      </Button>}
      endContent={actions?.(item)}/>)}
  </List>;
}
