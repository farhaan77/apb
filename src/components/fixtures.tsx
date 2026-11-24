'use client';
import { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { fixtures, formatMatchDate, formatMatchTime, seriesScore, type Fixture } from '@/data/fixtures';
import { teamById } from '@/data/teams';
import { TeamCrest } from './brand';
const tabs = ['Upcoming','Results','All Matches'] as const;
export function FixtureCard({ match }: { match: Fixture }) {
  const home=teamById(match.home), away=teamById(match.away), score=seriesScore(match);
  return <article className="fixture-card"><div className="fixture-top"><span className="eyebrow">MATCH {String(match.number).padStart(2,'0')}</span><span className={`match-status ${score ? '' : 'upcoming'}`}>{score ? 'PRE-SEASON RESULT' : 'UPCOMING'}</span></div><p className="fixture-date"><time dateTime={match.date}>{formatMatchDate(match.date)} 2027</time><span>{formatMatchTime(match.date)} IST</span></p><div className="fixture-team"><span><TeamCrest team={home} size={47} /><b>{home.name}</b></span><strong>{score ? score[0] : ''}</strong></div><span className="versus">VS</span><div className="fixture-team"><span><TeamCrest team={away} size={47} /><b>{away.name}</b></span><strong>{score ? score[1] : ''}</strong></div>{match.scores && <p className="game-scores">Games: {match.scores.map(([a,b])=>`${a}–${b}`).join(' / ')}</p>}<p className="fixture-venue"><MapPin size={14} aria-hidden="true" />{match.venue}</p></article>;
}
export function FixturesSection() {
  const [tab,setTab]=useState<(typeof tabs)[number]>('Upcoming');
  const [all,setAll]=useState(false);
  const buttons=useRef<(HTMLButtonElement|null)[]>([]);
  const matches=fixtures.filter(match=>tab==='All Matches'||match.status===(tab==='Results'?'Result':'Upcoming'));
  const select=(index:number)=>{setTab(tabs[index]);setAll(false);buttons.current[index]?.focus();};
  return <section id="fixtures" className="section fixtures-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">FIXTURES & RESULTS</p><h2>THE ROAD TO GLORY</h2></div><span className="section-note">SEASON 01 / MUMBAI</span></div><div className="fixture-toolbar"><div role="tablist" aria-label="Filter matches" className="tabs">{tabs.map((label,index)=><button type="button" role="tab" aria-selected={tab===label} aria-controls="fixture-panel" id={`fixture-tab-${index}`} tabIndex={tab===label?0:-1} key={label} ref={el=>{buttons.current[index]=el;}} onClick={()=>select(index)} onKeyDown={event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%3;else if(event.key==='ArrowLeft')next=(index+2)%3;else if(event.key==='Home')next=0;else if(event.key==='End')next=2;else return;event.preventDefault();select(next);}}>{label}</button>)}</div><p>All times in IST (UTC +5:30)</p></div><div id="fixture-panel" role="tabpanel" aria-labelledby={`fixture-tab-${tabs.indexOf(tab)}`} tabIndex={0}><div className="fixture-grid">{(all?matches:matches.slice(0,3)).map(match=><FixtureCard match={match} key={match.number} />)}</div><p className="fineprint">Demonstration fixtures. January results are a fictional pre-season preview.</p></div><div className="section-bottom"><p aria-live="polite">Showing {all?matches.length:Math.min(3,matches.length)} of {matches.length} {tab.toLowerCase()}</p><button type="button" className="button outline" onClick={()=>{if(all){setAll(false);}else{setTab('All Matches');setAll(true);}}}>{all?'Show fewer fixtures':'View all fixtures'}</button></div></div></section>;
}
