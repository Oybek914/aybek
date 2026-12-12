import {useState} from 'react';import {useSettings} from '../context/SettingsContext';import {useAuth} from '../context/AuthContext';import {useList} from '../hooks/useList';import SiteCard from '../components/SiteCard';import extra from '../sites.json';
const empty={u:'',t:'',d:'',g:'',img:''};
// Rasmni kichraytirib (eni 900px gacha) JPEG ga aylantiradi, shunda brauzer xotirasi tez to'lmaydi
const shrink=file=>new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const w=Math.min(900,im.width),h=Math.round(im.height*w/im.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);res(c.toDataURL('image/jpeg',.8))};im.src=r.result};r.readAsDataURL(file)});
export default function Admin(){const {owner}=useAuth();return owner?<Panel/>:<Login/>}
function Login(){const {t}=useSettings(),{login,configured}=useAuth(),[e,setE]=useState(''),[p,setP]=useState(''),[bad,setBad]=useState(false);
 return <section className="wrap page narrow"><h1 className="ph">{t('a_title')}</h1><p className="sub">{t('a_login')}</p>{!configured&&<p className="err">{t('a_noid')}</p>}
  <form className="card" onSubmit={ev=>{ev.preventDefault();setBad(!login(e,p))}}>
   <input type="email" required autoComplete="username" placeholder={t('a_email')} value={e} onChange={x=>setE(x.target.value)}/>
   <input type="password" required autoComplete="current-password" placeholder={t('a_pass')} value={p} onChange={x=>setP(x.target.value)}/>
   <button className="btn solid">{t('a_go')}</button>{bad&&<p className="err">{t('a_denied')}</p>}</form></section>}
function Panel(){const {t}=useSettings(),{logout}=useAuth(),{items,err,add,remove}=useList('projects'),[f,setF]=useState(empty),[busy,setBusy]=useState(false);
 const ch=k=>e=>setF({...f,[k]:e.target.value});
 const pick=async e=>{const file=e.target.files[0];if(!file)return;setBusy(true);const img=await shrink(file);setF(v=>({...v,img}));setBusy(false)};
 const submit=async e=>{e.preventDefault();if(await add(f))setF(empty)};
 const download=()=>{const j=[...extra,...items.map(x=>({id:x.id,u:x.u,t:x.t,d:x.d,g:x.g,img:x.img||''}))];
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(j,null,1)],{type:'application/json'}));a.download='sites.json';a.click();URL.revokeObjectURL(a.href)};
 return <section className="wrap page"><h1 className="ph">{t('a_title')}</h1>
  <div className="row" style={{margin:'0 0 20px'}}><button className="btn" onClick={logout}>{t('a_out')}</button><button className="btn" onClick={download}>{t('a_copy')}</button></div>
  <p className="sub">{t('a_hint')}</p>
  <h2>{t('a_add_h')}</h2>
  <form id="pf" className="card" onSubmit={submit}>
   <input type="url" required placeholder={t('p_url')} value={f.u} onChange={ch('u')}/><input required maxLength={80} placeholder={t('p_title')} value={f.t} onChange={ch('t')}/>
   <textarea rows={3} maxLength={400} placeholder={t('p_desc')} value={f.d} onChange={ch('d')}/><input maxLength={100} placeholder={t('p_tags')} value={f.g} onChange={ch('g')}/>
   <label style={{display:'block',color:'var(--mu)',fontSize:'.9rem'}}>{t('a_img')}<input type="file" accept="image/*" onChange={pick}/></label>
   {f.img&&<img className="prev" src={f.img} alt=""/>}
   <button className="btn solid" disabled={busy}>{t('p_add')}</button>{err&&<p className="err">{err}</p>}</form>
  {extra.length>0&&<><h2 style={{marginTop:40}}>{t('a_pub')}</h2><div className="sgrid">{extra.map(s=><SiteCard key={s.id} s={s}/>)}</div></>}
  {items.length>0&&<><h2 style={{marginTop:40}}>{t('a_mine')}</h2><div className="sgrid">{items.map(s=><SiteCard key={s.id} s={s} onDel={()=>remove(s.id)}/>)}</div></>}</section>}
