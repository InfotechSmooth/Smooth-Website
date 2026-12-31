"use client";
import { useEffect } from "react";
export default function PrestigeEffects(){
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)');
    const move=(e:PointerEvent)=>{
      if(media.matches || !(e.target instanceof Element)) return;
      const card=e.target.closest<HTMLElement>('.card-hover');
      if(!card)return;
      const r=card.getBoundingClientRect();
      card.style.setProperty('--spot-x',`${e.clientX-r.left}px`);
      card.style.setProperty('--spot-y',`${e.clientY-r.top}px`);
    };
    document.addEventListener('pointermove',move,{passive:true});
    return()=>document.removeEventListener('pointermove',move);
  },[]);
  return null;
}
