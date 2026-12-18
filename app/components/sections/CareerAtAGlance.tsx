import {glance} from '../../content/site';
import CountUp from '../ui/CountUp';

// Single card of headline career numbers, shown beside the ecosystem video under the hero.
export default function CareerAtAGlance(){
 return <section className="glance-card" aria-label={glance.title}>
  <div className="glance-label">{glance.title}</div>
  <div className="glance-grid">
   {glance.stats.map(stat=><div key={stat.label} className="glance-stat">
    <strong><CountUp to={stat.value} suffix={stat.suffix}/></strong>
    <span className="glance-stat-label">{stat.label}</span>
   </div>)}
  </div>
  <div className="glance-employers">
   {glance.employers.map(employer=><span key={employer}>{employer}</span>)}
  </div>
 </section>;
}
