import {capabilities} from '../../content/data';
import {expertise} from '../../content/site';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Tags from '../ui/Tags';

export default function Expertise(){
 return <Section id="expertise" variant="skills">
  <SectionHeading kicker={expertise.kicker} heading={expertise.heading}/>
  <div className="cap-grid">
   {capabilities.map((c,i)=><article key={c.title} className={'cap cap-'+i}>
    <div className="cap-symbol" aria-hidden="true">{c.symbol}</div>
    <h3>{c.title}</h3>
    <p>{c.description}</p>
    <Tags items={c.tools}/>
   </article>)}
  </div>
 </Section>;
}
