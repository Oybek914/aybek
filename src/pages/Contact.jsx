import {useState} from 'react';import {useSettings} from '../context/SettingsContext';import {CFG} from '../data';import Icon from '../components/Icon';
export default function Contact(){const {t}=useSettings(),[n,setN]=useState(''),[ph,setPh]=useState('+998 '),[m,setM]=useState('');
 const send=e=>{e.preventDefault();location.href=`mailto:${CFG.email}?subject=${encodeURIComponent('CV: '+n)}&body=${encodeURIComponent(m+'\n\n'+n+'\n'+ph)}`};
 const L=[['phone',CFG.phone,'tel:'+CFG.phone.replace(/\s/g,'')],['send','Telegram',CFG.tg],['insta','Instagram',CFG.ig],['github','GitHub',CFG.gh]];
 return <div className="wrap page cpage"><div className="cl"><h1 className="ph grad">{t('c_lets')}</h1><p className="sub">{t('c_lets_sub')}</p>
  <div className="chips"><span className="chip ok"><i/>{t('c_open')}</span><span className="chip">{t('c_reply')}</span></div>
  <div className="card cdet"><h3>{t('c_det')}</h3>{L.map(([ic,l,h])=><a key={l} className="drow" href={h} target="_blank" rel="noopener noreferrer"><Icon n={ic}/><span>{l}</span></a>)}</div></div>
  <form className="card cform" onSubmit={send}>
   <label>{t('c_name')}<input required maxLength={40} value={n} onChange={e=>setN(e.target.value)}/></label>
   <label>{t('c_phone')}<input type="tel" required maxLength={20} value={ph} onChange={e=>setPh(e.target.value)}/></label>
   <label>{t('c_proj')}<textarea required rows={6} maxLength={800} placeholder={t('c_proj_ph')} value={m} onChange={e=>setM(e.target.value)}/></label>
   <button className="btn solid">{t('c_send')} <Icon n="send"/></button></form></div>}
