'use client';

import {useEffect, useRef} from 'react';
import {ecosystem} from '../../content/site';

// Interactive technology ecosystem: a video that starts muted on its own, with native controls
// to play or unmute. The attribute alone is not always honoured, so playback is also requested here.
export default function TechnologyEcosystem(){
 const video=useRef<HTMLVideoElement>(null);
 useEffect(()=>{
  const el=video.current;
  if(!el)return;
  el.muted=true;
  el.play().catch(()=>{});
 },[]);
 return <figure className="ecosystem-card">
  <video ref={video} className="ecosystem-video" src={ecosystem.video.src} autoPlay muted controls preload="auto" playsInline aria-label={ecosystem.video.label}>
   Your browser does not support embedded video.
  </video>
 </figure>;
}
