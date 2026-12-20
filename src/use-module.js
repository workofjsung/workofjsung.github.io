import {useEffect, useState} from 'react';

// Each caller uses a stable loader. Keep the module mounted after its first visit.
export function useModule(load, needed) {
  const [state,setState]=useState({});
  useEffect(()=>{
    if (!needed || state.module) return;
    let current=true;
    load().then(
      module=>{if (current) setState({module});},
      error=>{if (current) setState({error});}
    );
    return ()=>{current=false;};
  },[load,needed,state.module]);
  return state;
}
