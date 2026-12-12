import {createContext,useContext,useEffect,useState} from 'react';import {ADMIN_EMAIL,ADMIN_PASSWORD} from '../data';
const Ctx=createContext();export const useAuth=()=>useContext(Ctx);
// email/parol hali o'zgartirilmagan bo'lsa, kirish yopiq turadi
const configured=ADMIN_EMAIL!=='sizning@email.com'&&ADMIN_PASSWORD!=='ozingizning-parolingiz'&&!!ADMIN_PASSWORD;
export function AuthProvider({children}){
 // Kirish holati faqat xotirada turadi: sahifa yangilansa yoki sayt qayta ochilsa, yana login so'raydi
 const [owner,setOwner]=useState(false);
 useEffect(()=>{try{localStorage.removeItem('admin')}catch{}},[]); // oldingi versiyada eslab qolingan kirishni o'chiradi
 const login=(email,pass)=>{const ok=configured&&email.trim().toLowerCase()===ADMIN_EMAIL.toLowerCase()&&pass===ADMIN_PASSWORD;if(ok)setOwner(true);return ok};
 const logout=()=>setOwner(false);
 return <Ctx.Provider value={{owner,login,logout,configured}}>{children}</Ctx.Provider>}
