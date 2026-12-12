import {useEffect,useRef} from 'react';import {useSettings} from '../context/SettingsContext';
const rgb=h=>{const n=parseInt(String(h).replace('#',''),16)||0;return [n>>16&255,n>>8&255,n&255]};
export function Background(){const {S}=useSettings(),ref=useRef();
 useEffect(()=>{const cv=ref.current;if(!cv)return;const cx=cv.getContext('2d'),m=S.bg,A=rgb(S.ac),B=rgb(S.ac2||'#ff7a59'),LD=document.body.dataset.theme==='light';let W,H,P,raf,to;
  const mix=t=>A.map((a,i)=>Math.round(a+(B[i]-a)*t));
  const init=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;const n=m==='matrix'?Math.ceil(W/16):m==='stars'?150:Math.round(Math.min(150,W*H/14000));
   P=Array.from({length:n},()=>m==='matrix'?{y:Math.random()*H}:{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.4+.6,p:Math.random()*6});cx.clearRect(0,0,W,H)};
  const loop=()=>{const bg=getComputedStyle(document.body).getPropertyValue('--bg').trim()||'#05080f';
   if(m==='matrix'){cx.globalAlpha=.14;cx.fillStyle=bg;cx.fillRect(0,0,W,H);cx.globalAlpha=1;cx.fillStyle=S.ac;cx.font='14px monospace';
    P.forEach((p,i)=>{cx.fillText(String.fromCharCode(33+Math.random()*90),i*16,p.y);p.y=p.y>H+Math.random()*9000?0:p.y+16})}
   else if(m==='stars'){cx.clearRect(0,0,W,H);cx.fillStyle=LD?'#334155':'#cfe0ff';P.forEach(p=>{p.x=(p.x+p.vx*.5+W)%W;p.y=(p.y+p.vy*.5+H)%H;p.p+=.05;cx.globalAlpha=.3+.7*Math.abs(Math.sin(p.p));cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});cx.globalAlpha=1}
   else{cx.clearRect(0,0,W,H);P.forEach(p=>{p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H});const L=150;
    for(let i=0;i<P.length;i++){const p=P[i];for(let j=i+1;j<P.length;j++){const q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
     if(d<L){cx.strokeStyle=`rgba(${mix((p.x+q.x)/2/W)},${(1-d/L)*(LD?.35:.5)})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
    cx.fillStyle=LD?'rgba(30,41,59,.7)':'rgba(215,228,255,.85)';P.forEach(p=>{cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()})}
   if(m==='matrix')to=setTimeout(()=>{raf=requestAnimationFrame(loop)},60);else raf=requestAnimationFrame(loop)};
  init();if(S.anim!=='off'&&['particles','matrix','stars'].includes(m))loop();addEventListener('resize',init);
  return()=>{cancelAnimationFrame(raf);clearTimeout(to);removeEventListener('resize',init)}},[S.bg,S.anim,S.ac,S.ac2,S.theme]);
 return <canvas id="bg" ref={ref}/>}
export function ScrollUi(){const bar=useRef(),up=useRef(),gl=useRef();
 useEffect(()=>{const sc=()=>{const h=document.documentElement;if(bar.current)bar.current.style.width=(h.scrollHeight>innerHeight?scrollY/(h.scrollHeight-innerHeight)*100:0)+'%';if(up.current)up.current.classList.toggle('show',scrollY>500)};
  const mm=e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')}if(gl.current){gl.current.style.left=e.clientX+'px';gl.current.style.top=e.clientY+'px'}};
  addEventListener('scroll',sc);addEventListener('mousemove',mm);sc();return()=>{removeEventListener('scroll',sc);removeEventListener('mousemove',mm)}},[]);
 const {S}=useSettings();
 return <><div id="wall" style={{backgroundImage:S.wall==='none'?'none':`url(/wallpapers/${S.wall}.jpg)`,opacity:S.wall==='none'?0:.22}}/><div id="aur"/><div id="glow" ref={gl}/><div id="bar" ref={bar}/><button id="up" ref={up} onClick={()=>scrollTo({top:0})} aria-label="Up">↑</button></>}
