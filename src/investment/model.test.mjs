import test from 'node:test';
import assert from 'node:assert/strict';
import {validate,profit,periodTotals,revenueSeries,reportingYear,checks} from './model.mjs';

function history(){
  return {
    years:Array.from({length:5},(_,i)=>({y:2022+i,rev:[1,2,3,4],up:[1,1,1,1],down:[1,2,3,4]})),
    pl:['2021–22','2023','2024','2025'].map(year=>[year,0,0,100]),
    count:[5,5,5,5],goals:[1,2,3],current:50,expense:450,
    months:[null,null],hasIncome:true,date:'2026-12-31',creativeMarket:[2,3,4]
  };
}
const empty=()=>Array(8).fill(null);
const next=()=>({y:2027,rev:empty(),up:empty(),down:empty()});
test('Original four-platform and five-platform data remain readable',()=>{
  const original=history();
  assert.deepEqual(validate(original).years[4].rev,[1,2,3,4,2]);
  delete original.creativeMarket;
  assert.deepEqual(validate(original).years[4].rev,[1,2,3,4]);
});
test('Empty rows do not change historical results or coverage',()=>{
  const base=validate(history()),d=validate({...history(),mediaYears:[next()]});
  assert.equal(reportingYear(d),2026);
  assert.equal(d.years[5].pending,true);
  assert.deepEqual(periodTotals(d.years),periodTotals(base.years));
  assert.deepEqual(profit(d),profit(base));
  assert.deepEqual(d.count,base.count);
});
test('Video uploads alone count once from 2027',()=>{
  const year=next();
  year.up[1]=1;year.up[3]=2;year.up[5]=3;
  const d=validate({...history(),mediaYears:[year]});
  assert.equal(reportingYear(d),2027);
  assert.deepEqual(d.years[5].up,[1,2,3,0,0]);
  assert.deepEqual(d.count,[6,7,8,5,4]);
  assert.deepEqual(d.count,periodTotals(d.years).up);
});
test('Paired media and single columns combine without affecting 2026 or net profit',()=>{
  const year={y:2027,rev:[1,2,3,4,5,6,7,8],down:[3,1,4,1,5,9,2,6],up:[1,1,1,1,1,1,1,1]};
  const d=validate({...history(),mediaYears:[year]});
  assert.deepEqual(d.years[5].rev,[3,7,11,7,8]);
  assert.deepEqual(d.years[5].down,[4,5,14,2,6]);
  assert.deepEqual(d.years[5].media.rev,{image:[1,3,5],video:[2,4,6],single:[7,8]});
  assert.deepEqual(d.count,[7,7,7,6,5]);
  assert.equal(revenueSeries(d,'USD')[5].stock,36);
  assert.equal(revenueSeries(d,'KRW')[5].stock,Math.round(36*1326.89));
  assert.deepEqual(profit(d),profit(validate(history())));
  assert.equal(checks(d).at(-1)[2],checks(validate(history())).at(-1)[2]);
});
test('Invalid and shifted columns fail validation',()=>{
  for(const row of [{...next(),y:2028},{...next(),rev:[1,2,3]},{...next(),up:[0,0.5,0,0,0,0,0,0]},{...next(),down:[0,-1,0,0,0,0,0,0]}])
    assert.throws(()=>validate({...history(),mediaYears:[row]}));
});
