import type {Visit} from './store';

export type LocationGroup = {
 key: string;
 label: string;
 count: number;
 latest: string;
 visits: Visit[];
};

// Groups visits by city, region and country. Input is newest first, so each group's visits stay newest first.
export function groupByLocation(visits: Visit[]): LocationGroup[] {
 const groups = new Map<string, LocationGroup>();
 for (const visit of visits) {
  const key = [visit.city, visit.region, visit.country].join('|');
  let group = groups.get(key);
  if (!group) {
   const label = [visit.city, visit.region, visit.country].filter(Boolean).join(', ') || 'Unknown location';
   group = {key, label, count: 0, latest: visit.at, visits: []};
   groups.set(key, group);
  }
  group.count += 1;
  group.visits.push(visit);
  if (visit.at > group.latest) group.latest = visit.at;
 }
 return [...groups.values()].sort((a, b) => b.count - a.count || (a.latest < b.latest ? 1 : -1));
}
