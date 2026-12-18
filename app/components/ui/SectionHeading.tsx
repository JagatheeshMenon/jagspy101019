import type {Heading} from '../../content/site';

// Small gold kicker above a section title; the accent part of the title is italic.
export default function SectionHeading({kicker, heading}:{kicker:string; heading:Heading}){
 return <>
  <div className="section-kicker">{kicker}</div>
  <h2>{heading.lead}{heading.lineBreak?<br/>:' '}<em>{heading.accent}</em></h2>
 </>;
}
