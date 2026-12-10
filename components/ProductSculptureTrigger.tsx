"use client";
import {useState} from 'react';
import Image from 'next/image';
const artwork:Record<string,string>={'smartpayroll-cloud':'Connected data network','smartpayroll-desktop':'Layered processing engine','smartpfesic':'Protective compliance structure','smartfa':'Financial analytics architecture','smartpls':'Optical lens and light spectrum'};
export default function ProductSculptureTrigger({slug}:{slug:string}){
 const [active,setActive]=useState(false);
 if(!artwork[slug])return null;
 return <button type="button" className="product-art rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c5a572]" aria-label={`Explore illustration: ${artwork[slug]}`} aria-pressed={active} data-active={active} onClick={()=>setActive(v=>!v)}><Image src={`/art/${slug}.svg`} alt={artwork[slug]} width={900} height={750} priority unoptimized/></button>;
}
