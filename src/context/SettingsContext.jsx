import {createContext,useContext,useEffect,useState,useCallback} from 'react';
import * as i18n from '../i18n';

const T = i18n.T;
const Ctx = createContext();
export const useSettings = () => useContext(Ctx);

const def = {lang:'uz',font:'sans',anim:'full',bg:'aurora',theme:'dark',wall:'none',ac:'#7c5cff',ac2:'#ff7a59'};

function loadSettings(){
  try {
    const raw = localStorage.getItem('set3');
    if(!raw) return def;
    const parsed = JSON.parse(raw);
    if(!parsed || typeof parsed !== 'object') return def;
    return {...def, ...parsed};
  } catch {
    return def;
  }
}

export function SettingsProvider({children}){
  const [S,setS] = useState(loadSettings);

  useEffect(() => {
    try {
      const b = document.body;
      if(b){
        b.dataset.anim = S.anim;
        b.dataset.bg = S.bg;
        b.dataset.theme = S.theme;
        b.dataset.font = S.font;
      }
      document.documentElement.lang = S.lang || 'uz';
      document.documentElement.style.setProperty('--ac', S.ac || '#7c5cff');document.documentElement.style.setProperty('--ac2', S.ac2 || '#ff7a59');
      localStorage.setItem('set3', JSON.stringify(S));
    } catch {}
  }, [S]);

  const set = (k,v) => setS(s => ({...s, [k]:v}));
  const t = useCallback(k => {
    const lang = S.lang || 'uz';
    return (T[lang] && T[lang][k]) || (T.en && T.en[k]) || k;
  }, [S.lang]);

  return <Ctx.Provider value={{S,set,t}}>{children}</Ctx.Provider>;
}
