// Adapted from the Astryx library page template, Copyright (c) Meta Platforms, Inc. and affiliates.
import React from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Grid} from '@astryxdesign/core/Grid';
import {Text} from '@astryxdesign/core/Text';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Section} from '@astryxdesign/core/Section';
import {Copy} from 'lucide-react';
import {GroupTitle, Terms} from '../library-ui';
import {SaveTerm} from '../saved-terms';
import groups from './catalog.json';
import {gallery, examples} from './reference';

const highlights = [
  {index:1, title:'스타일', images:['interior']},
  {index:6, title:'소재', images:['materials-2','materials-3','materials-9']},
  {index:10, title:'조명', images:['lighting-2']}
];

function Highlights({browse,mobile}) {
  return <Grid columns={3} gap={mobile?2:5} aria-label="이미지로 탐색">
    {highlights.map(({index,title,images})=><ClickableCard key={index} padding={0} width="100%"
      label={title+' · '+groups[index].en} onClick={()=>browse(index)}>
      <VStack gap={0}>
        <AspectRatio ratio={mobile?1.4:3.2}>
          <section className="montage">{images.map(name=>
            <img key={name} src={'../assets/blend/'+name+'.webp'} alt=""/>)}</section>
        </AspectRatio>
        <HStack padding={mobile?2:3} align="center" justify={mobile?'center':'between'}>
          <HStack gap={2} align="center">
            <Text weight="semibold">{title}</Text>
            {!mobile && <Text color="secondary" lang="en">{groups[index].en}</Text>}
          </HStack>
          {!mobile && <Text color="secondary" aria-hidden="true">↗</Text>}
        </HStack>
      </VStack>
    </ClickableCard>)}
  </Grid>;
}

function ImageStrip({index,terms,expanded}) {
  const plate=gallery[index];
  if (!plate) return null;
  const visible=plate[1].map((cap,i)=>({cap,i,term:groups[index].terms[i]}))
    .filter(item=>terms.includes(item.term));
  if (!visible.length) return null;
  return <Collapsible defaultIsOpen={expanded} trigger={'이미지로 보기 · '+visible.length}>
    <Carousel hasSnap gap={4} label={groups[index].ko+' 이미지 비교'}>
      {visible.map(({cap,i,term})=><VStack as="figure" key={term[0]} gap={2} width="min(16rem, 70vw)">
        <AspectRatio ratio={1.38} fit="cover" className="photo">
          <img loading="lazy" alt={cap} src={'../assets/blend/'+plate[0]+'-'+(i+1)+'.webp'}/>
        </AspectRatio>
        <VStack as="figcaption" gap={1}>
          <Text weight="semibold">{term[0]} · {term[1]}</Text>
          <Text color="secondary">{cap}</Text>
        </VStack>
      </VStack>)}
    </Carousel>
  </Collapsible>;
}

export function Glossary({saved,matches,view,copy,mobile,category,browse,limit}) {
  const {results,norm}=matches;
  let remaining=limit;
  function actions(item) {
    return <HStack className="row-actions" align="center" gap={1}>
      <IconButton label={item.en+' 영어 복사'} tooltip="영문 용어 복사" icon={<Icon icon={Copy}/>}
        variant="ghost" size="sm" onClick={()=>copy(item.en)}/>
      <SaveTerm saved={saved} en={item.en}/>
    </HStack>;
  }
  return <>
    {!norm && category===-1 && <Highlights mobile={mobile} browse={browse}/>}
    {results.map(({group,index,items,terms})=>{
      if (remaining<=0) return null;
      const shown=items.slice(0,remaining);
      remaining-=shown.length;
      return <VStack as="section" key={index} gap={3}>
        <GroupTitle count={items.length}>{group.ko} / {group.en}</GroupTitle>
        <ImageStrip key={category+'-'+Boolean(norm)} index={index} terms={terms.slice(0,shown.length)} expanded={category!==-1 || Boolean(norm)}/>
        <Terms items={shown} {...{copy,view,actions}}/>
        {shown.length===items.length && <Collapsible trigger="설명과 사용 예시" defaultIsOpen={false}>
          <VStack gap={3}>
            <Text>{examples[index][0]}</Text>
            <Section variant="muted" padding={4}>
              <HStack align="center" justify="between" gap={2}>
                <Text lang="en">{examples[index][1]}</Text>
                <IconButton label={group.ko+' 예시 복사'} icon={<Icon icon={Copy}/>} onClick={()=>copy(examples[index][1])}/>
              </HStack>
            </Section>
          </VStack>
        </Collapsible>}
      </VStack>;
    })}
    {!norm && limit>=matches.count && <Collapsible defaultIsOpen={false} trigger="이 용어집을 활용하는 방법">
      <VStack gap={3}>
        <Text>Blender에서 거실, 주방, 침실을 자연어로 제작할 때는 공간 구조, 가구 배치, 건축 요소, 소재, 조명, 카메라, 모델링 및 렌더링 용어를 함께 사용하세요. 추상적인 감성 표현에 물리적인 형태와 공간의 관계를 더하면 지시가 구체적이 됩니다.</Text>
        <Text>Blender와 MCP를 연동할 때는 Spatial Layout, Architectural Elements, Geometry &amp; Modeling, Object Placement &amp; Relationships를 먼저 참고하세요. 실제 치수, 구조, 오브젝트 사이의 관계와 이후 편집 가능성까지 지정할 수 있습니다.</Text>
      </VStack>
    </Collapsible>}
  </>;
}
