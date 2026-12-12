import {useState} from 'react';import {useSettings} from '../context/SettingsContext';import {Section} from '../hooks/useAnim';
export default function Comments({items,err,add,remove}){const {S,t}=useSettings(),[n,setN]=useState(''),[x,setX]=useState(''),[r,setR]=useState(5);
 const submit=async e=>{e.preventDefault();if(await add({n,x,r})){setN('');setX('')}};
 return <Section id="comments"><h2>{t('h_comments')}</h2>
  <form id="cf" className="card" onSubmit={submit}><input required maxLength={40} placeholder={t('c_name')} value={n} onChange={e=>setN(e.target.value)}/>
   <div id="st">{[1,2,3,4,5].map(i=><button type="button" key={i} className={i<=r?'on':''} onClick={()=>setR(i)}>★</button>)}</div>
   <textarea required maxLength={400} rows={3} placeholder={t('c_text')} value={x} onChange={e=>setX(e.target.value)}/>
   <button className="btn solid">{t('c_send')}</button>{err&&<p className="err">{err}</p>}</form>
  <div id="cl">{items.length?items.map(c=><div className="card cm" key={c.id}>{c.mine&&<button className="x" onClick={()=>remove(c.id)}>✕</button>}
   <b>{c.n}</b> <span style={{color:'var(--ac)'}}>{'★'.repeat(c.r)}{'☆'.repeat(5-c.r)}</span><p>{c.x}</p><small>{new Date(c.at).toLocaleDateString(S.lang)}</small></div>):<p className="sub">{t('c_empty')}</p>}</div></Section>}
