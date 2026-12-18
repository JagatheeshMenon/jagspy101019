'use client';

import {useEffect,useRef} from 'react';
import type {Project} from '../../content/data';
import {diagrams} from '../../content/architecture';
import {walkthroughs} from '../../content/walkthroughs';
import ArchitectureDiagram from './ArchitectureDiagram';
import PlatformFlow from './PlatformFlow';
import Tags from '../ui/Tags';

// Modal with the full story for one project. The visual is chosen from the project id:
// an interactive walkthrough if one exists, otherwise an architecture diagram if one exists.
export default function CaseStudyDialog({project, onClose}:{project:Project|null; onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  if(project&&!dialog.current?.open)dialog.current?.showModal();
  else if(!project&&dialog.current?.open)dialog.current.close();
 },[project]);
 return <dialog ref={dialog} className="case-dialog" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
  {project&&<CaseStudyBody project={project} onClose={onClose}/>}
 </dialog>;
}

function CaseStudyBody({project, onClose}:{project:Project; onClose:()=>void}){
 const walkthrough=walkthroughs[project.id];
 const diagram=diagrams[project.id];
 return <div className="dialog-inner">
  <button className="close" onClick={onClose} aria-label="Close case study">×</button>
  <div className="section-kicker">{project.type} / {project.category}</div>
  <h2>{project.title}</h2>
  <p className="lead">{project.summary}</p>
  {walkthrough?<PlatformFlow key={project.id} walkthrough={walkthrough}/>
   :diagram?<ArchitectureDiagram key={project.id} projectId={project.id}/>
   :null}
  <h3>Challenge</h3>
  <p>{project.challenge}</p>
  <h3>Approach</h3>
  <p>{project.approach}</p>
  <h3>Technology</h3>
  <Tags items={project.stack}/>
 </div>;
}
