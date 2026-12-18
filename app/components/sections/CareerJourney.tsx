'use client';

import {useState} from 'react';
import {experience} from '../../content/data';
import {journey} from '../../content/site';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

// Accordion of career chapters. The most recent chapter is open at first.
export default function CareerJourney(){
 const [open,setOpen]=useState(experience.length-1);
 return <Section id="journey" variant="journey">
  <SectionHeading kicker={journey.kicker} heading={journey.heading}/>
  <div className="timeline">
   {experience.map((item,i)=><div className={'timeline-item '+(open===i?'active':'')} key={item.company}>
    <button aria-expanded={open===i} aria-controls={'career-'+i} onClick={()=>setOpen(open===i?-1:i)}>
     <span className="period">{item.period}</span>
     <span className="company">{item.company}<small>{item.role}</small></span>
     <span className="expand">{open===i?'−':'+'}</span>
    </button>
    <div className="timeline-detail" id={'career-'+i} hidden={open!==i}>{item.detail}</div>
   </div>)}
  </div>
 </Section>;
}
