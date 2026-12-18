'use client';

import {useState} from 'react';
import {projects} from '../../content/data';
import {work} from '../../content/site';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../case-study/ProjectCard';
import {useOpenCaseStudy} from '../case-study/CaseStudyProvider';

// Filter buttons are derived from the categories in the project data.
const categories=Array.from(new Set(projects.map(p=>p.category)));
const filters=[work.allFilter,...categories];

export default function SelectedWork(){
 const [filter,setFilter]=useState(work.allFilter);
 const openCaseStudy=useOpenCaseStudy();
 const visible=projects.filter(p=>filter===work.allFilter||p.category===filter);
 return <Section id="work" variant="works">
  <SectionHeading kicker={work.kicker} heading={work.heading}/>
  <div className="filter" aria-label={work.filterLabel}>
   {filters.map(f=><button key={f} className={filter===f?'chosen':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
  </div>
  <div className="project-grid">
   {visible.map(p=><ProjectCard key={p.id} project={p} onOpen={openCaseStudy}/>)}
  </div>
 </Section>;
}
