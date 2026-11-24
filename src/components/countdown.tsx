'use client';
import { useEffect, useState } from 'react';
import { tournament } from '@/data/tournament';
import { remainingTime } from '@/lib/countdown';
export function TournamentCountdown() {
  const [time, setTime] = useState<ReturnType<typeof remainingTime> | null>(null);
  useEffect(() => {
    const tick = () => setTime(remainingTime(Date.now(), Date.parse(tournament.openingDate)));
    const first = setTimeout(tick,0), interval=setInterval(tick,1000);
    return () => {clearTimeout(first);clearInterval(interval);};
  }, []);
  return <section className="countdown-strip"><div className="container countdown-layout"><div><p className="eyebrow">6 FEBRUARY 2027 / 09:00 AM IST</p><h2>{time?.expired ? 'THE SEASON HAS BEGUN.' : 'THE GAME IS ON.'}</h2></div><div className="countdown" role="timer" aria-label="Countdown to the sample opening day">{['Days','Hours','Minutes','Seconds'].map((label,index) => <div className="count-unit" key={label}><span>{time ? String(time.values[index]).padStart(2,'0') : '—'}</span><small>{label}</small></div>)}</div><a href="#fixtures" className="text-link">View tournament schedule</a></div></section>;
}
