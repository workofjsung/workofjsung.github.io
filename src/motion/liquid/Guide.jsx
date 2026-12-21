import React from 'react';
import {VStack,HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading,Text} from '@astryxdesign/core/Text';
import {Divider} from '@astryxdesign/core/Divider';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Copy} from 'lucide-react';
import {terms,reading,phrases,timing,logo,prompts,fixes,watch} from './content';

export const columns={minWidth:285,max:3};
const pairs={minWidth:300,max:2};
export function Prompt({ko,en,copy,label='한영 프롬프트'}) {
  return <VStack gap={0} style={{marginTop:'auto'}}>
    <Divider/>
    <Collapsible defaultIsOpen={false} trigger={<HStack paddingBlock={3}><Text weight="semibold">{label}</Text></HStack>}>
      <VStack align="start" gap={3} padding={4}
        style={{background:'var(--color-background-body)',borderRadius:'var(--radius-element)'}}>
        {ko && <>
          <Text as="p">{ko}</Text>
          <Button size="sm" icon={<Icon icon={Copy}/>} label="한국어 복사" onClick={()=>copy(ko)}/>
        </>}
        <Text type="code" as="p" size="sm" lang="en" style={{wordBreak:'normal'}}>{en}</Text>
        <Button size="sm" icon={<Icon icon={Copy}/>} label="영문 복사" onClick={()=>copy(en)}/>
      </VStack>
    </Collapsible>
  </VStack>;
}

export function Terms() {
  return <>
    <Heading level={2}>물성과 움직임</Heading>
    <Text as="p">“더 쫀득하게”를 두 가지 질문으로 나눠 보세요. 꼬리는 얼마나 길게 늘어나나요? 끊어진 끝은 얼마나 빨리 돌아오나요?</Text>
    <Grid columns={pairs} gap={5}>
      {terms.map(([ko,en,desc])=><VStack key={ko} gap={2}>
        <Divider/><Text weight="semibold" size="lg">{ko}</Text>
        <Text color="secondary" lang="en">{en}</Text><Text as="p">{desc}</Text>
      </VStack>)}
    </Grid>
    <Heading level={2}>영어로 움직임 묘사하기</Heading>
    <Grid columns={pairs} columnGap={6} rowGap={3}>
      {phrases.map(([ko,en])=><VStack key={en} gap={2}>
        <Divider/><Text weight="medium">{ko}</Text><Text color="secondary" lang="en">{en}</Text>
      </VStack>)}
    </Grid>
    <Heading level={2}>더 읽어보기</Heading>
    <HStack gap={4} wrap="wrap">{reading.map(([name,url])=><Link key={url} href={url} isExternalLink>{name}</Link>)}</HStack>
  </>;
}

export function Prompts({copy}) {
  return <VStack maxWidth="52rem" gap={4}>
    <Heading level={2}>동작을 순서대로 지시하기</Heading>
    <Text as="p">시각 스타일 → 재질과 모양 → 이동 방향 → 접촉과 변형 → 반동 → 최종 상태 → 카메라 순으로 적습니다. 꼬리가 얼마나 늦게 따라오는지, 마지막 모양을 얼마나 유지할지 구체적으로 써 보세요.</Text>
    <Text as="p">이미지가 있다면 구도와 색이 정해져 있으므로 움직임과 카메라에 집중하세요. 예를 들어 “양쪽 방울이 중앙에서 붙는다. 하나가 된 외곽선이 네 방향으로 늘어나 별이 된다. 카메라는 고정한다.”</Text>
    <Link href="https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide" isExternalLink>Runway 이미지 기반 영상 가이드</Link>
    <Heading level={2}>3초 로고 등장 장면</Heading>
    <Text color="secondary">24fps 기준 편집 예시입니다. 생성 모델에 따라 시간 제어의 정밀도가 달라집니다.</Text>
    {timing.map(([frame,action])=><HStack gap={5} key={frame}>
      <Text type="code" textWrap="nowrap">{frame}</Text><Text>{action}</Text>
    </HStack>)}
    <Prompt label="로고 등장 프롬프트" ko={logo[0]} en={logo[1]} copy={copy}/>
    <Text as="p">정확한 로고가 필요하면 액체가 차오르는 흑백 영상을 만들고 원본 로고에 매트로 적용하세요. 마지막 정지 시간은 편집 단계에서 맞출 수 있습니다.</Text>
    <Heading level={2}>스타일별 프롬프트</Heading>
    {prompts.map(([label,ko,en])=><Prompt key={label} {...{label,ko,en,copy}}/>)}
    <Text><Link href="#liquid" hasUnderline>기본 동작</Link>과 <Link href="#liquid-materials" hasUnderline>재질 비교</Link>에서도 각 예시의 문장을 복사할 수 있습니다.</Text>
  </VStack>;
}

export function Guide() {
  return <>
    <Heading level={2}>제작할 때 자주 막히는 부분</Heading>
    <Grid columns={pairs} gap={5}>
      {fixes.map(([title,desc,links])=><VStack key={title} gap={2}>
        <Divider/><Text weight="semibold" size="lg">{title}</Text><Text as="p">{desc}</Text>
        {links.map(([url,label])=><Link key={url} href={url} isExternalLink>{label}</Link>)}
      </VStack>)}
    </Grid>
    <Heading level={2}>레퍼런스에서 볼 장면</Heading>
    <Grid columns={pairs} gap={5}>
      {watch.map(([title,url,desc],i)=><VStack key={url} gap={2}>
        <Divider/><Link href={url} weight="semibold" isExternalLink>{title}</Link><Text as="p">{desc}</Text>
        {i===0 && <Link href="https://lesterbanks.com/2020/01/animating-the-perfect-water-splash-frame-by-frame/" isExternalLink>강의 소개</Link>}
      </VStack>)}
    </Grid>
    <Text weight="semibold">추가 검색어</Text>
    <Text color="secondary" lang="en">liquid coiling · droplet breakup slow motion · hand drawn 2D FX splash · ink bloom macro · liquid typography morph · liquid matte transition</Text>
  </>;
}
