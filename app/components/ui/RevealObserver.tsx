'use client';

import {useEffect} from 'react';

// Adds the "visible" class to each .reveal element once it scrolls into view.
// Renders nothing; mount it once on the page after the sections.
export default function RevealObserver(){
 useEffect(()=>{
  const items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(x=>x.classList.add('visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
  }),{threshold:.08});
  items.forEach(x=>observer.observe(x));
  return()=>observer.disconnect();
 },[]);
 return null;
}
