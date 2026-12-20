import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {Layout, LayoutHeader, LayoutContent} from '@astryxdesign/core/Layout';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Dialog} from '@astryxdesign/core/Dialog';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {AppShell, useAppShellMobile} from '@astryxdesign/core/AppShell';
import {MobileNav, MobileNavToggle} from '@astryxdesign/core/MobileNav';
import {SideNav, SideNavHeading, SideNavItem, SideNavRenderContext, SideNavSection, useSideNavCollapse} from '@astryxdesign/core/SideNav';
import {List, ListItem} from '@astryxdesign/core/List';
import {Popover} from '@astryxdesign/core/Popover';
import {Switch} from '@astryxdesign/core/Switch';
import {Toast} from '@astryxdesign/core/Toast';
import {Divider} from '@astryxdesign/core/Divider';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Box, Images, Search, SlidersHorizontal, ArrowUp} from 'lucide-react';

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
  const [korean, setKorean] = usePreference('ik-korean', true);
  return {korean, setKorean};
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

export function Frame({page, scrollContext, navigation, intro, actions, children}) {
  const blender = page!=='visual';
  const content = useRef(null);
  function top() {
    content.current.focus({preventScroll:true});
    content.current.scrollIntoView({block:'start'});
  }
  const header = <SideNavHeading heading="Prompt Library"/>;
  const sections = <>
    <SideNavSection title="라이브러리" isHeaderHidden>
      <SideNavItem label="Visual Keywords" href="#visual" icon={Images} isSelected={!blender}/>
      <SideNavItem label="Blender" href="#blender" icon={Box} isSelected={blender}/>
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
    <CategoryNav key={blender?'blender':'visual'} {...navigation} active={page==='visual'||page==='blender'}/>
  </>;
  const sideNav = <SideNav collapsible resizable={railSize} header={header}>{sections}</SideNav>;
  const drawer = <MobileNav side="start" header={header}>
    <SideNavRenderContext value="drawer-content">{sections}</SideNavRenderContext>
  </MobileNav>;
  return <VStack className="library" height="100dvh" gap={0}>
    <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();top();}}>본문으로 이동</a>
    <AppShell contentPadding={0} sideNav={sideNav} mobileNav={{breakpoint:'lg',hasToggle:false,content:drawer}}>
      <Workspace {...{intro,actions,content,top,blender,page,scrollContext}}>{children}</Workspace>
    </AppShell>
  </VStack>;
}

const ViewportContext=React.createContext(null);

function Workspace({intro,actions,content,top,blender,page,scrollContext,children}) {
  const {isMobile,isMobileNavOpen,mobileNavId,toggleMobileNav} = useAppShellMobile();
  const small = useMediaQuery('(max-width: 40rem)');
  const pad = small ? 4 : 6;
  const viewport = useRef(null);
  const positions = useRef(new Map());
  const previousPage = useRef(null);
  useLayoutEffect(()=>{
    const node=viewport.current;
    const last=positions.current.get(page);
    if (previousPage.current!==page) {
      node.scrollTop=last?.context===scrollContext ? last.offset : 0;
      previousPage.current=page;
    }
    const remember=()=>positions.current.set(page,{context:scrollContext,offset:node.scrollTop});
    remember();
    node.addEventListener('scroll',remember);
    return ()=>node.removeEventListener('scroll',remember);
  },[page,scrollContext]);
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
    <LayoutContent ref={viewport} padding={0}>
      <VStack ref={content} id="main-content" tabIndex={-1} maxWidth="76rem" gap={5}
        paddingInline={pad} paddingBlock={isMobile?4:3}>
        {isMobile && intro}
        <ViewportContext.Provider value={viewport}>{children}</ViewportContext.Provider>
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
  const {korean,setKorean} = view;
  return <Popover label="보기 설정" alignment="end" width="min(16rem, 92vw)" closeButtonLabel="보기 설정 닫기"
    content={<Switch label="한국어 뜻" value={korean} onChange={setKorean} width="100%" labelPosition="start" labelSpacing="spread"/>}>
    <Button label="보기 설정" size="lg" isIconOnly={compact} icon={<Icon icon={SlidersHorizontal}/>}/>
  </Popover>;
}

const batchSize=40;

