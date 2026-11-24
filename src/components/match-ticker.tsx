'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fixtures, formatMatchDate, formatMatchTime, seriesScore } from '@/data/fixtures';
import { teamById } from '@/data/teams';
import { TeamCrest } from './brand';
export function MatchTicker() {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ first: true, last: false });
  useEffect(() => {
    const el = rail.current!;
    const update = () => setEdges({ first: el.scrollLeft < 2, last: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    el.addEventListener('scroll', update, {passive:true});
    const resize = new ResizeObserver(update); resize.observe(el); update();
    return () => {el.removeEventListener('scroll', update);resize.disconnect();};
  }, []);
  const scroll = (direction: number) => rail.current?.scrollBy({ left: direction * 300, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <section className="match-centre" aria-label="Match centre"><div className="container ticker-layout"><div className="ticker-heading"><span className="eyebrow">SEASON 01</span><h2>MATCH<br />CENTRE</h2><div className="ticker-controls"><button className="icon-button" type="button" aria-label="Previous matches" onClick={() => scroll(-1)} disabled={edges.first}><ChevronLeft aria-hidden="true" /></button><button className="icon-button" type="button" aria-label="Next matches" onClick={() => scroll(1)} disabled={edges.last}><ChevronRight aria-hidden="true" /></button></div></div><div className="match-rail" ref={rail} tabIndex={0} aria-label="Scroll demonstration matches">{[fixtures[0],fixtures[1],fixtures[4],fixtures[2],fixtures[5],fixtures[3]].map(match => {
    const home=teamById(match.home), away=teamById(match.away), score=seriesScore(match);
    return <a href="#fixtures" className="ticker-card" key={match.number}><div className="ticker-meta"><span>MATCH {String(match.number).padStart(2,'0')}</span><span className={match.status === 'Upcoming' ? 'match-status upcoming' : 'match-status'}>{match.status === 'Upcoming' ? 'UPCOMING' : 'PRE-SEASON RESULT'}</span></div><div className="ticker-match"><span><TeamCrest team={home} size={32} /><b>{home.short}</b></span><strong>{score ? `${score[0]} – ${score[1]}` : 'VS'}</strong><span><b>{away.short}</b><TeamCrest team={away} size={32} /></span></div><div className="ticker-bottom"><span>{formatMatchDate(match.date)} {score ? '2027' : `· ${formatMatchTime(match.date)} IST`}</span><span>Mumbai · Demo venue</span></div></a>;
  })}</div><a className="ticker-all" href="#fixtures">ALL<br />MATCHES</a></div></section>;
}
