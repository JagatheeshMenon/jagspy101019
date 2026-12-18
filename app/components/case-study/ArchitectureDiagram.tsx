'use client';

import {useEffect,useState} from 'react';
import type { CSSProperties } from 'react';
import { diagrams } from '../../content/architecture';

export default function ArchitectureDiagram({projectId}:{projectId:string}){
 const flows=diagrams[projectId];
 const [flowIndex,setFlowIndex]=useState(0);
 const [active,setActive]=useState(0);
 const [playing,setPlaying]=useState(false);
 const flow=flows?.[flowIndex];
 const last=(flow?.nodes.length??1)-1;
 useEffect(()=>{
  setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 },[]);
 useEffect(()=>{
  if(!playing||active>=last)return;
  const timer=window.setTimeout(()=>{
   setActive(active+1);
   if(active+1===last)setPlaying(false);
  },2400);
  return()=>window.clearTimeout(timer);
 },[active,playing,last,flowIndex]);
 if(!flow)return null;
 const choose=(i:number)=>{
  setFlowIndex(i);setActive(0);setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 };
 const play=()=>{
  if(playing){setPlaying(false);return}
  if(active>=last)setActive(0);
  setPlaying(true);
 };
 return <section className="architecture" aria-label="Illustrative architecture diagram">
  <div className="arch-heading"><div><h3>Solution at a glance</h3><p>Illustrative architecture · select a stage to explore</p></div><button className="arch-play" onClick={play}>{playing?'Ⅱ Pause':active===last?'↻ Replay':'▶ Play'}</button></div>
  {flows.length>1?<div className="arch-tabs" aria-label="Architecture flows">{flows.map((f,i)=><button type="button" key={f.title} aria-pressed={i===flowIndex} onClick={()=>choose(i)}>{f.title}</button>)}</div>:<div className="arch-flow-title">{flow.title}</div>}
  <div className="arch-track" style={{'--stages':flow.nodes.length} as CSSProperties}>
   {flow.nodes.map((node,i)=><div key={node.label} className={'arch-stage '+(i===active?'current':i<active?'complete':'waiting')}>
    <button type="button" className="arch-node" aria-pressed={i===active} onClick={()=>{setActive(i);setPlaying(false)}}>
     <span className="arch-kind">{node.kind}</span><strong>{node.label}</strong><span className="arch-detail">{node.detail}</span>
    </button>
    {i<last&&<div className={'arch-connector '+(i<active?'passed':i===active&&playing?'moving':'')} aria-hidden="true"><span/></div>}
   </div>)}
  </div>
  <div className="arch-info" aria-live={playing?'off':'polite'}><span>Stage {active+1} of {flow.nodes.length}</span><strong>{flow.nodes[active].label}</strong><p>{flow.nodes[active].description}</p></div>
  {flow.note&&<p className="arch-note">{flow.note}</p>}
 </section>;
}
