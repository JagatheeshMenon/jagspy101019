import {Fragment} from 'react';
import {hero, brand} from '../../content/site';

export default function Hero(){
 return <section className="hero" id="home">
  <div className="hero-watermark" aria-hidden="true">{brand.wordmark}</div>
  <div className="hero-glow" aria-hidden="true"/>
  <figure className="hero-portrait">
   <div className="hero-photo"><img src={hero.portrait.src} width={hero.portrait.width} height={hero.portrait.height} alt={hero.portrait.alt} fetchPriority="high"/></div>
   <figcaption>{hero.portrait.caption}</figcaption>
  </figure>
  <div className="hero-content">
   <p className="hero-greeting">{hero.greeting}</p>
   <div className="hero-name"><span className="name-line"/>{hero.name}</div>
   <h1>
    {hero.headline.lines.map(line=><Fragment key={line}>{line}<br/></Fragment>)}
    <em>{hero.headline.accent}</em>
   </h1>
   <p className="hero-subtitle">{hero.subtitle.map((item,i)=><Fragment key={item}>{i>0&&<> <span>·</span> </>}{item}</Fragment>)}</p>
   <p className="hero-desc">{hero.description}</p>
   <div className="hero-actions">{hero.actions.map(action=><a key={action.href} className={action.variant} href={action.href}>{action.label}</a>)}</div>
   <div className="location"><span/>{hero.location}</div>
  </div>
  <div className="hero-bottom">
   <span>{hero.tagline}</span>
   <a href="#work" className="scroll-link">{hero.scrollLabel} <span>↓</span></a>
  </div>
 </section>;
}
