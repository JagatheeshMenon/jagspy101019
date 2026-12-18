'use client';
import {useEffect,useRef,useState} from 'react';
import type {Walkthrough} from '../../content/walkthroughs';

// Animated walkthrough over an architecture image: a marker travels each stage's path,
// then the player moves to the next stage. Content lives in content/walkthroughs.ts.
const duration=3700;
const defaultAccent='#008fce';
const pausedMarker='#005790';

export default function PlatformFlow({walkthrough}:{walkthrough:Walkthrough}){
 const [routeIndex,changeRoute]=useState(0);
 const {routes}=walkthrough;
 return <>{routes.length>1&&<div className="pf-paths">{routes.map((route,i)=><button key={route.button} aria-pressed={routeIndex===i} onClick={()=>changeRoute(i)}>{route.button}</button>)}</div>}
 <Player key={routeIndex} walkthrough={walkthrough} routeIndex={routeIndex}/></>;
}

function Player({walkthrough,routeIndex}:{walkthrough:Walkthrough; routeIndex:number}){
 const route=walkthrough.routes[routeIndex];
 const stages=route.stages;
 const [revision,refresh]=useState(0);
 const [step,setStep]=useState(0),[running,run]=useState(false),[zoom,setZoom]=useState(false);
 const path=useRef<SVGPathElement>(null),dot=useRef<SVGGElement>(null),elapsed=useRef(0);
 const viewport=useRef<HTMLDivElement>(null);
 const stage=stages[step];
 // The last stage of a route is its outcome when the route defines a finalAccent.
 const outcome=!!route.finalAccent&&step===stages.length-1;
 const accent=outcome?route.finalAccent:(route.accent??defaultAccent);
 useEffect(()=>{
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  const change=()=>run(!pref.matches);
  change();pref.addEventListener('change',change);
  return()=>pref.removeEventListener('change',change);
 },[]);
 useEffect(()=>{
  const curve=path.current!,marker=dot.current!,length=curve.getTotalLength();
  let frame=0,previous=performance.now();
  function paint(now:number){
   if(running)elapsed.current+=Math.min(100,now-previous);
   previous=now;
   const pos=curve.getPointAtLength(length*Math.min(1,elapsed.current/duration));
   marker.setAttribute('transform','translate('+pos.x+' '+pos.y+')');
   if(!running)return;
   if(elapsed.current>=duration){
    if(step===stages.length-1)run(false);
    else{elapsed.current=0;setStep(step+1)}
   }else frame=requestAnimationFrame(paint);
  }
  paint(previous);return()=>cancelAnimationFrame(frame);
 },[running,step,revision]);
 function toggle(){
  if(!running&&elapsed.current>=duration){elapsed.current=0;setStep(0)}
  run(!running);
 }
 return <section className="platform" aria-label={walkthrough.label}>
  <div className="pf-controls"><strong>{route.heading}</strong>
   <button onClick={toggle}>{running?'Pause':elapsed.current>=duration?'Replay':'Play'}</button>
   <button aria-pressed={zoom} onClick={()=>{setZoom(!zoom);if(!zoom)run(false);viewport.current?.scrollTo(0,0)}}>{zoom?'Fit image':'Zoom in'}</button>
  </div>
  <div className="pf-window" ref={viewport} tabIndex={0} aria-label="Architecture illustration">
   <div className={zoom?'pf-image enlarged':'pf-image'}>
    <img src={walkthrough.image} alt={walkthrough.alt} width="1672" height="941"/>
    <svg viewBox="0 0 1672 941" aria-hidden="true">
     {stage.boxes.map(([x,y,w,h],i)=><rect key={i} x={x-4} y={y-4} width={w+8} height={h+8} rx="19" fill="#06bcfa" fillOpacity=".08" stroke={accent} strokeWidth="5"/>)}
     <path ref={path} d={stage.line} fill="none" stroke={accent} strokeOpacity=".33" strokeWidth="11" strokeLinecap="round"/>
     <g ref={dot}><circle r="20" fill={accent} opacity=".23"/><circle r="10" fill={outcome?accent:pausedMarker} stroke="white" strokeWidth="4"/></g>
    </svg>
   </div>
  </div>
  <div className="pf-tabs">{stages.map((s,i)=><button key={s.name} aria-pressed={step===i} onClick={()=>{elapsed.current=0;run(false);setStep(i);refresh(r=>r+1)}}>{s.name}</button>)}</div>
  <p aria-live={running?'off':'polite'}>{stage.text}</p>
 </section>;
}
