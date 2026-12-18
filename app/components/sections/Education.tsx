import {credentials} from '../../content/data';
import {education, social} from '../../content/site';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

export default function Education(){
 const {feature}=education;
 return <Section id="education" variant="education">
  <SectionHeading kicker={education.kicker} heading={education.heading}/>
  <div className="education-feature">
   <span className="edu-label">{feature.label}</span>
   <h3>{feature.title}</h3>
   <img className="edu-logo" src={feature.logo} alt={feature.institution+' logo'} width="324" height="88"/>
   <p>{feature.text}</p>
  </div>
  <h3 className="credential-heading">{education.credentialsHeading}</h3>
  <div className="credential-grid">
   {credentials.map(c=><article key={c.name} className="credential">
    <div className="credential-meta"><span>{c.issuer}</span>{c.date&&<time>{c.date}</time>}</div>
    <h4>{c.name}</h4>
   </article>)}
  </div>
  <a className="credential-profile" href={social.linkedin} target="_blank" rel="noopener noreferrer">{education.profileLink}</a>
 </Section>;
}
