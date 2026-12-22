// Home page: composes the site from sections. To change content, edit app/content/*.
// To add a new section, create it in app/components/sections/ and add it below.
import {CaseStudyProvider} from './components/case-study/CaseStudyProvider';
import RevealObserver from './components/ui/RevealObserver';
import {SnowProvider} from './components/effects/SnowContext';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import Hero from './components/sections/Hero';
import CareerAtAGlance from './components/sections/CareerAtAGlance';
import CareerJourney from './components/sections/CareerJourney';
import Expertise from './components/sections/Expertise';
import TechnologyEcosystem from './components/sections/TechnologyEcosystem';
import SelectedWork from './components/sections/SelectedWork';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';
import PageViewTracker from './components/analytics/PageViewTracker';
import ViewsByLocation from './components/analytics/ViewsByLocation';

export default function Home(){
 return <CaseStudyProvider>
  <SnowProvider>
  <a className="skip" href="#main">Skip to content</a>
  <SiteHeader/>
  <main id="main">
   <Hero/>
   <div className="glance-row reveal">
    <CareerAtAGlance/>
    <TechnologyEcosystem/>
   </div>
   <SelectedWork/>
   <CareerJourney/>
   <Expertise/>
   <Education/>
   <Contact/>
   <ViewsByLocation/>
  </main>
  <SiteFooter/>
 <RevealObserver/>
 <PageViewTracker/>
 </SnowProvider>
 </CaseStudyProvider>;
}
