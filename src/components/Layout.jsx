import {useEffect,useState} from 'react';import {Link,Outlet,useLocation} from 'react-router-dom';import {useSettings} from '../context/SettingsContext';import {useAuth} from '../context/AuthContext';import {CFG} from '../data';
import {Background,ScrollUi} from './Effects';import Header from './Header';import SettingsPanel from './SettingsPanel';import Palette from './Palette';import Chat from './Chat';
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{scrollTo({top:0})},[pathname]);return null}
export default function Layout(){const [open,setOpen]=useState(false),{t}=useSettings(),{owner}=useAuth();
 return <><div id="mesh"/><Background/><ScrollUi/><ScrollTop/><Header onOpen={()=>setOpen(true)}/><SettingsPanel open={open} onClose={()=>setOpen(false)}/><Palette onSettings={()=>setOpen(true)}/>
  <main><Outlet/></main><Chat/>
  <footer>© 2026 Aybek Ermaxamatov<Link className="adm" to="/admin">{t('a_btn')}{owner?' ✓':''}</Link></footer></>}
