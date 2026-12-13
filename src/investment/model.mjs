// Only fictional examples belong in the public bundle. Private values live in memory.
export const names = ['Shutterstock','Adobe Stock','Getty','YWF'];
export const sample = normalize({
  years:[
    {y:2022, rev:[300,240,180,80], down:[260,180,null,20], up:[75,92,80,7]},
    {y:2023, rev:[500,410,270,120], down:[520,350,260,38], up:[141,145,98,11]},
    {y:2024, rev:[810,936,405,249], down:[801,970,397,47], up:[173,266,108,23]},
    {y:2025, rev:[1420,1300,720,560], down:[1670,1320,653,104], up:[214,365,146,30]},
    {y:2026, rev:[1136,1240,472,352], down:[1450,1200,498,82], up:[185,219,96,20]}
  ],
  pl:[['2021–22',900000,750000,1800000],['2023',1500000,800000,960000],['2024',2800000,1200000,1480000],['2025',5200000,1250000,1600000]],
  goals:[4000,5000,6000],count:[790,1087,528,91],expense:5980000,current:720000,hasIncome:false,months:[8,8]
});
// Preserve the location of blank cells for auditing, without treating invalid values as zero.
function normalize(data){
  const blank=x=>x===null||(typeof x==='string'&&!x.trim());
  const zero=x=>blank(x)?0:x;
  const blanks=[];
  const years=data.years.map(row=>{
    const result={y:row.y};
    for(const [key,label] of [['rev','매출'],['down','다운로드'],['up','업로드']]){
      if(!Array.isArray(row[key]))throw Error('Invalid metric');
      result[key]=row[key].map((value,i)=>{
        if(blank(value))blanks.push(row.y+'년 '+names[i]+' '+label);
        return zero(value);
      });
    }
    return result;
  });
  return {...data,years,blanks,count:data.count.map(zero),pl:data.pl.map(row=>row.map(zero)),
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
  if(!many(d.years,5,(r,i)=>r.y===2022+i&&many(r.rev,4,num)&&many(r.up,4,units)&&many(r.down,4,units))||
    !many(d.pl,4,(r,i)=>Array.isArray(r)&&r[0]===sample.pl[i][0]&&many(r.slice(1),3,num))||
    !many(d.goals,3,num)||!many(d.count,4,units)||!num(d.current)||!num(d.expense)||
    !many(d.months,2,x=>x===null||(units(x)&&x>=1&&x<=12))||typeof d.hasIncome!=='boolean'||!Number.isFinite(Date.parse(d.date))) throw Error('Invalid Investment dataset');
  return d;
}
export function profit(d,override){
  const [stock,other,cost]=[1,2,3].map(i=>sum(d.pl.map(r=>r[i])));
  const share=override??div(stock,stock+other);
  const budget=cost*(share??0);
  return {stock,other,cost,share,budget,total:stock+other-cost,stockProfit:stock-budget,
    otherProfit:other-cost+budget,roi:share==null?null:div(stock-budget,budget),full:div(stock-cost,cost)};
}
export function plan(d,goal){
  const [a,b]=d.years.slice(2,4);
  const rows=names.map((name,i)=>{
    const unit=div(a.rev[i]+b.rev[i],a.up[i]+b.up[i]);
    const share=div(b.rev[i],sum(b.rev));
    const target=unit&&share!=null?Math.ceil(goal*share/unit):null;
    return {name,unit,share,target};
  });
  return {rows,total:rows.every(x=>x.target!=null)?sum(rows.map(x=>x.target)):null};
}
export function checks(d){
  const diff=d.expense-profit(d).cost;
  const [a,b]=d.months;
  return [
    [diff?'누적 지출 차이 '+krw(Math.abs(diff)):'누적 지출 일치','Total!J3 · 사업 대시보드!D22',
      '요약 지출 '+krw(d.expense)+'과 실제 지출 '+krw(profit(d).cost)+'을 대조했습니다. 이월 적자를 제외한 실제 지출을 손익에 사용합니다.'],
    ['2026년 부분 집계','Total!E17 · 사업 대시보드!B28',
      'Getty 마감월은 '+(a&&b?(a===b?a+'월입니다.':a+'월과 '+b+'월로 서로 다릅니다.'):'확인이 필요합니다.')+' 다른 플랫폼의 마감일도 확인 전이므로 전년 대비 증감률을 표시하지 않습니다.'],
    [d.blanks.length?'빈칸을 0으로 집계':'플랫폼 집계 완료','Total!C2:F16',
      d.blanks.length?d.blanks.join(', ')+' 항목은 0으로 계산했습니다.':'네 플랫폼의 실적이 모두 입력됐습니다.'],
    [d.hasIncome?'2026년 원화 수입 검토 필요':'2026년 원화 수입 미기입','Annual R!O16:O24',
      (d.hasIncome?'':'미입력 수입은 0원으로 계산합니다. ')+'기록된 지출은 '+krw(d.current)+'입니다. 2026년은 연간 마감 전까지 누적 손익에서 제외합니다.']
  ];
}
