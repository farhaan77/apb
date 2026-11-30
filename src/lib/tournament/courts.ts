import type {DemoState,Fixture} from './types.ts';

export function allocateCourts(state:DemoState,fixtures:Fixture[]){
  const floor=Date.parse(state.settings.startsAt),duration=state.settings.slotMinutes*60000;
  const courtEnds=Array(state.settings.courtCount).fill(floor) as number[];
  const teamEnds:Record<string,number>={};
  for(const f of state.fixtures){const end=Date.parse(f.endsAt);courtEnds[f.court-1]=Math.max(courtEnds[f.court-1]||floor,end);teamEnds[f.homeId]=Math.max(teamEnds[f.homeId]||floor,end);teamEnds[f.awayId]=Math.max(teamEnds[f.awayId]||floor,end);}
  for(const f of fixtures){
    const candidates=courtEnds.map((end,index)=>({court:index+1,start:Math.max(end,teamEnds[f.homeId]||floor,teamEnds[f.awayId]||floor)})).sort((a,b)=>a.start-b.start||a.court-b.court);
    const choice=candidates[0];f.court=choice.court;f.referee=`Referee ${String(choice.court).padStart(2,'0')}`;f.startsAt=new Date(choice.start).toISOString();f.endsAt=new Date(choice.start+duration).toISOString();courtEnds[choice.court-1]=choice.start+duration;teamEnds[f.homeId]=teamEnds[f.awayId]=choice.start+duration;
  }
  return fixtures;
}
export function scheduleConflicts(fixtures:Fixture[]){
  const conflicts:string[]=[];
  fixtures.forEach((a,i)=>fixtures.slice(i+1).forEach(b=>{const overlap=Date.parse(a.startsAt)<Date.parse(b.endsAt)&&Date.parse(b.startsAt)<Date.parse(a.endsAt);if(overlap&&(a.court===b.court||a.referee===b.referee||[a.homeId,a.awayId].some(id=>id===b.homeId||id===b.awayId)))conflicts.push(`${a.id} / ${b.id}`);}));
  return conflicts;
}
