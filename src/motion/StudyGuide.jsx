import React,{useState} from 'react';
import {VStack,HStack} from '@astryxdesign/core/Stack';
import {Heading,Text} from '@astryxdesign/core/Text';
import {Selector} from '@astryxdesign/core/Selector';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {List,ListItem} from '@astryxdesign/core/List';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Icon} from '@astryxdesign/core/Icon';
import {Search,Copy,Download,BookText,Clapperboard,Library,CalendarDays,Activity} from 'lucide-react';
import {read,save} from '../library-ui';
import {TimingLab} from './TimingLab';
import {resources} from './resources';
import {principles,vocabulary,production,weeks,questions,keywords} from './lessons';

const count=data=>Object.values(data).flat().length;
const num=i=>String(i+1).padStart(2,'0');
const normal=s=>s.toLowerCase().replace(/[\s.·-]/g,'');
const aliases={
  나이키:'nike', 샤넬:'chanel', 삼성:'samsung', 인스타그램:'instagram', 메타:'meta', 구글:'google',
  블렌더:'blender', 어도비:'adobe', 애프터이펙트:'aftereffects', 에펙:'aftereffects',
  스튜디오덤바:'studiodumbar', 오디너리포크:'ordinaryfolk', 디아이에이:'dia', 필드:'fieldio',
  모그:'mogg', 비메오:'vimeo', 비핸스:'behance', 드리블:'dribbble', 타이포:'typography'
};
const topics={...vocabulary,'검색 키워드':keywords.map(([name,words])=>[words,name])};
export const guidePages={
  study:{title:'모션 기본 원리',subtitle:'속도와 순서 비교 · 애니메이션 12원칙',icon:Activity,View:Basics},
  dictionary:{title:'모션 용어 사전',subtitle:'한영 용어 '+count(vocabulary)+'개 · 검색 키워드 16세트',icon:BookText,View:Dictionary},
  production:{title:'제작과 브랜드 모션',subtitle:'제작 과정 · After Effects · 브랜드 가이드',icon:Clapperboard,View:Production},
  resources:{title:'학습 자료와 레퍼런스',subtitle:Object.keys(resources).length+'개 분야 · 링크 '+count(resources)+'개',icon:Library,View:Resources},
  course:{title:'8주 스터디',subtitle:'주 3회 · 회당 1시간 · 레퍼런스 분석',icon:CalendarDays,View:Course}
};

function Basics({small,copy}) {
  return <>
    <Text as="p">슬라이더를 30프레임에 맞춰 점의 위치를 비교하세요. 라인 실습에서는 시작 순서만 바꿔도 파동의 방향이 달라집니다.</Text>
    <TimingLab small={small}/>
    <Text as="p">동작이 시작되고 끝나는 시점은 <Text weight="semibold">Timing</Text>, 프레임마다 이동한 거리는 <Text weight="semibold">Spacing</Text>입니다. After Effects의 값 그래프는 속성값을, 속도 그래프는 그 값의 변화율을 보여줍니다.</Text>
    <HStack gap={4} wrap="wrap">
      <Link href="#m3" hasUnderline>위상차 실습</Link>
      <Link href="#m10" hasUnderline>탄성과 감쇠 실습</Link>
      <Link href="https://easings.net/ko" isExternalLink>속도 곡선 비교</Link>
    </HStack>
    <Heading level={2}>애니메이션의 12가지 원칙</Heading>
    <List hasDividers edge="flush">
      {principles.map(([en,ko,desc],i)=><ListItem key={en} startContent={<Text type="code" color="secondary">{num(i)}</Text>}
        align="start" label={<Text weight="semibold">{ko} · {en}</Text>} description={<Text color="secondary">{desc}</Text>}/>)}
    </List>
    <Heading level={2}>라인 모션 연출 예시</Heading>
    <Text as="p">중앙에 가까운 선부터 움직이고, 선마다 위상과 가감속을 달리해 수렴과 확산을 반복합니다.</Text>
    <Example copy={copy} value="Animate concentric waves with a center-out stagger. Vary phase offsets, acceleration and deceleration independently across the lines. Alternate expansion and contraction in a seamless loop. Keep stroke width and camera fixed."/>
    <Link href="#direction" hasUnderline>프롬프트 작성법 보기</Link>
  </>;
}

