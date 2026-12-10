"use client";
import {useCallback,useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {createPortal} from 'react-dom';

// Project a triangulated sphere into an architectural elevation.
const rings=12, segments=24;
const point=(r:number,s:number)=>{const t=Math.PI*r/rings,p=2*Math.PI*(s+(r%2)*.5)/segments;const x=Math.sin(t)*Math.cos(p),y=Math.cos(t),z=Math.sin(t)*Math.sin(p);return [400+180*(x*.94+z*.34),300+180*(y*.98-z*.18)];};
const edges=Array.from({length:rings},(_,r)=>Array.from({length:segments},(_,s)=>{const a=point(r,s),b=point(r+1,s),c=point(r+1,(s+1)%segments),d=point(r,(s+1)%segments);return `M${a.join(',')}L${b.join(',')}L${c.join(',')}L${a.join(',')}L${d.join(',')}`;}));
export default function GlassEntrance(){
 const [mounted,setMounted]=useState(false),[visible,setVisible]=useState(true),[opening,setOpening]=useState(false);
 const busy=useRef(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null),dialog=useRef<HTMLDivElement>(null);
 const finish=useCallback(()=>{try{sessionStorage.setItem('smooth-intro-v13','1');}catch{}setVisible(false);},[]);
 const enter=useCallback(()=>{if(busy.current)return;busy.current=true;setOpening(true);timer.current=setTimeout(finish,950);},[finish]);
 useEffect(()=>{setMounted(true);try{if(sessionStorage.getItem('smooth-intro-v13')||matchMedia('(prefers-reduced-motion: reduce)').matches)setVisible(false);}catch{}},[]);
 useEffect(()=>{if(!mounted||!visible)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const siblings=Array.from(document.body.children).filter(el=>el!==dialog.current&&el instanceof HTMLElement&&el.tagName!=='SCRIPT') as HTMLElement[];const prior=siblings.map(el=>el.inert);siblings.forEach(el=>el.inert=true);dialog.current?.focus();const auto=setTimeout(enter,10000);return()=>{clearTimeout(auto);if(timer.current)clearTimeout(timer.current);document.body.style.overflow=old;siblings.forEach((el,i)=>el.inert=prior[i]);};},[mounted,visible,enter]);
 if(!visible)return null;
 const content=<div ref={dialog} role="dialog" aria-modal="true" aria-label="Welcome to Smooth Infotech" tabIndex={-1} className={`blueprint-intro ${opening?'blueprint-opening':''}`} onClick={enter} onKeyDown={e=>{if(e.key==='Escape')finish();if(e.key==='Enter'&&e.target===e.currentTarget)enter();if(e.key==='Tab'){const buttons=dialog.current?.querySelectorAll('button');if(buttons?.length){e.preventDefault();const index=Array.from(buttons).indexOf(document.activeElement as HTMLButtonElement);buttons[(index+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}}}}>
 <div className="blueprint-grid"/><div className="blueprint-frame"/><div className="blueprint-meta"><span>SMOOTH INFOTECH / EST. EXPERTISE</span></div>
 <svg className="blueprint-drawing" viewBox="0 0 800 600" fill="none" aria-hidden="true"><g stroke="#c5a572" strokeWidth=".65" opacity=".45" className="blueprint-guides"><path d="M80 300H720M400 45V555M220 90V510M580 90V510M190 120H610M190 480H610" strokeDasharray="4 7"/><rect x="220" y="120" width="360" height="360"/><circle cx="400" cy="300" r="205"/><circle cx="400" cy="300" r="228" strokeDasharray="1 8"/><path d="M220 100H580M220 94V106M580 94V106M600 120V480M594 120H606M594 480H606"/></g><g stroke="#e4cfa4" strokeWidth=".85" className="blueprint-mesh">{edges.map((ring,r)=><g key={r} className="blueprint-ring" style={{animationDelay:`${r*65}ms`}}>{ring.map((d,s)=><path key={s} d={d}/>)}</g>)}</g><g fill="#f5e0b7">{[0,1,2,3,4,5,6,7].map(i=><circle key={i} cx={400+205*Math.cos(i*Math.PI/4)} cy={300+205*Math.sin(i*Math.PI/4)} r="2"/>)}</g></svg>
 <div className="blueprint-copy"><Image src="/genesis-emblem.png" alt="" width={70} height={70} priority/><p>SMOOTH INFOTECH</p><h2>30+ Years of Expertise.<br/>Built for Tomorrow.</h2><button type="button" className="blueprint-enter" onClick={enter}>Explore the architecture <span aria-hidden="true">↗</span></button></div><button type="button" className="blueprint-skip" onClick={e=>{e.stopPropagation();finish();}}>Skip introduction</button><div className="blueprint-bottom" aria-hidden="true">PRECISION / EXPERIENCE / INTELLIGENCE</div></div>;
 return mounted?createPortal(content,document.body):content;
}
