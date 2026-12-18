import {contact, social} from '../../content/site';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

export default function Contact(){
 const mailto='mailto:'+social.email;
 return <Section id="contact" variant="contact">
  <SectionHeading kicker={contact.kicker} heading={contact.heading}/>
  <p>{contact.text}</p>
  <div className="contact-actions">
   <a className="primary" href={mailto}>{contact.emailLabel}</a>
   <a className="secondary" href={social.linkedin} target="_blank" rel="noopener noreferrer">{contact.linkedinLabel}</a>
  </div>
  <a className="email-link" href={mailto}>{social.email}</a>
 </Section>;
}
