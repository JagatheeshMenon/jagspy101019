import {cookies} from 'next/headers';
import {ADMIN_COOKIE, isAdminCookie} from '../../lib/analytics/admin';
import {groupByLocation} from '../../lib/analytics/group';
import {readVisits} from '../../lib/analytics/store';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

const formatter = new Intl.DateTimeFormat('en-GB', {dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC'});
const formatTime = (iso: string) => formatter.format(new Date(iso));
const MAX_TIMESTAMPS = 100;

// Admin-only card at the bottom of the home page. Renders nothing for anyone else.
export default async function ViewsByLocation(){
 const store = await cookies();
 if (!isAdminCookie(store.get(ADMIN_COOKIE)?.value)) return null;

 const visits = await readVisits();
 const groups = visits ? groupByLocation(visits) : [];

 return <Section id="page-views" variant="page-views">
  <SectionHeading kicker="Admin" heading={{lead: 'Page views', accent: 'by location', lineBreak: false}}/>
  {visits === null ? (
   <p className="pv-note">Analytics store is not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.</p>
  ) : (
   <>
    <p className="pv-summary">
     <strong>{visits.length}</strong> total views from <strong>{groups.length}</strong> {groups.length === 1 ? 'location' : 'locations'}. Times are UTC.
    </p>
    {groups.length === 0 && <p className="pv-note">No views recorded yet.</p>}
    <ul className="pv-groups">
     {groups.map(group => <li key={group.key} className="pv-group">
      <details>
       <summary>
        <span className="pv-label">{group.label}</span>
        <span className="pv-count">{group.count} {group.count === 1 ? 'view' : 'views'}</span>
        <time dateTime={group.latest}>Last: {formatTime(group.latest)}</time>
       </summary>
       <ul className="pv-times">
        {group.visits.slice(0, MAX_TIMESTAMPS).map((visit, index) => <li key={visit.at + index}>
         <time dateTime={visit.at}>{formatTime(visit.at)}</time>
        </li>)}
       </ul>
       {group.visits.length > MAX_TIMESTAMPS && <p className="pv-note">Showing the latest {MAX_TIMESTAMPS} of {group.visits.length} views.</p>}
      </details>
     </li>)}
    </ul>
   </>
  )}
  <form method="post" action="/api/admin/logout" className="pv-signout">
   <button type="submit">Sign out of admin</button>
  </form>
 </Section>;
}
