import {useState} from 'react';import {Link} from 'react-router-dom';import {useSettings} from '../context/SettingsContext';import {T} from '../i18n';import {CFG} from '../data';
import {useTyping,Count} from '../hooks/useAnim';import Icon from './Icon';
export default function Hero({stats}){const {S,t}=useSettings(),on=S.anim!=='off',role=useTyping(T[S.lang].roles,on),[ph,setPh]=useState(true);
 const items=[['st1',stats.sk],['st2',stats.pr],['st3',stats.cm],['st4',stats.vi]];
 return <section id="hero"><div className="hl">
  <span className="chip ok"><i/>{t('st_open')}</span>
  <h1><span className="ln"><span>{t('hi')} <em className="grad">Aybek</em></span></span></h1>
  <p className="role"><span>{role}</span><u/></p>
  <p className="lead">{t('bio')}</p>
  <div className="row"><Link className="btn solid" to="/projects">{t('cta1')} <Icon n="arrow"/></Link><button className="btn ghost" onClick={()=>print()}>{t('cta2')}</button><Link className="btn ghost" to="/contact">{t('cta3')}</Link></div>
  <div className="chips"><span className="chip"><Icon n="pin" s={14}/>{CFG.city}</span><Link className="chip warm" to="/about">{t('h_serv')} <Icon n="arrow" s={13}/></Link></div>
  <div className="social"><small>{t('follow')}:</small>
   <a className="ib" href={CFG.gh} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon n="github"/></a>
   <a className="ib" href={CFG.tg} target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Icon n="send"/></a>
   <a className="ib" href={CFG.ig} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon n="insta"/></a></div></div>
  <div className="hr"><div className="orbit">{['JS','React','</>','CSS'].map((x,i)=><span key={x} className={'fb f'+(i+1)}><span>{x}</span></span>)}</div>
   <div className="photo"><div className="pin">{ph?<img src="/avatar.jpg" alt="Aybek" onError={()=>setPh(false)}/>:<b className="grad">AE</b>}</div></div></div>
  <div className="stats">{items.map(([k,v])=><div key={k}><b className="grad"><Count to={v} on={on}/>+</b><span>{t(k)}</span></div>)}</div></section>}
