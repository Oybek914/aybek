import {useEffect,useRef,useState} from 'react';import {useNavigate} from 'react-router-dom';import {useSettings} from '../context/SettingsContext';
const NAV=[['/','n_home'],['/about','n_about'],['/projects','n_projects'],['/skills','n_skills'],['/contact','n_contact']];
export default function Palette({onSettings}){const {S,set,t}=useSettings(),[o,setO]=useState(false),nav=useNavigate(),[q,setQ]=useState(''),ref=useRef();
 useEffect(()=>{const k=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setO(v=>!v)}if(e.key==='Escape')setO(false)};
  const op=()=>setO(true);addEventListener('keydown',k);addEventListener('openpal',op);return()=>{removeEventListener('keydown',k);removeEventListener('openpal',op)}},[]);
 useEffect(()=>{if(o){setQ('');setTimeout(()=>ref.current&&ref.current.focus(),30)}},[o]);
 if(!o)return null;
 const acts=[...NAV.map(([to,k])=>({l:t(k),f:()=>nav(to)})),
  {l:`${t('s_theme')}: ${S.theme==='dark'?t('t_light'):t('t_dark')}`,f:()=>set('theme',S.theme==='dark'?'light':'dark')},{l:t('s_title'),f:onSettings},
  ...[['uz','O‘zbekcha'],['ru','Русский'],['en','English'],['kk','Қазақша']].map(([c,n])=>({l:`${t('s_lang')}: ${n}`,f:()=>set('lang',c)}))].filter(a=>a.l.toLowerCase().includes(q.toLowerCase()));
 const run=a=>{setO(false);a.f()};
 return <div id="pal" onClick={()=>setO(false)}><div className="card" onClick={e=>e.stopPropagation()}>
  <input ref={ref} value={q} placeholder="Ctrl + K" onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&acts[0]&&run(acts[0])}/>
  {acts.map(a=><button key={a.l} className="pi" onClick={()=>run(a)}>{a.l}</button>)}</div></div>}
