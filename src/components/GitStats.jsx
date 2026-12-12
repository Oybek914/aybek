import {useEffect,useState} from 'react';import {useSettings} from '../context/SettingsContext';import {CFG} from '../data';import {Section,Count} from '../hooks/useAnim';import Icon from './Icon';
const nm=u=>String(u||'').replace(/\/+$/,'').split('/').pop();
const J=r=>r.ok?r.json():Promise.reject(new Error('x'));
function useRemote(user,load){const [d,setD]=useState(null),[err,setErr]=useState(false);
 useEffect(()=>{if(!user||user==='username'){setErr(true);return}let off=false;load(user).then(x=>!off&&setD(x)).catch(()=>!off&&setErr(true));return()=>{off=true}},[user]);return {d,err}}
const gh=u=>Promise.all([fetch(`https://api.github.com/users/${u}`).then(J),fetch(`https://api.github.com/users/${u}/repos?sort=updated&per_page=5`).then(J)]).then(([p,r])=>({p,r}));
const gl=u=>fetch(`https://gitlab.com/api/v4/users?username=${u}`).then(J).then(a=>{if(!a[0])throw new Error('x');return Promise.all([a[0],fetch(`https://gitlab.com/api/v4/users/${a[0].id}/projects?order_by=last_activity_at&per_page=5`).then(J)])}).then(([p,r])=>({p,r}));
function Box({icon,title,url,avatar,err,hint,children,t}){return <div className="card gbox"><div className="gh"><span className="ib"><Icon n={icon}/></span>{avatar&&<img src={avatar} alt=""/>}<div><b>{title}</b><a href={url} target="_blank" rel="noopener noreferrer">{url.replace('https://','')}</a></div></div>
 {err?<p className="sub" style={{margin:'14px 0 0'}}>{hint}</p>:children}</div>}
export default function GitStats(){const {t,S}=useSettings(),on=S.anim!=='off',gu=nm(CFG.gh),lu=nm(CFG.gl),g=useRemote(gu,gh),l=useRemote(lu,gl);
 const repos=(r,star)=>r.map(x=><a key={x.id} className="repo" href={x.html_url||x.web_url} target="_blank" rel="noopener noreferrer"><span>{x.name}</span><small>{x.language||''}{star&&x.stargazers_count>0?` · ${x.stargazers_count}★`:''}</small></a>);
 return <Section id="gh"><div className="sh"><div><h2>{t('gh_h')}</h2><p className="sub" style={{margin:'10px 0 0'}}>{t('gh_sub')}</p></div></div>
  <div className="ghgrid">
   <Box icon="github" title={g.d?(g.d.p.name||g.d.p.login):gu} url={CFG.gh} avatar={g.d&&g.d.p.avatar_url} err={g.err} hint={t('gh_set')}>
    {g.d?<><div className="gst"><div><b><Count to={g.d.p.public_repos} on={on}/></b><span>{t('gh_repos')}</span></div><div><b><Count to={g.d.p.followers} on={on}/></b><span>{t('gh_fol')}</span></div><div><b><Count to={g.d.p.following} on={on}/></b><span>{t('gh_ing')}</span></div></div>
     <h4>{t('gh_latest')}</h4>{repos(g.d.r,true)}</>:<p className="sub">…</p>}</Box>
   <Box icon="code" title={l.d?(l.d.p.name||l.d.p.username):lu} url={CFG.gl} avatar={l.d&&l.d.p.avatar_url} err={l.err} hint={t('gh_set')}>
    {l.d?<><h4>{t('gh_latest')}</h4>{repos(l.d.r,false)}</>:<p className="sub">…</p>}</Box></div></Section>}