function Example({value,copy}) {
  return <VStack align="start" gap={3} padding={4} style={{background:'var(--color-background-body)',borderRadius:'var(--radius-element)'}}>
    <Text type="code" lang="en" size="sm">{value}</Text>
    <Button label="영문 복사" size="sm" onClick={()=>copy(value)}/>
  </VStack>;
}

function Catalog({data,small,hint,renderRow}) {
  const [group,setGroup]=useState('all');
  const [query,setQuery]=useState('');
  const options=[{label:'전체 분야',value:'all'},...Object.keys(data).map(value=>({value,label:value}))];
  const term=normal(query);
  const alias=Object.hasOwn(aliases,term)?aliases[term]:null;
  function matches(name,row) {
    const text=normal([name,...row].join(' '));
    return text.includes(term)||(alias&&text.includes(alias));
  }
  const results=Object.entries(data).filter(([name])=>group==='all'||group===name)
    .map(([name,rows])=>[name,rows.filter(row=>matches(name,row))])
    .filter(([,rows])=>rows.length);
  return <VStack gap={4} className="catalog">
    <VStack gap={2} className="toolbar" paddingBlock={3}>
      <HStack gap={2} wrap={small?'wrap':'nowrap'} align="center">
        <TextInput type="search" label="검색" placeholder={hint} value={query} onChange={setQuery} isLabelHidden hasClear
          startIcon={<Icon icon={Search}/>} width="100%"/>
        <Selector label="분야 선택" isLabelHidden value={group} onChange={setGroup} options={options} width={small?'100%':'18rem'}/>
      </HStack>
      <HStack justify="between" align="center" gap={2}>
        <Text role="status" color="secondary" size="sm">검색 결과 {results.reduce((sum,[,rows])=>sum+rows.length,0)}개</Text>
        {(query||group!=='all')&&<Button label="전체 보기" variant="ghost" size="sm" onClick={()=>{setQuery('');setGroup('all');}}/>}
      </HStack>
    </VStack>
    {!results.length&&<Text>검색 결과가 없습니다. 다른 검색어를 입력하거나 전체 분야를 선택하세요.</Text>}
    {results.map(([name,rows])=><VStack key={name} as="section" gap={2}>
      <Heading level={2}>{name}</Heading>
      <List hasDividers edge="flush">{rows.map((row,i)=>renderRow(row,i,name))}</List>
    </VStack>)}
  </VStack>;
}

function Dictionary({small,copy}) {
  return <>
    <Text>영문을 복사해 검색이나 프롬프트에 활용하세요. <Link href="#terms" hasUnderline>라인</Link> · <Link href="#liquid-terms" hasUnderline>리퀴드</Link> · <Link href="#gradient-terms" hasUnderline>그라데이션</Link> 실습 용어도 확인할 수 있습니다.</Text>
    <Catalog data={topics} small={small} hint="용어 또는 키워드 검색" renderRow={([en,ko,desc,href],i,name)=>
      <ListItem key={en} label={<Text weight="semibold" lang="en">{en}</Text>}
        description={<VStack gap={1} align="start"><Text>{ko}{desc?' · '+desc:''}</Text>
          {href&&<Link href={href} hasUnderline size="sm">모션 보기</Link>}</VStack>}
        endContent={<Button label="복사" aria-label={(name==='검색 키워드'?ko:en)+' 복사'} size="sm" variant="ghost" onClick={()=>copy(en)}/>}/>}/>
  </>;
}

function Production({small}) {
  return <>
    <Text as="p">첫 실습은 1920 × 1080, 30fps, 5초로 시작해 보세요. Illustrator에서 만든 선을 After Effects로 옮겨 경로를 그리고 반복한 뒤 제품 장면에는 Blender로 조명과 카메라를 더합니다.</Text>
    <Catalog data={production} small={small} hint="제작 단계, 도구, 브랜드 규칙 검색" renderRow={([en,desc],i)=>
      <ListItem key={en} align="start" startContent={<Text type="code" color="secondary">{num(i)}</Text>}
        label={<Text weight="semibold">{en}</Text>} description={<Text color="secondary">{desc}</Text>}/>}/>
    <Link href="#resources" hasUnderline>브랜드 가이드와 제작 사례 찾기</Link>
  </>;
}

