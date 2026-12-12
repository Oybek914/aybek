import {useState} from 'react';
const clip=(s,n)=>String(s??'').trim().slice(0,n);
// Ma'lumotlar brauzerning localStorage ida saqlanadi (backend kerak emas)
export function useList(key){
 const [items,setItems]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch{return[]}});
 const [err,setErr]=useState('');
 const save=l=>{try{localStorage.setItem(key,JSON.stringify(l));setItems(l);return true}catch{setErr('Xotira to‘ldi: rasmni kichikroq tanlang yoki eski yozuvlarni o‘chiring');return false}};
 const fail=m=>{setErr(m);return false};
 const add=async b=>{let it;
  if(key==='projects'){let u;try{u=new URL(b.u)}catch{return fail('Havola noto‘g‘ri')}
   if(!/^https?:$/.test(u.protocol))return fail('Faqat http/https havola');
   it={u:u.href,t:clip(b.t,80),a:clip(b.a,40),d:clip(b.d,400),g:clip(b.g,100),img:typeof b.img==='string'&&b.img.startsWith('data:image/')?b.img:''};if(!it.t)return fail('Sayt nomi kerak')}
  else{it={n:clip(b.n,40),x:clip(b.x,400),r:Math.min(5,Math.max(1,parseInt(b.r)||5))};if(!it.n||!it.x)return fail('Ism va izoh kerak')}
  if(!save([{id:Date.now()+''+Math.random(),at:Date.now(),mine:true,...it},...items].slice(0,200)))return false;setErr('');return true};
 const remove=async id=>{save(items.filter(x=>x.id!==id))};
 return {items,err,add,remove}}
