'use client';

import {useEffect} from 'react';

// Reports one page view each time the home page loads. The server ignores admin visits.
export default function PageViewTracker(){
 useEffect(()=>{
  fetch('/api/track', {method:'POST', keepalive:true}).catch(()=>{});
 },[]);
 return null;
}
