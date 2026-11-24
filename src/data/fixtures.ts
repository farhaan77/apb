import { tournament } from './tournament';
export type Fixture = { number: number; home: string; away: string; date: string; status: 'Upcoming' | 'Result'; scores?: [number, number][]; venue: string };
export const fixtures: Fixture[] = [
  { number: 7, home: 'ss', away: 'ua', date: '2027-02-06T10:00:00+05:30', status: 'Upcoming', venue: tournament.venue },
  { number: 8, home: 'dt', away: 'bw', date: '2027-02-06T11:30:00+05:30', status: 'Upcoming', venue: tournament.venue },
  { number: 9, home: 'sp', away: 'gk', date: '2027-02-06T14:00:00+05:30', status: 'Upcoming', venue: tournament.venue },
  { number: 10, home: 'ff', away: 'ar', date: '2027-02-07T10:00:00+05:30', status: 'Upcoming', venue: tournament.venue },
  { number: 1, home: 'ss', away: 'gk', date: '2027-01-23T10:00:00+05:30', status: 'Result', scores: [[11,7],[8,11],[11,9]], venue: tournament.venue },
  { number: 2, home: 'dt', away: 'sp', date: '2027-01-23T11:30:00+05:30', status: 'Result', scores: [[11,8],[11,6]], venue: tournament.venue },
  { number: 3, home: 'ua', away: 'ff', date: '2027-01-23T14:00:00+05:30', status: 'Result', scores: [[9,11],[11,5],[11,8]], venue: tournament.venue },
  { number: 4, home: 'bw', away: 'ar', date: '2027-01-24T10:00:00+05:30', status: 'Result', scores: [[11,6],[11,9]], venue: tournament.venue },
  { number: 5, home: 'ss', away: 'dt', date: '2027-01-24T11:30:00+05:30', status: 'Result', scores: [[11,9],[7,11],[11,8]], venue: tournament.venue },
  { number: 6, home: 'ar', away: 'gk', date: '2027-01-24T14:00:00+05:30', status: 'Result', scores: [[11,4],[11,7]], venue: tournament.venue },
];
export function formatMatchDate(date: string) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(date));
}
export function formatMatchTime(date: string) {
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date(date)).toUpperCase();
}
export function seriesScore(match: Fixture) {
  if (!match.scores) return null;
  return [match.scores.filter(([a,b]) => a > b).length, match.scores.filter(([a,b]) => b > a).length];
}
