import {useEffect,useState} from 'react';import {Link,NavLink,useLocation} from 'react-router-dom';import {useSettings} from '../context/SettingsContext';import Icon from './Icon';
const L=[['/','n_home'],['/about','n_about'],['/projects','n_projects'],['/skills','n_skills'],['/contact','n_contact']];
export default function Header({onOpen}){const {S,set,t}=useSettings(),dark=S.theme==='dark',[m,setM]=useState(false),{pathname}=useLocation();
 useEffect(()=>{setM(false)},[pathname]);
 return <header><div className="hin"><Link className="logo" to="/"><span className="mono">A</span><b>Aybek</b></Link>
  <nav className={m?'open':''}>{L.map(([to,k])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'on':''}>{t(k)}</NavLink>)}</nav>
  <div className="tools"><button className="pill kbdb" onClick={()=>dispatchEvent(new Event('openpal'))} aria-label="Search"><Icon n="search" s={15}/><kbd>Ctrl K</kbd></button>
   <button className="ib" onClick={()=>set('theme',dark?'light':'dark')} aria-label={t('s_theme')} title={t('s_theme')}><Icon n={dark?'sun':'moon'}/></button>
   <label className="pill lg"><select value={S.lang} onChange={e=>set('lang',e.target.value)} aria-label={t('s_lang')}><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option><option value="kk">KK</option></select></label>
   <button className="ib" onClick={onOpen} aria-label={t('s_title')} title={t('s_title')}><Icon n="sliders"/></button>
   <button className="ib burger" onClick={()=>setM(v=>!v)} aria-label="Menu" aria-expanded={m}><Icon n={m?'close':'menu'}/></button></div></div></header>}
