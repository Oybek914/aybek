import {useEffect,useRef,useState} from 'react';import {useSettings} from '../context/SettingsContext';import {CFG} from '../data';import Icon from './Icon';
export default function Chat(){const {t}=useSettings(),[o,setO]=useState(false),[msgs,setM]=useState([]),end=useRef();
 useEffect(()=>{end.current&&end.current.scrollIntoView({block:'end'})},[msgs,o]);
 const ask=n=>setM(m=>[...m,{r:'u',k:'q'+n},{r:'b',k:'a'+n}]);
 return <><button id="chat" onClick={()=>setO(v=>!v)} aria-label="Chat"><Icon n={o?'close':'chat'} s={22}/></button>
  {o&&<div id="chatp" className="card"><div className="ch"><b>{t('chat_t')}</b></div>
   <div className="cb"><div className="bub b">{t('chat_hi')}</div>{msgs.map((m,i)=><div key={i} className={'bub '+m.r}>{t(m.k)}</div>)}<div ref={end}/></div>
   <div className="qs">{[1,2,3,4].map(n=><button key={n} className="chip" onClick={()=>ask(n)}>{t('q'+n)}</button>)}</div>
   <a className="btn solid" href={CFG.tg} target="_blank" rel="noopener noreferrer">{t('chat_tg')} <Icon n="send"/></a></div>}</>}
