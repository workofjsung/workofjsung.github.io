import React from 'react';
import groups from './catalog.json';
import {PageTitle} from '../library-ui';
import {pages} from './pages';
import {LayoutGrid, House, Armchair, PanelsTopLeft, Columns3, Sofa, CookingPot, Layers, Scan,
  Grid2X2, Palette, Sun, Camera, Box, Aperture, Move, Pencil} from 'lucide-react';
const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const icons = [House,Armchair,PanelsTopLeft,Columns3,Sofa,CookingPot,Layers,Scan,
  Grid2X2,Palette,Sun,Camera,Box,Aperture,Move,Pencil];
const total = groups.reduce((sum,g)=>sum+g.terms.length,0);

export function matchGlossary(query,category) {
  const norm=normalize(query) || query.trim();
  const matches=groups.map((group,index)=>{
    const categoryMatches=normalize(group.en+' '+group.ko).includes(norm);
    const terms=group.terms.filter(([en,ko])=>categoryMatches || normalize(en+' '+ko).includes(norm));
    const items=terms.map(([en,ko])=>({id:index+'-'+en,en,ko,index}));
    return {group,index,terms,items};
  });
  const results=matches.filter(g=>(category===-1 || category===g.index) && g.items.length);
  const count=rows=>rows.reduce((sum,g)=>sum+g.items.length,0);
  const options=[{value:-1,label:'전체 보기',icon:LayoutGrid,n:count(matches)},
    ...matches.map(({group,index,items})=>({value:index,label:group.ko,icon:icons[index],n:items.length}))];
  return {results,options,count:count(results),norm};
}

export const blenderIntro={
  blender:<PageTitle title="Blender Interior">인테리어 용어 {total}개 · 카테고리 {groups.length}개</PageTitle>,
  lab:<PageTitle title="비주얼 랩">렌즈와 표면 속성을 바꿔 보고, 장면에 쓸 색과 배치 관계를 고르세요.</PageTitle>,
  builder:<PageTitle title="프롬프트 생성기">설정을 바꾸면 영문 프롬프트가 갱신됩니다. 소재와 추가 작업 지시는 영어로 입력하세요.</PageTitle>
};
