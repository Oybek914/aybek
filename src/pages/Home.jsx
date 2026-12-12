import {useEffect,useState} from 'react';import {Link} from 'react-router-dom';import {useList} from '../hooks/useList';import {SKILL_COUNT} from '../data';import {SITES} from '../sites';import {useSettings} from '../context/SettingsContext';import {Section} from '../hooks/useAnim';
import Hero from '../components/Hero';import {Services,Chips} from '../components/Sections';import Comments from '../components/Comments';import GitStats from '../components/GitStats';
export default function Home(){const {t}=useSettings(),pr=useList('projects'),cm=useList('comments'),[vi,setVi]=useState(0);
 useEffect(()=>{let v=Number(localStorage.getItem('vis'))||0;if(!sessionStorage.vs){v++;localStorage.setItem('vis',v);sessionStorage.vs=1}setVi(v)},[]);
 return <div className="wrap"><Hero stats={{sk:SKILL_COUNT,pr:SITES.length+pr.items.length,cm:cm.items.length,vi}}/>
  <Section id="skills-prev"><div className="sh"><div><h2>{t('h_skills')}</h2><p className="sub" style={{margin:'10px 0 0'}}>{t('skills_sub')}</p></div><Link className="pill green" to="/skills">{t('all')} →</Link></div><Chips/></Section>
  <GitStats/><Services/><Comments {...cm}/></div>}
