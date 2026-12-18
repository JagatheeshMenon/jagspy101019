'use client';

import {createContext,useContext,useState} from 'react';
import type {ReactNode} from 'react';
import type {Project} from '../../content/data';
import CaseStudyDialog from './CaseStudyDialog';

// Owns the single case-study dialog. Any section can open one via useOpenCaseStudy().
const CaseStudyContext=createContext<((project:Project)=>void)|null>(null);

export function CaseStudyProvider({children}:{children:ReactNode}){
 const [selected,setSelected]=useState<Project|null>(null);
 return <CaseStudyContext.Provider value={setSelected}>
  {children}
  <CaseStudyDialog project={selected} onClose={()=>setSelected(null)}/>
 </CaseStudyContext.Provider>;
}

export function useOpenCaseStudy(){
 const open=useContext(CaseStudyContext);
 if(!open)throw new Error('useOpenCaseStudy must be used inside CaseStudyProvider');
 return open;
}
