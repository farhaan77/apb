import {ensure,winner,type DemoState} from './types.ts';
import {standings} from './standings.ts';
import {makeFixture} from './fixtures.ts';
import {allocateCourts} from './courts.ts';

export function generateSemifinals(state:DemoState){
  const groups=state.fixtures.filter(f=>f.stage==='group');ensure(groups.length===12&&groups.every(f=>f.status==='final'),'Confirm all 12 group encounters before qualifying teams.');ensure(!state.fixtures.some(f=>f.stage!=='group'),'The knockout bracket is already generated.');
  const a=standings(state,'A'),b=standings(state,'B');state.fixtures.push(...allocateCourts(state,[makeFixture('semi-1','Semifinal 1','semifinal',a[0].teamId,b[1].teamId),makeFixture('semi-2','Semifinal 2','semifinal',b[0].teamId,a[1].teamId)]));
}
export function advanceFinal(state:DemoState){
  const semis=state.fixtures.filter(f=>f.stage==='semifinal');if(semis.length===2&&semis.every(f=>f.status==='final')&&!state.fixtures.some(f=>f.stage==='final'))state.fixtures.push(...allocateCourts(state,[makeFixture('grand-final','Grand final','final',winner(semis[0]),winner(semis[1]))]));
}
export function champion(state:DemoState){const final=state.fixtures.find(f=>f.stage==='final'&&f.status==='final');return final?state.teams.find(t=>t.id===winner(final)):undefined;}
export function phase(state:DemoState){if(champion(state))return 'Completed';if(state.fixtures.some(f=>f.stage!=='group'))return 'Knockouts';if(state.fixtures.length)return 'Group stage';if(state.groupsLocked)return 'Ready to schedule';if(state.rostersLocked)return 'Group draw';if(state.settings.configured)return state.settings.auctionEnabled?'Auction open':'Team allocation';return 'Event setup';}
