// Adapted from the Astryx dashboard template, Copyright (c) Meta Platforms, Inc. and affiliates.
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import korean from '@astryxdesign/core/locales/ko-KR.generated.js';
import {themes,defaultThemeSlug} from '../../astryx-themes.js';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {AppShell} from '@astryxdesign/core/AppShell';
import {SideNav,SideNavHeading,SideNavSection,SideNavItem} from '@astryxdesign/core/SideNav';
import {Layout,LayoutContent,LayoutFooter} from '@astryxdesign/core/Layout';
import {HStack,VStack,StackItem} from '@astryxdesign/core/Stack';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Text,Heading} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {TabList,Tab} from '@astryxdesign/core/TabList';
import {Link} from '@astryxdesign/core/Link';
import {Table,proportional} from '@astryxdesign/core/Table';
import {SegmentedControl,SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {NumberInput} from '@astryxdesign/core/NumberInput';
import {Selector} from '@astryxdesign/core/Selector';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {List,ListItem} from '@astryxdesign/core/List';
import {rateLabel,reportingYear,revenueSeries,periodTotals,platforms,validate,number as n,sum,krw,usd,pct,growth,div,profit,plan,checks} from './model.mjs';

const endpoint='https://script.google.com/macros/s/AKfycbwTUArjLQ0k4Ryq0rSY3ZgjbCNRl9IGBM1HrrouUfu70ejOAW0wGpNsrEvD-waicHrnDA/exec';
const stockRate='스톡 매출은 1달러당 '+rateLabel+'으로 환산합니다.';
const source=new URLSearchParams(location.search).get('source');
const live=source==='sheets'&&window.parent!==window;
const openPrivate=window.top===window&&source!=='file';
const sections=['사업 개요','플랫폼 비교','사업 손익','목표 계획','데이터 검산'];
const icons=['viewColumns','arrowsUpDown','funnel','calendar','checkDouble'];
const blue='var(--color-data-categorical-blue)';
const sub=text=><Text type="supporting" color="secondary">{text}</Text>;
const amount=x=>x==null?'산출 불가':n(x)+'건';
function Row({children}){return <HStack align="center" justify="between" gap={2} wrap="wrap">{children}</HStack>}
function Title({children,action=null}){return <Row><Heading level={2}>{children}</Heading>{action}</Row>}
function Figure({row,compact=false}){
  const [label,value,foot]=row;
  return <VStack gap={compact?1:2}>
    <Text color="secondary" weight="medium">{label}</Text>
    <Text weight="semibold" size={compact?'xl':'3xl'}>{value}</Text>
    {sub(foot)}
  </VStack>
}
function Figures({rows}){
  const compact=useMediaQuery('(max-width: 44rem), (min-width: 55rem) and (max-width: 64rem)');
  const tiny=useMediaQuery('(max-width: 23rem)');
  if(compact)return <Card padding={4}><VStack gap={3} aria-live="polite">
    <Figure row={rows[0]}/><Divider/>
    <Grid columns={tiny&&rows[1][1].length>6?1:2} gap={3}>
      {rows.slice(1).map(row=><Figure key={row[0]} row={row} compact/>)}
    </Grid>
  </VStack></Card>;
  return <Grid columns={3} gap={4} aria-live="polite">
    {rows.map(row=><Card key={row[0]} padding={5}><Figure row={row}/></Card>)}
  </Grid>
}
function Records({title,head,rows,note=null,action=null,compact=false,numeric=false}){
  const small=useMediaQuery(numeric?'(max-width: 44rem), (min-width: 55rem) and (max-width: 60rem)':
    head.length===4?'(max-width: 40rem)':'(max-width: 70rem)');
  const columns=head.map((header,i)=>({
    key:'v'+i,header,align:i?'end':'start',
    renderCell:numeric?(row=>row.v0==='합계'?<Text weight="semibold">{row['v'+i]}</Text>:row['v'+i]):undefined,
    width:numeric?undefined:compact?(i===head.length-1?proportional(1.7):undefined):proportional(i?1:1.25)
  }));
  const data=rows.map((r,id)=>({id:String(id),...Object.fromEntries(r.map((v,i)=>['v'+i,v]))}));
  return <VStack gap={4}><Title action={action}>{title}</Title>
    {small&&!compact?<VStack gap={4}>{rows.map(([name,...values],index)=><VStack key={index} gap={2}><Divider/>
      <Text weight="semibold" type="large">{name}</Text>
      {values.map((v,i)=><Row key={i}><Text color="secondary">{head[i+1]}</Text><Text weight={numeric&&name==='합계'?'semibold':'medium'}>{v}</Text></Row>)}
    </VStack>)}</VStack>:<Table aria-label={title} data={data} columns={columns} idKey="id" density="balanced" dividers="rows" hasHover/>}
    {note&&sub(note)}
  </VStack>
}
function Notice({title,body,go}){
  return <Card variant="muted" padding={4}><Row>
    <VStack gap={1}><HStack align="center" gap={2}><Icon icon="info" color="secondary"/><Text weight="semibold">{title}</Text></HStack>
    {sub(body)}</VStack>{go&&<Button label="근거 보기" size="sm" onClick={()=>go(4)}/>}</Row></Card>
}
const orange='var(--color-data-categorical-orange)';
function Legend({color,label,value}){
  return <HStack gap={1} align="center">
    <svg width="0.75rem" height="0.75rem" viewBox="0 0 12 12" aria-hidden="true">
      <rect width="12" height="12" rx="3" fill={color}/>
    </svg>
    <Text type="supporting">{label}</Text>
    <Text type="supporting" weight="semibold">{value}</Text>
  </HStack>
}
function AnnualChart({d,yr,setYear}){
  const [currency,setCurrency]=useState('KRW');
  const won=currency==='KRW',format=won?krw:usd;
  const series=revenueSeries(d,currency).filter((_,i)=>!d.years[i].pending);
  const max=Math.max(...series.map(r=>r.total),1);
  const selected=yr==='all'?series:series.filter(r=>r.year===d.years[yr].y);
  const width=amount=>100*amount/max;
  const period=yr==='all'?'전체':d.years[yr].y+'년';
  return <Card padding={5}><VStack gap={4}>
    <Title action={<SegmentedControl size="sm" label="매출 통화" value={currency} onChange={setCurrency}>
      <SegmentedControlItem label="KRW" value="KRW"/>
      <SegmentedControlItem label="USD" value="USD"/>
    </SegmentedControl>}>연도별 매출</Title>
    <HStack gap={3} wrap="wrap" align="center" aria-live="polite">
      {sub(period)}
      <Legend color={blue} label="스톡" value={format(sum(selected.map(r=>r.stock)))}/>
      {won&&<Legend color={orange} label="외주" value={krw(sum(selected.map(r=>r.external)))}/>}
    </HStack>
    <VStack gap={2}>
      {series.map(({year,stock,external,total})=>{
        const i=d.years.findIndex(r=>r.y===year);
        const description=year+'년 스톡 '+format(stock)+(won&&year<=2026?' · 외주 '+krw(external):'')+' · 합계 '+format(total);
        return <HStack key={year} gap={2} align="center">
          <StackItem size="static"><Button label={String(year)} tooltip={description} size="sm" variant={i===yr?'primary':'ghost'}
            aria-pressed={i===yr} onClick={()=>setYear(i)}/></StackItem>
          <StackItem size="fill">
            <svg width="100%" height="1.15rem" viewBox="0 0 100 16" preserveAspectRatio="none" role="img"
              aria-label={description} style={{cursor:'pointer',display:'block'}} onClick={()=>setYear(i)}>
              <title>{description}</title>
              <rect width="100" height="16" rx="2" fill="var(--color-data-gray-1)"/>
              <rect width={width(stock)} height="16" fill={blue}/>
              {won&&<rect x={width(stock)} width={width(external)} height="16" fill={orange}/>}
            </svg>
          </StackItem>
          <StackItem size="static"><VStack width="5.5rem" align="end"><Text size="sm" weight="semibold">{format(total)}</Text></VStack></StackItem>
        </HStack>
      })}
    </VStack>
    {sub((won?stockRate+' 외주는 원화 기록을 사용합니다.':'플랫폼에 기록된 스톡 매출입니다.')+' 2026년은 부분 집계입니다.'+(reportingYear(d)>2026?' 2027년부터는 스톡 매출만 표시합니다.':''))}
  </VStack></Card>
}
function Commissions({d,yr}){
  const years=revenueSeries(d,'KRW').filter((r,i)=>r.year<=2026&&(yr==='all'||i===yr)).reverse();
  const entries=d.commissions?.filter(c=>yr==='all'||c.year===d.years[yr].y);
  const total=sum(years.map(r=>r.external));
  const action=<Text size="2xl" weight="semibold">{krw(total)}</Text>;
  return <Records title="외주" action={action} compact head={['연도','건수','합계']}
    rows={years.map(({year,external})=>[year+'년',entries?amount(entries.filter(c=>c.year===year).length):'—',krw(external)])}
    note={!entries?'연도별 합계만 있는 파일입니다.':
      'Annual R 기준 · '+entries.length+'건'+(entries.some(c=>c.blank)?' · 금액이 비어 있는 항목은 0원으로 계산했습니다.':'')}/>
}
function MediaResults({r}){
  if(r.pending)return <Notice title={r.y+'년 실적 입력 대기'}
    body="Total 시트에서 Shutterstock, Adobe Stock, Getty의 img와 mov 열에 매출·다운로드·업로드를 입력하세요. YWF와 Creative Market은 기존 단일 열을 사용합니다."/>;
  const groups=[['이미지','image'],['동영상','video'],['유형 미구분','single']];
  const rows=groups.map(([label,type])=>[label,usd(sum(r.media.rev[type])),n(sum(r.media.down[type])),n(sum(r.media.up[type]))]);
  rows.push(['합계',usd(sum(r.rev)),n(sum(r.down)),n(sum(r.up))]);
  return <Records title={r.y+'년 유형별 실적'} head={['유형','매출','다운로드','업로드']} rows={rows}
    note="이미지와 동영상은 Shutterstock, Adobe Stock, Getty의 합계입니다. YWF와 Creative Market은 유형 미구분에 포함됩니다."/>;
}
function Overview({d,yr,setYear,go}){
  const all=yr==='all';
  const r=all?periodTotals(d.years):d.years[yr],t=sum(r.rev),p=profit(d);
  const selected=all?null:p.rows[yr];
  if(r.pending)return <MediaResults r={r}/>;
  const trend=all?'2022–'+reportingYear(d)+'년 · 부분 집계 포함':r.y>=2026?'부분 집계 · 비교 보류':yr?'전년 대비 '+growth(t,sum(d.years[yr-1].rev)):'첫 집계 연도';
  const ranked=platforms(r).map((name,i)=>({name,v:r.rev[i]})).sort((a,b)=>b.v-a.v);
  return <>
    <Figures rows={[
      ['스톡 매출 · USD',usd(t),trend],
      ['다운로드',amount(sum(r.down)),ranked.length+'개 플랫폼 합계'],
      ['업로드',amount(sum(r.up)),'사이트별 등록 건수']
    ]}/>
    <Grid columns={{minWidth:350,max:2,repeat:'fit'}} gap={4}>
      <AnnualChart {...{d,yr,setYear}}/>
      <Card padding={5}><VStack gap={5}>
        <Title action={<Button label="상세 보기" size="sm" onClick={()=>go(1)}/>}>{all?'전체 기간':r.y+'년'} 스톡 매출 비중</Title>
        {ranked.map(({name,v})=><VStack key={name} gap={2}>
          <Row><Text weight="medium">{name}</Text><HStack gap={2} align="center"><Text weight="semibold">{usd(v)}</Text>{sub(pct(div(v,t)))}</HStack></Row>
          <ProgressBar label={name+' 매출 비중'} value={v} max={t||1} isLabelHidden/>
        </VStack>)}
      </VStack></Card>
    </Grid>
    {r.media&&<MediaResults r={r}/>}
    {all||selected?<><Commissions d={d} yr={yr}/>
    <Divider/>
    <Title action={<Button label="손익 분석" onClick={()=>go(2)}/>}>{all?'누적 사업 이익':selected.period+'년 사업 이익'+(selected.partial?' · 부분 집계':'')}</Title>
    <Row><Text size="3xl" weight="semibold">{krw(all?p.total:selected.net)}</Text>
      {sub(all?'2021년부터 2026년 현재까지'+(d.expense!==p.cost?' · 지출 확인 필요':''):
        '합산 매출 '+krw(selected.revenue)+' − 지출 '+krw(selected.cost))}</Row></>:sub('Annual R에 해당 연도의 지출과 외주 항목이 없어 스톡 실적만 표시합니다.')}
  </>
}
function AllYears({d,totals}){
  const {years}=d;
  const names=platforms(totals),total=sum(totals.rev);
  const rows=names.map((name,i)=>[name,usd(totals.rev[i]),pct(div(totals.rev[i],total)),n(totals.down[i]),n(totals.up[i])]);
  rows.push(['합계',usd(total),total?'100%':'—',n(sum(totals.down)),n(sum(totals.up))]);
  return <>
    <Records title={years[0].y+'–'+reportingYear(d)+'년 누적 실적'} head={['플랫폼','매출','매출 비중','다운로드','업로드']} rows={rows}/>
    <Records title="연도별 플랫폼 매출 · USD" head={['연도',...names,'합계']}
      rows={years.filter(r=>!r.pending).reverse().map(r=>[r.y+(r.y>=2026?' · 부분':'년'),...names.map((_,i)=>usd(r.rev[i])),usd(sum(r.rev))])}
      note={d.creativeMarket?'Creative Market은 2026년부터 집계합니다.':null}/>
  </>
}
function Platforms({d,yr,go}){
  const totals=periodTotals(d.years);
  const allYears=yr==='all',r=d.years[yr],total=allYears?null:sum(r.rev);
  if(r?.pending)return <MediaResults r={r}/>;
  const latest=d.years.findLast(row=>!row.pending);
  return <>
    {allYears?<AllYears d={d} totals={totals}/>:<Records title={r.y+'년 플랫폼 실적'} head={['플랫폼','매출','매출 비중','다운로드','업로드','전년 대비']}
      rows={platforms(r).map((x,i)=>[x,usd(r.rev[i]),pct(div(r.rev[i],total)),n(r.down[i]),n(r.up[i]),r.y>=2026?'비교 보류':growth(r.rev[i],d.years[yr-1]?.rev[i])])}/>}
    {(allYears?d.years.filter(row=>row.media):r.media?[r]:[]).map(row=><MediaResults key={row.y} r={row}/>)}
    <Records title="누적 아이템당 매출" head={['플랫폼','누적 매출','아이템 수','누적 USD/개',latest.y+' USD/개']}
      rows={platforms(totals).map((x,i)=>[x,usd(totals.rev[i]),n(d.count[i]),usd(div(totals.rev[i],d.count[i])),usd(div(latest.rev[i],d.count[i]))])}
      note={'2022년부터 '+latest.y+'년까지의 매출을 현재 아이템 수로 나눕니다. 연도 필터와 무관하며 신규 작품당 수익과는 다릅니다.'}/>
    <Button label="등록 수량 검산" onClick={()=>go(4)}/>
  </>
}
function Profit({d,go}){
  const p=profit(d);
  const rows=p.rows.slice().reverse().map(({period,stock,external,revenue,cost,net,partial})=>[
    period+(partial?' · 부분':''),n(stock),n(external),n(revenue),n(cost),n(net)
  ]);
  rows.push(['합계',n(sum(p.rows.map(r=>r.stock))),n(sum(p.rows.map(r=>r.external))),
    n(p.revenue),n(p.cost),n(p.total)]);
  return <>
    <Figures rows={[
      ['누적 매출',krw(p.revenue),'스톡 + 외주 · 2026년 부분 집계 포함'],
      ['누적 지출',krw(p.cost),'이월 적자 제외 · 2026년 부분 집계 포함'],
      ['누적 이익',krw(p.total),'2021년부터 2026년 현재까지']
    ]}/>
    <Records title="연도별 손익 · KRW" numeric head={['기간','스톡 매출','외주 매출','합산','지출','이익']}
      rows={rows}
      note={'이익 = 스톡 매출 + 외주 매출 − 지출. '+stockRate+' 2021–22년 스톡 매출은 2022년 실적 기준입니다. 2026년은 현재까지 입력된 매출과 지출만 포함합니다.'+(d.mediaYears?' 2027년부터의 스톡 실적은 사업 개요에서 확인할 수 있습니다.':'')}/>
    {d.expense!==p.cost&&<Notice title={checks(d)[0][0]} body={checks(d)[0][2]} go={go}/>}
  </>
}
function Planner({d,goal,setGoal}){
  const labels=['보수','기준','도전'],{rows,total}=plan(d,goal);
  return <>
    <Card padding={5}><Row>
      <VStack gap={2}><Text weight="medium">목표 시나리오</Text>
        <SegmentedControl label="목표 시나리오" value={String(d.goals.indexOf(goal))} onChange={i=>setGoal(d.goals[Number(i)])}>
          {labels.map((label,i)=><SegmentedControlItem key={i} value={String(i)} label={label}/>)}
        </SegmentedControl></VStack>
      <NumberInput label="연간 목표 매출 · USD" value={goal} min={0} max={99999999} step={1} width="15rem" onChange={x=>{if(Number.isFinite(x)&&x>=0)setGoal(x)}}/>
    </Row></Card>
    <Figures rows={[[ '월 매출 목표',usd(goal/12),'연간 '+usd(goal)],['연간 등록 추정',amount(total),'사이트별 올림 후 합계'],['월평균 등록',total==null?'—':n(total/12,2)+'건','연간 등록 ÷ 12']]}/>
    <Records title="2027년 플랫폼별 등록 계획" head={['플랫폼','2025 매출 비중','USD/등록','연간 등록','월평균 등록']}
      rows={rows.map(x=>[x.name,pct(x.share),usd(x.unit),amount(x.target),x.target==null?'—':n(x.target/12,2)+'건'])}
      note={'목표 매출에 2025년 매출 비중을 곱하고, 2024–25년 등록당 매출로 나눠 사이트마다 올림합니다. '+(d.creativeMarket?'Creative Market은 2026년에 시작해 추정에서 제외합니다.':'단가가 없으면 추정을 보류합니다.')}/>
    <Notice title="등록 건수와 고유 디자인 수는 다릅니다" body="같은 디자인을 여러 사이트에 올리면 각각 한 건으로 셉니다. 단가에 이전 작품의 매출도 포함되므로 신규 등록의 수익을 보장하지 않습니다."/>
  </>
}
function Audit({d}){
  const totals=periodTotals(d.years);
  return <>
    <List>{checks(d).map(([label,source,description])=><ListItem key={source} label={label}
      description={<VStack gap={1}><Text>{description}</Text>{sub(source)}</VStack>}/>)}</List>
    <Divider/>
    <Records title="업로드 수량 대조" head={['플랫폼','연도별 합계','현재 아이템','차이']}
      rows={platforms(totals).map((x,i)=>{const v=totals.up[i],delta=d.count[i]-v;return [x,n(v),n(d.count[i]),(delta>0?'+':'')+n(delta)]})}
      note={'현재 아이템 수에서 연도별 등록 합계를 뺍니다. 기존 플랫폼은 사업 대시보드 F13:F16을 사용합니다.'+(d.mediaYears?' 2027년부터는 이미지와 동영상 업로드를 더합니다.':'')+(d.creativeMarket?' Creative Market의 현재 아이템 수는 2026년부터의 업로드 합계입니다.':'')}/>
  </>
}

function App({hasUpdate}){
  const mobile=useMediaQuery('(max-width: 55rem)');
  const params=new URLSearchParams(location.search);
  const [page,setPage]=useState(()=>Math.max(0,sections.indexOf(params.get('section'))));
  const [yr,setYear]=useState(()=>/^\d{1,2}$/.test(params.get('year'))?Number(params.get('year')):'all');
  const [d,setData]=useState(null);
  const [goal,setGoal]=useState(null);
  const [error,setError]=useState(''),[loading,setLoading]=useState(live);
  const input=useRef(null), timer=useRef(null), request=useRef(0);
  const go=i=>setPage(i);
  function apply(data){
    setYear(i=>i==='all'||data?.years[i]?i:'all');setData(data);setGoal(data?.goals[1]??null);setError('');setLoading(false);
  }
  async function refresh(){
    setLoading(true);
    if(await hasUpdate()){
      const url=new URL(location.href);
      url.searchParams.set('section',sections[page]);
      url.searchParams.set('year',String(yr));
      url.searchParams.set('v',String(Date.now()));
      location.replace(url);
      return;
    }
    readSheet();
  }
  function readSheet(){
    clearTimeout(timer.current);
    setLoading(true);setError('');
    if(window.parent===window){setLoading(false);setError('본인 전용 Google 화면에서 열어 주세요.');return}
    // The first message never contains any user data. The private wrapper checks the exact origin and frame.
    window.parent.postMessage('investment-read','*');
    timer.current=setTimeout(()=>{setLoading(false);setError('응답 시간이 초과됐습니다. 시트를 다시 불러오세요.')},30000);
  }
  useEffect(()=>{
    if(!live)return;
    function read(event){
      if(event.source!==window.parent||window.parent===window||!/^https:\/\/(?:[a-z0-9-]+-script\.googleusercontent\.com|script\.google\.com)$/.test(event.origin)||event.data?.kind!=='investment-result')return;
      clearTimeout(timer.current);
      try{apply(validate(event.data.payload))}catch{setLoading(false);setError('시트의 읽기 권한, 세 탭의 열 제목과 입력값을 확인하세요.')}
    }
    window.addEventListener('message',read);readSheet();
    return ()=>{clearTimeout(timer.current);window.removeEventListener('message',read)};
  },[]);
  async function openFile(e){
    const file=e.target.files[0];e.target.value='';if(!file)return;
    const id=++request.current;
    try{
      if(file.size>100000)throw Error();
      const result=validate(JSON.parse(await file.text()));
      if(id===request.current)apply(result);
    }catch{if(id===request.current)setError('Investment 집계 JSON 파일을 선택하세요. 기존 화면은 유지됩니다.')}
  }
  const status=live?'Google Sheets · 읽기 전용':d?'내 파일 · 기기에서 열림':'집계 파일 선택';
  const action=live&&parent!==window?<Button label="새로고침" isLoading={loading} onClick={refresh}/>:<Button label="내 시트 열기" variant="primary" href={endpoint} target="_blank" rel="noopener noreferrer" icon={<Icon icon="externalLink"/>}/>;
  const side=<SideNav header={<SideNavHeading heading="Investment"/>}
    footer={<VStack gap={3} padding={3}>
      <Divider/><Text weight="medium">{status}</Text>
      {d?.date&&sub((live?'조회 ':'원본 수정 ')+new Date(d.date).toLocaleString('ko-KR',{timeZone:'Asia/Tokyo'}))}
      {action}
      {!live&&<Link href="./promptlibrary/" color="secondary">Image Keywords ↗</Link>}
    </VStack>}>
    <SideNavSection title="사업 관리" isHeaderHidden>
      {sections.map((label,i)=><SideNavItem key={i} label={label} icon={icons[i]} isSelected={page===i} onClick={()=>go(i)}/>)}
    </SideNavSection>
  </SideNav>;
  const tabs=<LayoutFooter hasDivider padding={2}><TabList aria-label="사업 관리" value={String(page)} layout="fill" overflow="scroll" size="sm" hasDivider={false} onChange={i=>go(+i)}>
    {['개요','플랫폼','손익','계획','검산'].map((label,i)=><Tab key={i} label={label} value={String(i)}/>)}
  </TabList></LayoutFooter>;
  return <AppShell variant="surface" sideNav={mobile?undefined:side}>
    <Layout height="fill" contentWidth="76rem" footer={mobile?tabs:undefined} content={
      <LayoutContent key={page} role="region" label={sections[page]} padding={mobile?4:6}>
        <VStack gap={6} paddingBlock={mobile?0:3} style={{fontVariantNumeric:'tabular-nums',wordBreak:'keep-all'}}>
          {mobile&&<Row><VStack gap={1}><Text weight="bold">Investment</Text>{sub(status)}</VStack>{action}</Row>}
          <Row><Heading level={1} type="display-3">{page===3?'2027 ':''}{sections[page]}</Heading>
            {d&&page<2&&<Selector label="연도 선택" isLabelHidden value={String(yr)} width="9rem"
              onChange={v=>setYear(v==='all'?'all':Number(v))}
              options={[{label:'전체 보기',value:'all'},
                ...d.years.map((r,i)=>({label:r.y+(r.pending?' · 대기':r.y>=2026?' · 부분':'년'),value:String(i)})).reverse()]}/>}
          </Row>
          {mobile&&d?.date&&sub((live?'조회 ':'원본 수정 ')+new Date(d.date).toLocaleString('ko-KR',{timeZone:'Asia/Tokyo'}))}
          {error&&<Text role="alert">{error}</Text>}
          {loading&&<ProgressBar label="장부를 읽는 중" isIndeterminate/>}
          {!live&&<Row>
            <HStack gap={2} align="center"><Icon icon="info" color="secondary"/>{sub(d?'이 파일은 서버에 전송되지 않습니다.':'집계 파일을 선택하거나 내 시트를 열어 주세요.')}</HStack>
            <HStack gap={2} wrap="wrap"><input ref={input} hidden type="file" accept=".json,application/json" onChange={openFile}/>
              <Button size="sm" label="집계 파일 열기" onClick={()=>input.current.click()}/>
              {d&&<Button label="파일 닫기" size="sm" onClick={()=>{request.current++;apply(null)}}/>}
            </HStack>
          </Row>}
          {d&&[<Overview {...{d,yr,setYear,go}}/>,<Platforms {...{d,yr,go}}/>,<Profit {...{d,go}}/>,<Planner {...{d,goal,setGoal}}/>,<Audit d={d}/>][page]}
          {d&&page===3&&sub('목표 변경은 원본에 저장되지 않습니다. 새로고침하면 기본값으로 돌아갑니다.')}
        </VStack>
      </LayoutContent>
    }/>
  </AppShell>
}
// Open the owner-only app on first visit. Its iframe loads this same UI with source=sheets.
export function start(hasUpdate){
  if(openPrivate)location.replace(endpoint);
  else createRoot(document.getElementById('app')).render(
    <InternationalizationProvider locale="ko-KR" messages={{'ko-KR':korean}}>
      <Theme theme={themes[defaultThemeSlug]} mode="light"><App hasUpdate={hasUpdate}/></Theme>
    </InternationalizationProvider>
  );
}
// An older cached HTML document may still reference this bundle directly.
if(!document.getElementById('investment-loader'))start(async()=>true);
