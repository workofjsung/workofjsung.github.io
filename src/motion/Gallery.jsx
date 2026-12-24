import React from 'react';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Divider} from '@astryxdesign/core/Divider';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Copy} from 'lucide-react';
import {studies, promptSuffix, example, glossary} from './content';

const number = n => String(n).padStart(2,'0');
const columns = {minWidth:280, max:3};
const anchor = {scrollMarginTop:'var(--spacing-4)'};

function Prompt({text, copy}) {
  return <VStack gap={3} align="start" padding={4}
    style={{background:'var(--color-background-body)', borderRadius:'var(--radius-element)', wordBreak:'normal'}}>
    <Text as="p" type="code" size="sm" lang="en">{text}</Text>
    <Button label="영문 복사" size="sm" icon={<Icon icon={Copy}/>} onClick={()=>copy(text)}/>
  </VStack>;
}

function Study({index, small, copy}) {
  const [en,ko,description,prompt] = studies[index];
  return <VStack as="article" id={'m'+(index+1)} gap={3} style={anchor}>
    <canvas width={index?1000:small?1300:2400} height={index?600:780} aria-label={ko}
      style={{width:'100%', height:'auto', borderRadius:'var(--radius-container)'}}/>
    <VStack gap={1}>
      <HStack align="center" gap={2}>
        <Text type="code" color="secondary">{number(index+1)}</Text>
        <Heading level={2} weight="semibold">{ko}</Heading>
      </HStack>
      <Text weight="medium" color="secondary">{en}</Text>
    </VStack>
    <Text as="p">{description}</Text>
    <VStack gap={0} style={{marginTop:'auto'}}>
      <Divider/>
      <Collapsible defaultIsOpen={false} trigger={
        <HStack as="span" paddingBlock={3}><Text weight="semibold">영문 프롬프트</Text></HStack>
      }>
        <Prompt text={prompt+promptSuffix} copy={copy}/>
      </Collapsible>
    </VStack>
  </VStack>;
}

export function Glossary() {
  return <VStack id="terms" as="section" gap={5} style={anchor}>
    <Text>영문 용어를 누르면 해당 애니메이션으로 이동합니다. <Link href="#dictionary" hasUnderline>모션 용어 사전</Link> · <Link href="#liquid-terms" hasUnderline>리퀴드 모션 용어와 표현</Link> · <Link href="#gradient-terms" hasUnderline>그라데이션 모션 용어와 표현</Link></Text>
    <Grid columns={columns} gap={5}>
      {glossary.map(([id,en,ko,description])=><VStack key={en} gap={2}>
        <Divider/>
        <HStack align="center" justify="between" gap={2}>
          <Link href={'#m'+id} weight="semibold" size="lg">{en} ↗ {number(id)}</Link>
          <Text color="secondary">{ko}</Text>
        </HStack>
        <Text as="p">{description}</Text>
      </VStack>)}
    </Grid>
  </VStack>;
}

export function Direction({copy}) {
  return <VStack as="section" id="direction" gap={4} style={anchor} maxWidth="48rem">
    <Heading level={2}>움직임을 구체적으로 지시하는 법</Heading>
    <Text as="p">대상과 배열 → 변형되는 부분 → 방향과 범위 → 속도와 시차 → 고정할 요소 → 반복 조건 순으로 씁니다.</Text>
    <Text as="p">예를 들어 “유기적으로 모인다”에서 <Text weight="semibold">양 끝을 고정하고 선의 중간만 모으면</Text> <Link href="#m1" hasUnderline>01</Link>의 잘록한 곡선이 생깁니다. <Text weight="semibold">선 전체를 중심으로 이동하면</Text> <Link href="#m4" hasUnderline>04</Link>처럼 평행한 띠가 됩니다.</Text>
    <Text as="p">Amplitude는 흔들리는 폭, Wavelength는 파봉 사이의 거리, Phase offset은 이웃한 선의 움직임이 어긋나는 정도입니다. Ease in/out은 출발과 도착을 부드럽게 하고, Linear는 일정한 속도를 유지합니다.</Text>
    <Heading level={2}>이미지 기반 연출 예시</Heading>
    <Text as="p"><Link href="#m1" hasUnderline>01</Link>의 수렴에 <Link href="#m3" hasUnderline>03</Link>의 위상차와 <Link href="#m9" hasUnderline>09</Link>의 유기적인 흐름을 섞어 보세요. 원본 이미지에서 선의 굵기와 배경을 유지할 때 쓰는 프롬프트입니다.</Text>
    <Prompt text={example} copy={copy}/>
    <Link href="#liquid-prompts" hasUnderline>리퀴드 모션 프롬프트와 3초 로고 연출 보기</Link>
    <Link href="#gradient-prompts" hasUnderline>그라데이션 모션 한영 프롬프트 보기</Link>
  </VStack>;
}

export function Gallery({small, copy}) {
  return <>
    <HStack wrap="wrap" gap={3}>
      <Link href="#study" weight="semibold" hasUnderline>속도와 순서 비교</Link>
      <Link href="#dictionary" hasUnderline>모션 용어 사전</Link>
      <Link href="#resources" hasUnderline>학습 자료와 레퍼런스</Link>
      <Link href="#course" hasUnderline>8주 스터디</Link>
    </HStack>
    <Study index={0} small={small} copy={copy}/>
    <Grid columns={columns} columnGap={4} rowGap={6}>
      {studies.slice(1).map(([en],i)=><Study key={en} index={i+1} copy={copy}/>)}
    </Grid>
  </>;
}
