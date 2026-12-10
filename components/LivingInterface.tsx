"use client";
import {useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import Image from 'next/image';
import type {Product} from '@/lib/data';
import {Check,Layers} from 'lucide-react';
export default function LivingInterface({product}:{product:Product}){
 const [selected,setSelected]=useState(0);const reduced=useReducedMotion();const items=product.highlights??[];const current=items[selected];
 return <div className="living-visual"><motion.div className="living-window" initial={false} animate={reduced?{}:{y:[0,-6,0]}} transition={{duration:7,repeat:Infinity,ease:'easeInOut'}}><div className="living-toolbar"><span className="living-dots">● ● ●</span><span>{product.name}</span><span>Overview</span></div>{product.slug==='smartpayroll-cloud'?<Image src="/product-screenshots/dashboard-real.jpg" alt="SmartPayroll Cloud dashboard screenshot" width={1600} height={794} className="living-shot" priority/>:<div className="living-workspace"><aside><Layers size={22}/>{items.slice(0,5).map((item,i)=><button type="button" key={item.title} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item.title}</button>)}</aside><div className="living-detail"><span className="living-kicker">CAPABILITY PREVIEW</span><h3>{current?.title??product.category}</h3><p>{current?.description??product.tagline}</p><div className="living-lines" aria-hidden="true">{[82,57,94,68].map((n,i)=><div key={i}><i style={{width:`${n}%`}}/></div>)}</div>{(current?.bullets??product.features).slice(0,3).map(b=><div className="living-check" key={b}><Check size={14}/>{b}</div>)}</div></div>}</motion.div><div className="living-float"><span className="living-kicker">{product.category}</span><strong>{product.tagline}</strong></div><p className="living-caption">{product.slug==='smartpayroll-cloud'?'Actual dashboard screenshot':'Illustrative capability preview · not actual software UI'}</p></div>;
}
