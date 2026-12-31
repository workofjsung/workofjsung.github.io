// A session starts empty. Only the private Sheets wrapper or a selected file can supply records.
const historicalNames = ['Shutterstock','Adobe Stock','Getty','YWF'];
const names = [...historicalNames,'Creative Market'];
export const platforms = period=>names.slice(0,period.rev.length);
const accountingPeriods=['2021–22','2023','2024','2025'];
// Preserve the location of blank cells for auditing, without treating invalid values as zero.
function normalize(data){
  const blank=x=>x===null||(typeof x==='string'&&!x.trim());
  const zero=x=>blank(x)?0:x;
  const blanks=[];
  // The private adapter adds 2026 Creative Market as a separate field so older exports still work.
  const creative=data.creativeMarket;
  if(creative!==undefined&&(!Array.isArray(creative)||creative.length!==3))throw Error('Invalid Creative Market data');
  const years=data.years.map(row=>{
    const result={y:row.y};
    for(const [key,label,index] of [['rev','매출',0],['down','다운로드',1],['up','업로드',2]]){
      if(!Array.isArray(row[key])||row[key].length!==historicalNames.length)throw Error('Invalid metric');
      const values=creative&&row.y===2026?[...row[key],creative[index]]:row[key];
      result[key]=values.map((value,i)=>{
        if(blank(value))blanks.push(row.y+'년 '+names[i]+' '+label);
        return zero(value);
      });
    }
    return result;
  });
  // C:H alternate img/mov for the first three platforms. I and J have no format split.
  // Keep the original five-year payload readable by older versions of the dashboard.
  if(years.length!==5)throw Error('Invalid historical coverage');
  const mediaYears=data.mediaYears??[];
  if(!Array.isArray(mediaYears)||(mediaYears.length&&!creative))throw Error('Invalid media years');
  for(const row of mediaYears){
    if(row.y!==2022+years.length)throw Error('Unexpected year');
    const result={y:row.y,pending:true,media:{}};
    for(const key of ['rev','down','up']){
      const values=row[key];
      if(!Array.isArray(values)||values.length!==8)throw Error('Invalid media columns');
      for(const v of values){
        if(blank(v))continue;
        if(!Number.isFinite(v)||v<0||v>=1e13||(key!=='rev'&&!Number.isInteger(v)))throw Error('Invalid media value');
        result.pending=false;
      }
      const cells=values.map(zero);
      const image=[cells[0],cells[2],cells[4]],video=[cells[1],cells[3],cells[5]];
      const single=cells.slice(6);
      result.media[key]={image,video,single};
      result[key]=[...image.map((x,i)=>x+video[i]),...single];
    }
    years.push(result);
  }
  const commissions=data.commissions?.map(c=>({year:c.year,amount:zero(c.amount),blank:!!c.blank||blank(c.amount)}));
  if(!Array.isArray(data.count)||data.count.length!==historicalNames.length)throw Error('Invalid item counts');
  // F13:F16 reference the subtotal above the new 2027 rows.
  const count=data.count.map((v,i)=>{
    const base=zero(v);
    if(!Number.isInteger(base)||base<0)throw Error('Invalid base count');
    return base+sum(years.slice(5).map(row=>row.up[i]));
  });
  if(creative)count.push(sum(years.map(r=>r.up[historicalNames.length]??0)));
  return {...data,commissions,years,blanks,currentStock:zero(data.currentStock??0),count,pl:data.pl.map(row=>row.map(zero)),
    goals:data.goals.map(zero),current:zero(data.current),expense:zero(data.expense)};
}
export const sum=a=>a.reduce((s,x)=>s+x,0);
export const div=(x,y)=>y?x/y:null;
export const number=(x,d=0)=>x==null?'—':x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
export const usd=x=>x==null?'—':'$'+number(x,2);
export const krw=x=>number(x)+'원';
export const pct=x=>x==null?'산출 불가':number(100*x,1)+'%';
export const growth=(x,prior)=>prior?(x>prior?'+':'')+pct(x/prior-1):'비교 불가';
export function validate(data){
  const d=normalize(data);
  const many=(a,n,f)=>Array.isArray(a)&&a.length===n&&a.every(f);
  const num=x=>Number.isFinite(x)&&x>=0&&x<1e13;
  const units=x=>num(x)&&Number.isInteger(x);
  if(!d.years.every((r,i)=>r.y===2022+i&&r.rev.every(num)&&r.up.every(units)&&r.down.every(units))||
    !many(d.pl,4,(r,i)=>Array.isArray(r)&&r[0]===accountingPeriods[i]&&many(r.slice(1),3,num))||
    !many(d.goals,3,num)||!many(d.count,d.years.at(-1).rev.length,units)||!num(d.currentStock)||!num(d.current)||!num(d.expense)||
    !many(d.months,2,x=>x===null||(units(x)&&x>=1&&x<=12))||typeof d.hasIncome!=='boolean'||!Number.isFinite(Date.parse(d.date))) throw Error('Invalid Investment dataset');
  if(d.commissions){
    const valid=d.commissions.every(c=>d.years.some(r=>r.y===c.year)&&num(c.amount));
    if(!valid||!d.pl.every((row,i)=>sum(d.commissions.filter(c=>c.year===d.years[i].y).map(c=>c.amount))===row[2]))
      throw Error('Invalid commission detail');
  }
  return d;
}
export function periodTotals(years){
  const totals=key=>platforms(years.at(-1)).map((_,i)=>sum(years.map(r=>r[key][i]??0)));
  return {rev:totals('rev'),up:totals('up'),down:totals('down')};
}
export const USD_KRW=1326.89;
export const rateLabel=number(USD_KRW,2)+'원 (2021~2026년 6년 평균)';
export const reportingYear=d=>d.years.findLast(r=>!r.pending).y;
// Convert annual platform sales only. Commissions and expenses are already in KRW.
export function revenueSeries(d,mode){
  return d.years.map((r,i)=>{
    const dollars=sum(r.rev);
    const stock=mode==='USD'?dollars:Math.round(dollars*USD_KRW);
    const external=mode==='USD'?0:(d.pl[i]?.[2]??sum((d.commissions??[]).filter(c=>c.year===r.y).map(c=>c.amount)));
    return {year:r.y,stock,external,total:stock+external};
  });
}
export function profit(d){
  // Annual R has no expense or commission section for 2027 yet.
  const rows=revenueSeries(d,'KRW').filter(r=>r.year<=2026).map(({year,stock,external,total:revenue},i)=>{
    const period=d.pl[i]?.[0]??String(year);
    const cost=d.pl[i]?.[3]??d.current;
    return {period,stock,external,revenue,cost,net:revenue-cost,partial:i>=d.pl.length};
  });
  // Include the partial year once, using the same amounts as the annual table.
  const revenue=sum(rows.map(row=>row.revenue));
  const cost=sum(rows.map(row=>row.cost));
  return {rows,revenue,cost,total:revenue-cost};
}
export function plan(d,goal){
  const [a,b]=d.years.slice(2,4);
  const rows=platforms(b).map((name,i)=>{
    const unit=div(a.rev[i]+b.rev[i],a.up[i]+b.up[i]);
    const share=div(b.rev[i],sum(b.rev));
    const target=unit&&share!=null?Math.ceil(goal*share/unit):null;
    return {name,unit,share,target};
  });
  return {rows,total:rows.every(x=>x.target!=null)?sum(rows.map(x=>x.target)):null};
}
export function checks(d){
  const {cost}=profit(d);
  const diff=d.expense-cost;
  const [a,b]=d.months;
  const source=d.mediaYears?'Total!C3:J17':d.creativeMarket?'Total!C2:F16 · G14:G16':'Total!C2:F16';
  return [
    [diff?'누적 지출 차이 '+krw(Math.abs(diff)):'누적 지출 일치',d.mediaYears?'Total!M4 · Annual R!O16':'Total!J3 · 사업 대시보드!D22',
      '요약 지출 '+krw(d.expense)+'과 실제 지출 '+krw(cost)+'을 대조했습니다. 이월 적자를 제외한 실제 지출을 손익에 사용합니다.'],
    ['2026년 부분 집계','사업 대시보드!B28',
      'Getty 마감월은 '+(a&&b?(a===b?a+'월입니다.':a+'월과 '+b+'월로 서로 다릅니다.'):'확인이 필요합니다.')+' 다른 플랫폼의 마감일도 확인 전이므로 전년 대비 증감률을 표시하지 않습니다.'],
    ...(d.mediaYears?[['2027년부터 동영상 포함','Total!C19:J21',
      'Shutterstock, Adobe Stock, Getty의 이미지와 동영상 실적을 더합니다. YWF와 Creative Market은 단일 열을 사용합니다.']]:[]),
    [d.blanks.length?'빈칸을 0으로 집계':'기존 실적 입력 완료',source,
      d.blanks.length?d.blanks.join(', ')+' 항목은 0으로 계산했습니다.':'2026년까지의 플랫폼 실적이 모두 입력됐습니다.'],
    ['2026년 스톡 매출 환산',source+' · Annual R!O16:O24',
      '달러당 '+rateLabel+'으로 환산한 스톡 매출은 '+krw(revenueSeries(d,'KRW')[4].stock)+'이며, 기록된 지출은 '+krw(d.current)+'입니다. 2026년은 현재까지 입력된 매출과 지출을 누적 손익에 포함합니다.']
  ];
}
