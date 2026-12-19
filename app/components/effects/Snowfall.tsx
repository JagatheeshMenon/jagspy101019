'use client';

import {useEffect, useRef} from 'react';

type Flake = {x: number; y: number; r: number; speed: number; sway: number; phase: number};

// Falling snow drawn on a full-screen canvas. It is mounted only while snow is switched on,
// so turning it off removes the canvas and stops the animation.
export default function Snowfall(){
 const canvas = useRef<HTMLCanvasElement>(null);

 useEffect(()=>{
  const el = canvas.current;
  const ctx = el?.getContext('2d');
  if(!el || !ctx) return;

  let width = 0, height = 0, flakes: Flake[] = [], frame = 0, last = performance.now();

  const spawn = (flake?: Flake): Flake => ({
   x: Math.random() * width,
   y: flake ? -10 : Math.random() * height,
   r: 1 + Math.random() * 2.6,
   speed: 25 + Math.random() * 45,
   sway: 8 + Math.random() * 18,
   phase: Math.random() * Math.PI * 2
  });

  function resize(){
   const dpr = Math.min(window.devicePixelRatio || 1, 2);
   width = window.innerWidth;
   height = window.innerHeight;
   el!.width = width * dpr;
   el!.height = height * dpr;
   el!.style.width = width + 'px';
   el!.style.height = height + 'px';
   ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
   const count = Math.min(160, Math.round(width * height / 12000));
   flakes = Array.from({length: count}, () => spawn());
  }

  function tick(now: number){
   const dt = Math.min(0.05, (now - last) / 1000);
   last = now;
   ctx!.clearRect(0, 0, width, height);
   for(const f of flakes){
    f.phase += dt;
    f.y += f.speed * dt;
    f.x += Math.sin(f.phase) * f.sway * dt;
    if(f.y > height + 10) Object.assign(f, spawn(f));
    if(f.x < -10) f.x = width + 10;
    if(f.x > width + 10) f.x = -10;
    ctx!.beginPath();
    ctx!.fillStyle = 'rgba(255,255,255,' + (0.45 + f.r / 6).toFixed(2) + ')';
    ctx!.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx!.fill();
   }
   frame = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize);
  frame = requestAnimationFrame(tick);
  return ()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener('resize', resize);
   ctx.clearRect(0, 0, width, height);
  };
 },[]);

 return <canvas ref={canvas} className="snowfall" aria-hidden="true"/>;
}