function downloadBookmarks() {
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const lines=['<!DOCTYPE NETSCAPE-Bookmark-file-1>','<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    '<TITLE>Motion Graphics</TITLE>','<H1>Bookmarks</H1>','<DL><p>','    <DT><H3>Motion Graphics</H3>','    <DL><p>'];
  Object.entries(resources).forEach(([name,items],i)=>{
    lines.push('        <DT><H3>'+num(i)+' '+escape(name)+'</H3>','        <DL><p>');
    for(const [title,href] of items) lines.push('            <DT><A HREF="'+escape(href)+'">'+escape(title)+'</A>');
    lines.push('        </DL><p>');
  });
  lines.push('    </DL><p>','</DL><p>','');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/html;charset=utf-8'}));
  a.download='Motion-Graphics-Bookmarks.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

function Resources({small}) {
  return <>
    <HStack align="center" justify="between" wrap="wrap" gap={3}>
      <Text>제목을 누르면 새 탭에서 열립니다.</Text>
      <Button label="전체 크롬 북마크 다운로드" icon={<Icon icon={Download}/>} onClick={downloadBookmarks}/>
    </HStack>
    <Text as="p" size="sm" color="secondary">컴퓨터에서 Chrome 북마크 관리자를 열고 더보기 메뉴의 ‘북마크 가져오기’에서 내려받은 HTML 파일을 선택하세요.</Text>
    <Catalog data={resources} small={small} hint="사이트, 스튜디오, 작품명 검색" renderRow={([title,url,note])=>
      <ListItem key={url} label={<Link href={url} isExternalLink newTabLabel="새 탭에서 열기" weight="semibold">{title}</Link>}
        description={<Text color="secondary">{note}</Text>}/>}/>
  </>;
}

const progressKey='motion-study-weeks-v1';
function Course({copy}) {
  const [done,setDone]=useState(()=>{
    const saved=read(progressKey,[]);
    return weeks.map((_,i)=>saved?.[i]===true);
  });
  function mark(i,checked){
    const next=done.map((v,j)=>i===j?checked:v);
    setDone(next); save(progressKey,next);
  }
  return <>
    <Text as="p">매주 첫날은 작품 분석, 둘째 날은 동작 실습, 셋째 날은 내 디자인에 적용하는 데 한 시간씩 씁니다. 완료 표시는 이 브라우저에 저장됩니다.</Text>
    <Heading level={2}>주차별 과제 · {done.filter(Boolean).length} / 8 완료</Heading>
    <List edge="flush" hasDividers>
      {weeks.map(([title,topic,task,label,url],i)=><ListItem key={title} align="start"
        label={<CheckboxInput label={(i+1)+'주차 · '+title} value={done[i]} onChange={v=>mark(i,v)}/>}
        description={<VStack gap={2} align="start">
          <Text color="secondary" size="sm">{topic}</Text><Text>{task}</Text>
          <Link href={url} isExternalLink={url.startsWith('https:')} hasUnderline>{label}</Link>
        </VStack>}/>)}
    </List>
    <HStack align="center" justify="between" wrap="wrap" gap={3}>
      <Heading level={2}>레퍼런스 분석 질문</Heading>
      <Button label="분석 양식 복사" icon={<Icon icon={Copy}/>} onClick={()=>copy(['작품명','링크',...questions.map(([en,q])=>en+' · '+q)].join('\n\n'))}/>
    </HStack>
    <List edge="flush" hasDividers>{questions.map(([en,question])=>
      <ListItem key={en} label={<Text weight="semibold">{en}</Text>} description={<Text>{question}</Text>}/>)}</List>
    <Text as="p">다음 프로젝트는 브랜드 모션 가이드, 생성형 웹 배경, 3D 제품과 패키지 영상 중 하나를 선택하고 같은 디자인 규칙을 다른 화면 비율에도 적용해 보세요.</Text>
  </>;
}
