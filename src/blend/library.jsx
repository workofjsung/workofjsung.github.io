// Adapted from the Astryx library page template, Copyright (c) Meta Platforms, Inc. and affiliates.
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {Layout, LayoutHeader, LayoutContent} from '@astryxdesign/core/Layout';
import {VStack} from '@astryxdesign/core/Stack';
import {Button} from '@astryxdesign/core/Button';
import {themes, defaultThemeSlug} from '../../astryx-themes.js';
import groups from './catalog.json';
import {gallery, examples} from './reference';
import {Lab} from './lab';
import {Builder} from './builder';

const pages = {library:'용어 사전',lab:'비주얼 랩',builder:'프롬프트 생성기'};
const currentPage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'library';
const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const total = groups.reduce((sum,g)=>sum+g.terms.length,0);
const asset = name => './assets/blend/'+name;

function ImageStrip({index,terms}) {
  const plate = gallery[index];
  if (!plate) return null;
  const visible = plate[1].map((cap,i)=>({cap,i,term:groups[index].terms[i]}))
    .filter(item=>terms.includes(item.term));
  if (!visible.length) return null;
  return <details className="visuals" open><summary>이미지로 보기 · {visible.length}</summary>
    <section className="tiles">{visible.map(({cap,i,term})=><figure key={cap}>
      <img loading="lazy" width="360" height="360" alt={cap} src={asset(plate[0]+'-'+(i+1)+'.webp')}/>
      <figcaption><strong lang="en">{term[0]}</strong> · {term[1]}<p>{cap}</p></figcaption>
    </figure>)}</section></details>;
}
function Glossary({copy,category,setCategory,query,setQuery}) {
  const norm = normalize(query) || query.trim();
  const results=groups.map((group,index)=>{
    const categoryMatches=normalize(group.en+' '+group.ko).includes(norm);
    const terms=group.terms.filter(([en,ko])=>categoryMatches || normalize(en+' '+ko).includes(norm));
    return {group,index,terms};
  }).filter(g=>(category==='all' || Number(category)===g.index) && g.terms.length);
  return <section id="terms" aria-labelledby="terms-title">
    <h2 id="terms-title">용어 사전</h2>
    <section className="filterbar">
      <label>검색<input type="search" value={query} placeholder="한글 또는 영어 · 예: 오크, roughness" onChange={e=>setQuery(e.target.value)}/></label>
      <label>카테고리<select value={category} onChange={e=>setCategory(e.target.value)}>
        <option value="all">전체 카테고리</option>{groups.map((g,i)=><option key={g.en} value={i}>{String(i+1).padStart(2,'0')} · {g.ko}</option>)}
      </select></label>
    </section>
    <p className="count" role="status">{results.length}개 카테고리 · {results.reduce((a,g)=>a+g.terms.length,0)}개 용어</p>
    {!results.length && <section className="empty"><p>일치하는 용어가 없습니다. 검색어나 카테고리를 바꿔 보세요.</p><Button label="검색 초기화" onClick={()=>{setQuery('');setCategory('all')}}/></section>}
    {results.map(({group,index,terms})=><details key={index+'-'+category+'-'+Boolean(norm)} className="group" open={norm || category!=='all' ? true : undefined}>
      <summary><small>{String(index+1).padStart(2,'0')}</small><strong lang="en">{group.en}</strong><em>{group.ko}</em><b>{terms.length}</b></summary>
      <p>{examples[index][0]}</p><blockquote lang="en">{examples[index][1]}</blockquote>
      <ImageStrip index={index} terms={terms}/>
      <dl>{terms.map(([en,ko])=><React.Fragment key={en}><dt lang="en">{en}</dt><dd>{ko}</dd>
        <dd className="copycell"><button type="button" aria-label={en+' 복사'} onClick={()=>copy(en)}>복사</button></dd></React.Fragment>)}</dl>
    </details>)}
  </section>;
}
function App() {
  const [page,setPage]=useState(currentPage),[category,setCategory]=useState('all'),[query,setQuery]=useState('');
  const [notice,setNotice]=useState(''),[manual,setManual]=useState('');
  const timer=useRef(),dialog=useRef(),content=useRef(),termsAnchor=useRef(false);
  useEffect(()=>{
    function navigate(){setPage(currentPage());}
    window.addEventListener('hashchange',navigate);
    return ()=>window.removeEventListener('hashchange',navigate);
  },[]);
  useEffect(()=>{
    document.title=pages[page]+' · Blender Interior Prompt Library';
    if(termsAnchor.current){document.getElementById('terms')?.scrollIntoView();termsAnchor.current=false}
    else content.current?.scrollIntoView({block:'start'});
  },[page]);
  function browse(index){
    setQuery('');setCategory(String(index));
    if(page==='library') requestAnimationFrame(()=>document.getElementById('terms').scrollIntoView());
    else {termsAnchor.current=true;location.hash='library'}
  }
  async function copy(value){
    try {await navigator.clipboard.writeText(value);setNotice('클립보드에 복사했습니다.');clearTimeout(timer.current);timer.current=setTimeout(()=>setNotice(''),2200);}
    catch {setManual(value);dialog.current.showModal();requestAnimationFrame(()=>dialog.current.querySelector('textarea').select());}
  }
  const nav=<header className="mast"><a className="brand" href="./" lang="en">Work of J Sung</a>
    <nav aria-label="인테리어 도구">{Object.entries(pages).map(([id,label])=><a key={id} href={'#'+id} aria-current={page===id?'page':undefined}>{label}</a>)}</nav></header>;
  return <section className="atlas-frame">
    <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();content.current.focus()}}>본문으로 이동</a>
    <Layout contentWidth="76rem" header={<LayoutHeader hasDivider padding={6}>{nav}</LayoutHeader>} content={<LayoutContent role="main" padding={6}>
    <article className="atlas" ref={content} id="main-content" tabIndex="-1">
      <section hidden={page!=='library'}><VStack gap={6}>
        <header className="hero"><section><p className="kicker" lang="en">Blender / Interior reference</p>
          <h1 lang="en">Interior Prompt<br/><i>Library</i></h1>
          <p className="lead">공간의 치수부터 빛의 방향까지, 인테리어 장면을 설계하는 {total}개의 한영 용어.</p>
          <a className="cta" href="#builder">프롬프트 만들기 <b aria-hidden="true">↗</b></a></section>
          <figure><img width="1400" height="933" fetchPriority="high" src={asset('interior.webp')} alt="낮은 오크 소파와 트래버틴 테이블이 있는 거실에 옆 창으로 긴 그림자가 드리워진 모습"/>
            <figcaption lang="en">Living room · Oak, linen &amp; travertine</figcaption></figure></header>
        <section className="quick" aria-label="이미지로 탐색">
          {[[1,'스타일','styles-2'],[6,'소재','materials-3'],[10,'조명','lighting-2']].map(([i,label,img])=><button key={i} onClick={()=>browse(i)}>
            <img src={asset(img+'.webp')} alt="" width="72" height="72"/><strong>{label}</strong><small lang="en">{groups[i].en}</small><b aria-hidden="true">↘</b></button>)}
        </section>
        <Glossary {...{copy,category,setCategory,query,setQuery}}/>
        <details className="notes"><summary>이 용어집을 활용하는 방법</summary><p>Blender에서 거실, 주방, 침실을 자연어로 제작할 때는 공간 구조, 가구 배치, 건축 요소, 소재, 조명, 카메라, 모델링 및 렌더링 용어를 함께 사용하세요. 추상적인 감성 표현에 물리적인 형태와 공간의 관계를 더하면 지시가 구체적이 됩니다.</p><p>Blender와 MCP를 연동할 때는 Spatial Layout, Architectural Elements, Geometry &amp; Modeling, Object Placement &amp; Relationships를 먼저 참고하세요. 실제 치수, 구조, 오브젝트 사이의 관계와 이후 편집 가능성까지 지정할 수 있습니다.</p></details>
      </VStack></section>
      <section hidden={page!=='lab'}><Lab copy={copy} browse={browse}/></section>
      <section hidden={page!=='builder'}><Builder copy={copy}/></section>
      <footer><a href="./">Work of J Sung</a><a href="./prompt.html" lang="en">Image Keywords ↗</a></footer>
    </article></LayoutContent>}/>
    <p className="toast" role="status">{notice}</p>
    <dialog ref={dialog}><h2>텍스트 복사</h2><label>선택된 텍스트를 복사하세요.<textarea rows="6" value={manual} readOnly/></label><button onClick={()=>dialog.current.close()}>닫기</button></dialog>
  </section>;
}
createRoot(document.getElementById('app')).render(<Theme theme={themes[defaultThemeSlug]} mode="light"><App/></Theme>);
