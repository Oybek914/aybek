import {useSettings} from '../context/SettingsContext';import {useList} from '../hooks/useList';import {SITES} from '../sites';import SiteCard from '../components/SiteCard';
export default function Sites(){const {t}=useSettings(),{items}=useList('projects');
 const ids=new Set(SITES.map(s=>s.id)),all=[...SITES,...items.filter(x=>!ids.has(x.id)).map(x=>({...x,mine:false}))];
 return <section className="wrap page"><h1 className="ph">{t('h_sites')}</h1><p className="sub">{t('sites_sub')}</p><p className="sub tap">{t('sites_tap')}</p>
  {all.length?<div className="sgrid">{all.map(s=><SiteCard key={s.id} s={s}/>)}</div>:<p className="sub">{t('sites_empty')}</p>}</section>}
