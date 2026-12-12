import {useSettings} from '../context/SettingsContext';import {ACCENTS} from '../data';
export default function SettingsPanel({open,onClose}){const {S,set,t}=useSettings();
 const sel=(k,label,opts)=><label><span>{t(label)}</span><select value={S[k]} onChange={e=>set(k,e.target.value)}>{opts.map(([v,l])=><option key={v} value={v}>{l[0]==='@'?t(l.slice(1)):l}</option>)}</select></label>;
 return <aside id="set" className={open?'open':''} aria-hidden={!open}><h3>{t('s_title')}</h3>
  {sel('lang','s_lang',[['uz','O‘zbekcha'],['ru','Русский'],['en','English'],['kk','Қазақша']])}
  {sel('font','s_font',[['sans','Sans'],['serif','Serif'],['mono','Mono'],['round','Rounded']])}
  {sel('anim','s_anim',[['full','@a_full'],['light','@a_light'],['off','@a_off']])}
  {sel('bg','s_bg',[['particles','@b_particles'],['matrix','@b_matrix'],['stars','@b_stars'],['aurora','@b_aurora'],['none','@b_none']])}
  {sel('wall','s_wall',[['none','@w_none'],['w1','1'],['w2','2'],['w3','3'],['w4','4'],['w5','5']])}
  {sel('theme','s_theme',[['dark','@t_dark'],['light','@t_light']])}
  <label><span>{t('s_accent')}</span><div id="sw">{ACCENTS.map(([a,b])=><i key={a} style={{'--c':`linear-gradient(135deg,${a},${b})`}} onClick={()=>{set('ac',a);set('ac2',b)}}/>)}/>)}</div></label>
  <button className="btn" onClick={onClose}>✕</button></aside>}
