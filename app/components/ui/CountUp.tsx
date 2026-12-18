'use client';

import {useEffect, useRef, useState} from 'react';

// Shows a number that counts up from 0 once it scrolls into view.
// Server-rendered HTML shows the final value, so content is readable without JavaScript.
// Users who prefer reduced motion see the final value straight away.
export default function CountUp({to, suffix='', duration=1600}:{to:number; suffix?:string; duration?:number}){
 const ref=useRef<HTMLSpanElement>(null);
 const [value,setValue]=useState(to);
 useEffect(()=>{
  const el=ref.current;
  if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let frame=0;
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   observer.disconnect();
   setValue(0);
   const start=performance.now();
   const tick=(now:number)=>{
    const t=Math.min(1,(now-start)/duration);
    setValue(Math.round(to*(1-Math.pow(1-t,3))));
    if(t<1)frame=requestAnimationFrame(tick);
   };
   frame=requestAnimationFrame(tick);
  },{threshold:.4});
  observer.observe(el);
  return()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[to,duration]);
 return <span ref={ref}>{value}{suffix}</span>;
}
