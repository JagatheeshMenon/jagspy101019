'use client';

import {createContext, useContext, useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import Snowfall from './Snowfall';

const STORAGE_KEY = 'snowfall';

type Snow = {on: boolean; toggle: ()=>void};
const SnowContext = createContext<Snow | null>(null);

// Snow is on by default. A visitor who switches it off has that choice remembered on this device.
export function SnowProvider({children}:{children:ReactNode}){
 const [on, setOn] = useState(true);

 useEffect(()=>{
  try{ if(localStorage.getItem(STORAGE_KEY) === 'off') setOn(false); }catch{}
 },[]);

 function toggle(){
  const next = !on;
  setOn(next);
  try{ localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off'); }catch{}
 }

 return <SnowContext.Provider value={{on, toggle}}>
  {children}
  {on && <Snowfall/>}
 </SnowContext.Provider>;
}

export function useSnow(){
 const snow = useContext(SnowContext);
 if(!snow) throw new Error('useSnow must be used inside SnowProvider');
 return snow;
}
