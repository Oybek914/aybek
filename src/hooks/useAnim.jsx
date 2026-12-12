import {useEffect,useState,useRef} from 'react';
export function useTyping(words,on){const [s,setS]=useState('');
 useEffect(()=>{if(!on){setS(words[0]);return}let i=0,j=0,d=false,to;
  const f=()=>{const w=words[i];setS(w.slice(0,j));if(!d&&j++===w.length){d=true;to=setTimeout(f,1400);return}
   if(d&&--j<0){d=false;j=0;i=(i+1)%words.length}to=setTimeout(f,d?40:90)};f();return()=>clearTimeout(to)},[words,on]);return s}
export function useTypeText(txt,on){const [s,setS]=useState('');
 useEffect(()=>{if(!on){setS(txt);return}let i=0,to;const f=()=>{setS(txt.slice(0,i++));if(i<=txt.length)to=setTimeout(f,45)};f();return()=>clearTimeout(to)},[txt,on]);return s}
export function Count({to,on}){const [n,setN]=useState(0);
 useEffect(()=>{if(!on){setN(to);return}let c=0;const id=setInterval(()=>{c+=Math.max(1,Math.ceil(to/25));if(c>=to){c=to;clearInterval(id)}setN(c)},40);return()=>clearInterval(id)},[to,on]);return n}
export function Section({id,children}){const r=useRef();
 useEffect(()=>{const io=new IntersectionObserver(e=>e[0].isIntersecting&&r.current.classList.add('in'),{threshold:.15});io.observe(r.current);return()=>io.disconnect()},[]);
 return <section id={id} ref={r} className="rv">{children}</section>}
export function Tilt({className,anim,children}){const r=useRef();
 const mv=e=>{if(!anim)return;const b=r.current.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  r.current.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`};
 return <div ref={r} className={className} onMouseMove={mv} onMouseLeave={()=>r.current.style.transform=''}>{children}</div>}
