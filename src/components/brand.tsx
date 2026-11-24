import type { CSSProperties } from 'react';
import type { Team } from '@/data/teams';
export const teamStyle = (team: Team) => ({ '--team-color': team.color }) as CSSProperties;
export function Wordmark({ small = false }: { small?: boolean }) {
  return <span className={`wordmark ${small ? 'small' : ''}`}>APB<span className="brand-ball" aria-hidden="true"><i /><i /><i /></span></span>;
}
export function SocialMark({ name }: { name: string }) {
  const paths: Record<string,string> = {
    Instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6-2h.01',
    Facebook: 'M15 22v-9h3l.5-4H15V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H8v4h3v9',
    LinkedIn: 'M4 9v13M4 3v.01M10 22V9h4v2c2-4 8-3 8 2v9M14 22v-8',
    YouTube: 'M22 8c0-2-1-3-3-3H5C3 5 2 6 2 8v8c0 2 1 3 3 3h14c2 0 3-1 3-3ZM10 9l6 3-6 3Z',
  };
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
export function TeamCrest({ team, size = 64 }: { team: Team; size?: number }) {
  const outlines = [
    'M50 5 89 22 84 68 50 94 16 68 11 22Z',
    'M50 5 94 83H6Z',
    'M25 8H75L94 50 75 92H25L6 50Z',
    'M15 12H85V65L50 94 15 65Z',
    'M50 4 92 36 78 85H22L8 36Z',
    'M8 22 50 6 92 22 82 79 50 94 18 79Z',
    'M12 92V48C12 0 88 0 88 48V92Z',
    'M12 12H88V88H12Z',
  ];
  return <svg width={size} height={size} viewBox="0 0 100 100" className={`team-crest crest-${team.id}`} aria-hidden="true" style={teamStyle(team)}>
    <path d={outlines[team.shape]} fill="var(--team-color)" fillOpacity=".12" stroke="var(--team-color)" strokeWidth="3" />
    {team.shape % 2 === 0 ? <path d="M23 69 76 21M29 81 82 33" stroke="var(--team-color)" opacity=".25" strokeWidth="6" /> : <path d="M29 72V37H70V72M39 72V27H60V72" stroke="var(--team-color)" fill="none" opacity=".3" strokeWidth="3" />}
    <text x="50" y={team.shape === 1 ? 69 : 64} textAnchor="middle" fill="var(--team-color)" fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize={team.short.length > 1 ? 40 : 44} fontStyle="italic">{team.short}</text>
    {team.shape !== 1 && <path d="M38 78H62" stroke="var(--team-color)" strokeWidth="3" />}
  </svg>;
}
