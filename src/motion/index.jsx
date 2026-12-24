import React, {useLayoutEffect, useRef, useSyncExternalStore} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import korean from '@astryxdesign/core/locales/ko-KR.generated.js';
import {promptTheme} from '../generated/prompt.js';
import {AppShell, useAppShellMobile} from '@astryxdesign/core/AppShell';
import {SideNav, SideNavHeading, SideNavItem, SideNavSection, SideNavRenderContext} from '@astryxdesign/core/SideNav';
import {MobileNav, MobileNavToggle} from '@astryxdesign/core/MobileNav';
import {Layout, LayoutHeader, LayoutContent} from '@astryxdesign/core/Layout';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Divider} from '@astryxdesign/core/Divider';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {ArrowUp, BookOpen, Layers, Waves, Droplets, Blend, PenLine} from 'lucide-react';
import {PageTitle, useCopy} from '../library-ui';
import {Gallery, Glossary, Direction} from './Gallery';
import {glossary, studies} from './content';
import {Player} from './Player';
import {Liquid, liquidSections} from './liquid/Liquid';
import {Gradient, gradientSections, isGradientSample} from './gradient/Gradient';

import {guidePages} from './StudyGuide';

const rail = {defaultWidth:300, minWidth:220, maxWidth:420, autoSaveId:'motion-study-sidebar'};

const pages = {
  ...guidePages,
  ...Object.fromEntries(Object.entries(gradientSections).map(([key,subtitle])=>
    [key, {title:'Gradient Motion', subtitle, View:Gradient}])),
  ...Object.fromEntries(Object.entries(liquidSections).map(([key,subtitle])=>
    [key, {title:'Liquid Motion', subtitle, View:Liquid}])),
  line: {title:'Line Motion', subtitle:`모션 ${studies.length}개 · 6초 반복`, View:Gallery},
  terms: {title:'움직임 용어', subtitle:`Glossary · ${glossary.length} terms`, View:Glossary},
  direction: {title:'프롬프트 작성법', subtitle:'Art Direction', View:Direction}
};

// Keep the existing guide and study links usable on GitHub Pages and offline.
function subscribe(listener) {
  window.addEventListener('hashchange',listener);
  return ()=>window.removeEventListener('hashchange',listener);
}
const readHash = ()=>location.hash.slice(1);
history.scrollRestoration = 'manual';

function toTop(event) {
  event.preventDefault();
  const content = document.getElementById('main-content');
  content.focus({preventScroll:true});
  content.scrollIntoView({block:'start'});
}

function Workspace({page, hash, positions, playback}) {
  const {isMobile} = useAppShellMobile();
  const small = useMediaQuery('(max-width: 40rem)');
  const pad = small ? 4 : 6;
  const viewport = useRef(null);
  const content = useRef(null);
  const {copy, feedback} = useCopy();
  const {title, subtitle, View} = pages[page];

  useLayoutEffect(()=>{
    document.title = (View===Liquid || View===Gradient ? subtitle+' · '+title : title)+' · Motion Study · Work of J Sung';
    const node = viewport.current;
    node.scrollTop = Object.hasOwn(guidePages,page) ? 0 : positions.current[page] ?? 0;
    return ()=>{positions.current[page] = node.scrollTop;};
  }, [page, positions, title, subtitle, View]);

  useLayoutEffect(()=>{
    if (isGradientSample(hash)) viewport.current.scrollTop = 0;
    if (page !== 'line') return;
    const study = document.getElementById(hash);
    if (study?.matches('article') && content.current.contains(study)) {
      study.scrollIntoView({block:'start'});
    } else if (hash === 'line' || hash === 'main-content') {
      viewport.current.scrollTop = 0;
    }
  }, [page, hash]);

  return <Layout height="fill" contentWidth="76rem" header={
    <LayoutHeader padding={0} hasDivider>
      <HStack paddingInline={pad} paddingBlock={isMobile?3:5} align="center" gap={3}
        justify="between" wrap={small?'wrap':'nowrap'} width="100%">
          {isMobile && <MobileNavToggle label="메뉴 열기"/>}
          <PageTitle title={title}>{subtitle}</PageTitle>
          {page==='line' && <Player gallery={content} small={small} playback={playback}/>}
      </HStack>
    </LayoutHeader>
  } content={
    <LayoutContent padding={0} ref={viewport} label={title}>
      <VStack ref={content} id="main-content" tabIndex={-1} maxWidth="76rem" gap={5}
        paddingInline={pad} paddingBlock={4}>
        <View small={small} copy={copy} page={page} hash={hash}/>
        <Divider/>
        <HStack as="footer" justify="end">
          <Button label="맨 위로" variant="ghost" icon={<Icon icon={ArrowUp}/>} onClick={toTop}/>
        </HStack>
      </VStack>
      {feedback}
    </LayoutContent>
  }/>;
}

function App() {
  const hash = useSyncExternalStore(subscribe, readHash);
  const page = Object.hasOwn(pages,hash) ? hash : isGradientSample(hash) ? 'gradient' : 'line';
  const positions = useRef({});
  const playback = useRef({});
  const header = <SideNavHeading heading="Motion Study" headingHref={location.protocol==='file:' ? '../index.html' : '/'}/>;
  const sections = <>
    <SideNavSection title="라이브러리" isHeaderHidden>
      <SideNavItem label={pages.line.title} icon={Waves} isSelected={page==='line'} href="#line"/>
      <SideNavItem label="Liquid Motion" icon={Droplets} isSelected={Object.hasOwn(liquidSections,page)} href="#liquid"/>
      <SideNavItem label="Gradient Motion" icon={Blend} isSelected={Object.hasOwn(gradientSections,page)} href="#gradient"/>
      <SideNavItem label="Prompt Library" icon={Layers} href={location.protocol==='file:' ? 'https://workofjsung.github.io/promptlibrary/' : '/promptlibrary/'}/>
    </SideNavSection>
    <Divider/>
    <SideNavSection title="모션 스터디">
      {Object.entries(guidePages).map(([id,item])=>
        <SideNavItem key={id} label={item.title} icon={item.icon} href={'#'+id} isSelected={page===id}/>)}
    </SideNavSection>
    <Divider/>
    <SideNavSection title="가이드">
      <SideNavItem label={pages.terms.title} href="#terms" icon={BookOpen} isSelected={page==='terms'}/>
      <SideNavItem label={pages.direction.title} href="#direction" icon={PenLine} isSelected={page==='direction'}/>
    </SideNavSection>
  </>;
  const sideNav = <SideNav header={header} collapsible resizable={rail}>{sections}</SideNav>;
  const drawer = <MobileNav side="start" header={header} label="메뉴">
    <SideNavRenderContext value="drawer-content">{sections}</SideNavRenderContext>
  </MobileNav>;
  return <VStack className="library" height="100dvh" gap={0}>
    <a className="skip" href="#main-content" onClick={toTop}>본문으로 이동</a>
    <AppShell contentPadding={0} sideNav={sideNav} mobileNav={{breakpoint:'lg',hasToggle:false,content:drawer}}>
      <Workspace key={page} {...{page,hash,positions,playback}}/>
    </AppShell>
  </VStack>;
}

createRoot(document.getElementById('app')).render(
  <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
    <Theme theme={promptTheme} mode="light"><App/></Theme>
  </InternationalizationProvider>
);
