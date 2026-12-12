import {useSettings} from '../context/SettingsContext';import {Section} from '../hooks/useAnim';import {SKILLS} from '../data';
const TECH=[['HTML','#f97316'],['CSS','#3b82f6'],['JavaScript','#facc15'],['React','#38bdf8'],['Vite','#a78bfa'],['Tailwind','#22d3ee'],['Git','#f87171'],['GitHub','#e2e8f0'],['REST API','#34d399'],['Node.js','#84cc16'],['Express','#94a3b8'],['Responsive','#f472b6']];
export function Chips(){const row=rev=><div className={'mrow'+(rev?' rev':'')}><div>{[...TECH,...TECH].map(([n,c],i)=><span className="tc" key={i}><i style={{'--c':c}}>{n[0]}</i>{n}</span>)}</div></div>;
 return <div className="marq" aria-hidden="true">{row(false)}{row(true)}</div>}
export function About(){const {t}=useSettings();return <Section id="about"><h2>{t('h_about')}</h2><div className="card"><p>{t('about1')}</p><p style={{marginTop:12,color:'var(--mu)'}}>{t('about2')}</p></div></Section>}
const IC=[<path d="M3 5h18v11H3zM8 20h8M12 16v4"/>,<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>,<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3"/>];
export function Services(){const {t}=useSettings();return <Section id="services"><h2>{t('h_serv')}</h2>
 <div className="grid">{[1,2,3].map(n=><div className="card svc" key={n}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{IC[n-1]}</svg><h3>{t('sv'+n+'t')}</h3><p>{t('sv'+n)}</p></div>)}</div></Section>}
export function Skills(){const {t}=useSettings();return <Section id="skills"><h2>{t('h_skills')}</h2><p className="sub">{t('skills_sub')}</p>
 <div className="grid">{SKILLS.map(g=><div className="card sk" key={g.g}><h3>{t(g.g)}</h3>{g.items.map(([n,v])=><div className="it" key={n}><b><span>{n}</span><span>{v}%</span></b><div className="bar"><i style={{'--w':v+'%'}}/></div></div>)}</div>)}</div></Section>}
export function Path(){const {t}=useSettings();return <Section id="path"><h2>{t('h_path')}</h2>
 <ol className="tl">{[1,2,3,4].map(n=><li key={n}><b>{t('l'+n+'t')}</b><p>{t('l'+n)}</p></li>)}</ol></Section>}
