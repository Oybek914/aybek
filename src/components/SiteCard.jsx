import {useEffect,useRef,useState} from 'react';import {useSettings} from '../context/SettingsContext';
const host=u=>{try{return new URL(u).hostname}catch{return u}};
const hue=u=>{let h=0;for(const c of u)h=(h*31+c.charCodeAt(0))%360;return h};
export default function SiteCard({s,onDel}){const {t}=useSettings(),box=useRef(),[sc,setSc]=useState(.25),[open,setOpen]=useState(false),h=host(s.u);
 useEffect(()=>{const ro=new ResizeObserver(([e])=>setSc(e.contentRect.width/1280));ro.observe(box.current);return()=>ro.disconnect()},[]);
 const go=()=>window.open(s.u,'_blank','noopener,noreferrer');
 const click=()=>{if(matchMedia('(hover:hover)').matches)go();else setOpen(o=>!o)};
 const stop=e=>e.stopPropagation();
 return <div className={'site card'+(open?' open':'')} role="link" tabIndex={0} onClick={click} onKeyDown={e=>e.key==='Enter'&&go()}>
  <div className="pvbox" ref={box} style={{'--h':hue(h)}}><b className="ini">{h[0].toUpperCase()}</b>
   {s.img?<img src={s.img} alt={s.t} loading="lazy"/>:<iframe className="pv" style={{transform:`scale(${sc})`}} src={s.u} title={s.t} loading="lazy" tabIndex={-1} sandbox="allow-scripts allow-same-origin"/>}
   <div className="info"><h3>{s.t}</h3><div className="dom">{h}</div><p>{s.d}</p>
    <div>{(s.g||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=><span className="tag" key={x}>{x}</span>)}</div>
    <div className="acts"><a className="btn solid" href={s.u} target="_blank" rel="noopener noreferrer" onClick={stop}>{t('p_open')}</a>
    {s.mine&&<button className="btn" onClick={e=>{stop(e);onDel()}}>{t('p_del')}</button>}</div></div></div>
  <div className="cap"><b>{s.t}</b><span>{h}</span></div></div>}
