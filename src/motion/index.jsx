import React, {useLayoutEffect, useRef} from 'react';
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
import {ArrowUp, BookOpen, Layers, Waves, PenLine} from 'lucide-react';
import {PageTitle, useCopy} from '../library-ui';
import {Gallery} from './Gallery';
import {Player} from './Player';

const rail = {defaultWidth:300, minWidth:220, maxWidth:420, autoSaveId:'motion-study-sidebar'};

function Workspace() {
  const {isMobile} = useAppShellMobile();
  const small = useMediaQuery('(max-width: 40rem)');
  const pad = small ? 4 : 6;
  const gallery = useRef(null);
  const {copy, feedback} = useCopy();

  // Restore direct links after React mounts the target inside the scroll region.
  useLayoutEffect(()=>{
    const target = document.getElementById(location.hash.slice(1));
    if (gallery.current.contains(target)) target.scrollIntoView();
  }, []);

  return <Layout height="fill" contentWidth="76rem" header={
    <LayoutHeader padding={0} hasDivider>
      <HStack paddingInline={pad} paddingBlock={isMobile?3:5} align="center" gap={3}
        justify="between" wrap={small?'wrap':'nowrap'} width="100%">
          {isMobile && <MobileNavToggle label="메뉴 열기"/>}
          <PageTitle title="Motion Study">01　Line Motion · 6초 반복</PageTitle>
          <Player gallery={gallery} small={small}/>
      </HStack>
    </LayoutHeader>
  } content={
    <LayoutContent padding={0}>
      <VStack ref={gallery} id="main-content" tabIndex={-1} maxWidth="76rem" gap={5}
        paddingInline={pad} paddingBlock={4}>
        <Gallery small={small} copy={copy}/>
        <Divider/>
        <HStack as="footer" justify="end">
          <Button label="맨 위로" variant="ghost" icon={<Icon icon={ArrowUp}/>} href="#main-content"/>
        </HStack>
      </VStack>
      {feedback}
    </LayoutContent>
  }/>;
}

function App() {
  const header = <SideNavHeading heading="Motion Study" headingHref={location.protocol==='file:' ? '../index.html' : '/'}/>;
  const sections = <>
    <SideNavSection title="라이브러리" isHeaderHidden>
      <SideNavItem label="Line Motion" icon={Waves} isSelected href="#main-content"/>
      <SideNavItem label="Prompt Library" icon={Layers} href={location.protocol==='file:' ? 'https://workofjsung.github.io/promptlibrary/' : '/promptlibrary/'}/>
    </SideNavSection>
    <Divider/>
    <SideNavSection title="가이드">
      <SideNavItem label="움직임 용어" href="#terms" icon={BookOpen}/>
      <SideNavItem label="프롬프트 작성법" href="#direction" icon={PenLine}/>
    </SideNavSection>
  </>;
  const sideNav = <SideNav header={header} collapsible resizable={rail}>{sections}</SideNav>;
  const drawer = <MobileNav side="start" header={header} label="메뉴">
    <SideNavRenderContext value="drawer-content">{sections}</SideNavRenderContext>
  </MobileNav>;
  return <VStack className="library" height="100dvh" gap={0}>
    <a className="skip" href="#main-content">본문으로 이동</a>
    <AppShell contentPadding={0} sideNav={sideNav} mobileNav={{breakpoint:'lg',hasToggle:false,content:drawer}}>
      <Workspace/>
    </AppShell>
  </VStack>;
}

createRoot(document.getElementById('app')).render(
  <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
    <Theme theme={promptTheme} mode="light"><App/></Theme>
  </InternationalizationProvider>
);
