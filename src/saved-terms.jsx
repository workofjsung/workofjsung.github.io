import React, {useEffect, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Icon} from '@astryxdesign/core/Icon';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {List, ListItem} from '@astryxdesign/core/List';
import {ArrowUp, ArrowDown, Check, Plus, X} from 'lucide-react';
import {read, save, useCopy} from './library-ui';
import {byId, restoreIds} from './model.js';
import {useModule} from './use-module';

// The English phrase is the common key across the two catalogs.
const meanings = new Map(Array.from(byId.values(),item=>[item.en,item.ko]));
const loadMeanings = async () => {
  const {default:groups}=await import('./blend/catalog.json');
  return new Map(groups.flatMap(group=>group.terms));
};
const storageKey = 'prompt-library-saved-v1';
function loadTerms() {
  const saved = read(storageKey, null);
  if (Array.isArray(saved)) return [...new Set(saved.filter(en=>typeof en==='string' && en.trim()))];
  const legacy = ['ik-prompt','mj-library-v1'].flatMap(key=>restoreIds(read(key,[])));
  return [...new Set(legacy.map(id=>byId.get(id).en))];
}

export function useSavedTerms() {
  const [terms,setTerms] = useState(loadTerms);
  useEffect(()=>{
    function sync(event) {
      if (event.type==='pageshow' && !event.persisted) return;
      if (!event.key || event.key===storageKey) setTerms(loadTerms());
    }
    window.addEventListener('storage',sync);
    window.addEventListener('pageshow',sync);
    return ()=>{
      window.removeEventListener('storage',sync);
      window.removeEventListener('pageshow',sync);
    };
  },[]);
  function update(next) {
    setTerms(next);
    save(storageKey,next);
  }
  function toggle(en) {
    update(terms.includes(en) ? terms.filter(item=>item!==en) : [...terms,en]);
  }
  function move(from,to) {
    if (from<0 || to<0 || from>=terms.length || to>=terms.length || from===to) return;
    const next = [...terms];
    next.splice(to,0,next.splice(from,1)[0]);
    update(next);
  }
  return {terms,toggle,move};
}

export function SaveTerm({saved,en}) {
  const selected = saved.terms.includes(en);
  return <IconButton label={en+' 저장'} tooltip={selected?'저장 취소':'저장'}
    icon={<Icon icon={selected?Check:Plus}/>}
    variant={selected?'secondary':'ghost'} size="sm" aria-pressed={selected}
    onClick={()=>saved.toggle(en)}/>;
}

export function TermDialog({title,onClose,children,feedback}) {
  return <Dialog isOpen onOpenChange={open=>{if(!open) onClose();}}
    id="panel" aria-labelledby="panelTitle" width="min(40rem,94vw)" maxHeight="84dvh" padding={0}>
    <HStack as="header" align="center" justify="between" padding={4}>
      <Heading level={2} id="panelTitle">{title}</Heading>
      <Button label="닫기" variant="ghost" size="sm" onClick={onClose}/>
    </HStack>
    <VStack id="panelBody" padding={4} align="stretch" gap={3}>
      {children}
    </VStack>
    {feedback}
  </Dialog>;
}

export function SavedButton({saved}) {
  const [open,setOpen] = useState(false);
  const dragged = useRef(null);
  const {copy,feedback} = useCopy();
  const {terms,toggle,move} = saved;
  const blender=useModule(loadMeanings,open && terms.some(en=>!meanings.has(en)));
  const phrase = terms.join(', ');
  return <>
    <Button label={String(terms.length)} aria-label={'저장 '+terms.length} tooltip="저장 목록 열기"
      variant="primary" icon={<Icon icon={Plus}/>}
      aria-haspopup="dialog" onClick={()=>setOpen(true)}/>
    {open && <TermDialog title={'저장 '+terms.length} onClose={()=>setOpen(false)} feedback={feedback}>
      {!terms.length ? <Text color="secondary">비주얼 키워드와 Blender 용어 옆의 + 버튼을 누르면 여기에 함께 저장됩니다.</Text> : <>
        <List density="compact" edge="flush">{terms.map((en,i)=>
          <ListItem key={en} itemKey={en} description={<Text color="secondary" size="sm">{meanings.get(en) ?? blender.module?.get(en)}</Text>}
            label={<Text type="inherit" draggable onDragStart={e=>{dragged.current=en; e.dataTransfer.setData('text/plain',en);}}
              onDragEnd={()=>{dragged.current=null;}} onDragOver={e=>e.preventDefault()} onDrop={e=>{
                e.preventDefault(); move(terms.indexOf(dragged.current),i);
              }}>{en}</Text>}
            endContent={<HStack gap={1}>
              <IconButton label={en+' 위로'} icon={<Icon icon={ArrowUp}/>} variant="ghost" size="sm"
                onClick={()=>move(i,i-1)} isDisabled={i===0}/>
              <IconButton label={en+' 아래로'} icon={<Icon icon={ArrowDown}/>} variant="ghost" size="sm"
                onClick={()=>move(i,i+1)} isDisabled={i===terms.length-1}/>
              <IconButton label={en+' 삭제'} tooltip="삭제" icon={<Icon icon={X}/>} variant="ghost" size="sm"
                onClick={()=>toggle(en)}/>
            </HStack>}/>
        )}</List>
        <output>{phrase}</output>
        <Button label="전체 복사" variant="primary" onClick={()=>copy(phrase)}/>
      </>}
    </TermDialog>}
  </>;
}