// Remember the extent of each list alongside its scroll position when switching tools.
function PagedResults({historyRef,page,filter,count,children}) {
  const [limit,setLimit]=useState(()=>{
    const previous=historyRef.current[page];
    return previous?.filter===filter ? previous.limit : batchSize;
  });
  const viewport=React.useContext(ViewportContext);
  useLayoutEffect(()=>{historyRef.current[page]={filter,limit};},[historyRef,page,filter,limit]);
  useEffect(()=>{
    if (limit>=count) return;
    const node=viewport.current;
    function loadMore() {
      const remaining=node.scrollHeight-node.clientHeight-node.scrollTop;
      if (remaining>node.clientHeight*0.75) return;
      node.removeEventListener('scroll',loadMore);
      setLimit(limit+batchSize);
    }
    node.addEventListener('scroll',loadMore,{passive:true});
    window.addEventListener('resize',loadMore);
    loadMore();
    return ()=>{
      node.removeEventListener('scroll',loadMore);
      window.removeEventListener('resize',loadMore);
    };
  },[limit,count,viewport]);
  return children(limit);
}

export function Catalog({page,historyRef,pending,view, query, setQuery, category, count, reset, title, children,
  quickFilters, subcategory}) {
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
  }, [setQuery]);
  // A returning library restores its own scroll position. Only new filters reset it.
  const filter = JSON.stringify([query,category,subcategory]);
  const previous = useRef(filter);
  useLayoutEffect(() => {
    if (previous.current===filter) return;
    previous.current=filter;
    if (toolbar.current.getBoundingClientRect().top > toolbar.current.parentElement.getBoundingClientRect().top + 1) {
      toolbar.current.parentElement.scrollIntoView({block:'start'});
    }
  }, [filter]);
  return <VStack gap={5} className="catalog" style={{'--toolbar-height':height+'px'}}>
    <VStack className="toolbar" gap={2} ref={toolbar} paddingBlock={3}>
      <HStack align="center" gap={3}>
        <HStack as="search" className="search">
          <TextInput type="search" size="lg" ref={input} label="용어 검색" isLabelHidden width="100%" hasClear
            placeholder={category===-1 ? (compact?'두 라이브러리 검색':'비주얼 키워드와 Blender 통합 검색  (단축키 /)') : '이 카테고리에서 검색'}
            startIcon={<Icon icon={Search}/>} value={query} onChange={setQuery}/>
        </HStack>
        <ViewOptions view={view} compact={compact}/>
      </HStack>
      {isMobile && quickFilters}
    </VStack>
    <VStack as="article" className="results" gap={5}>
      <HStack align="center" wrap="wrap" justify="between" gap={2}>
        <HStack gap={2} align="center" role="status">
          <Heading level={2}>{title}</Heading>
          <Text color="secondary" hasTabularNumbers>{count}개</Text>
        </HStack>
        <Text color="secondary" size="sm">누르면 영문 복사</Text>
      </HStack>
      <PagedResults key={filter} {...{historyRef,page,filter}} count={pending ? 0 : count}>
        {limit=>count || pending ? children(limit) : <VStack align="center" paddingBlock={8} gap={4}>
          <Text>검색 결과가 없습니다. 검색어나 카테고리를 바꿔 보세요.</Text>
          <Button label="전체 보기로 돌아가기" onClick={reset}/>
        </VStack>}
      </PagedResults>
    </VStack>
  </VStack>;
}

export function GroupTitle({children, count}) {
  return <HStack gap={2} align="center" className="group-title" paddingInline={3} paddingBlock={2}>
    <Heading level={3}>{children}</Heading>
    <Text color="secondary" hasTabularNumbers>{count}</Text>
  </HStack>;
}

export function Terms({items, copy, view, actions, render = value=>value}) {
  return <List edge="flush" density="compact">
    {items.map(item=><ListItem key={item.id} itemKey={item.id}
      label={<Button className="term" label={item.en+' 복사'} aria-label={item.en+' 복사'} variant="ghost" width="100%"
        onClick={()=>copy(item.en)}>
        <HStack wrap="wrap" align="center" gap={2}>
          <Text lang="en" size="lg" weight="semibold">{render(item.en)}</Text>
          {view.korean && <Text color="secondary" lang="ko">{render(item.ko)}</Text>}
          {item.score===2 && <Text size="sm" color="secondary">연관어</Text>}
        </HStack>
      </Button>}
      endContent={actions?.(item)}/>)}
  </List>;
}
