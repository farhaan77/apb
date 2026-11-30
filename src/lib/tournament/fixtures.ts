import {CATEGORIES,ensure,type DemoState,type Fixture,type Stage,type Group} from './types.ts';
import {allocateCourts,scheduleConflicts} from './courts.ts';

export function makeFixture(id:string,label:string,stage:Stage,homeId:string,awayId:string,group:Group|null=null,round=0):Fixture{
  return {id,label,stage,homeId,awayId,group,round,court:1,referee:'',startsAt:'',endsAt:'',status:'scheduled',games:CATEGORIES.map(category=>({category,score:[0,0],points:[],confirmed:false}))};
}
export function groupRounds(ids:string[]){
  const rotating=[...ids],rounds:[string,string][][]=[];
  for(let round=0;round<ids.length-1;round++){const pairs:[string,string][]=[];for(let i=0;i<ids.length/2;i++)pairs.push([rotating[i],rotating[ids.length-1-i]]);rounds.push(pairs);rotating.splice(1,0,rotating.pop()!);}
  return rounds;
}
export function lockGroups(state:DemoState){
  ensure(state.rostersLocked,'Lock the team rosters before the group draw.');
  for(const group of ['A','B'])ensure(state.teams.filter(t=>state.groups[t.id]===group).length===4,'Each group must contain exactly four franchises.');state.groupsLocked=true;
}
export function generateGroupFixtures(state:DemoState){
  ensure(state.groupsLocked,'Lock the balanced groups first.');ensure(!state.fixtures.length,'The fixture plan is already generated and locked.');
  const groups=(['A','B'] as const).map(group=>({group,rounds:groupRounds(state.teams.filter(t=>state.groups[t.id]===group).map(t=>t.id))}));
  const fixtures:Fixture[]=[];
  for(let round=0;round<3;round++)for(const {group,rounds} of groups)rounds[round].forEach(([a,b],i)=>fixtures.push(makeFixture(`group-${group}-${round+1}-${i+1}`,`Group ${group} · Round ${round+1}`,'group',a,b,group,round+1)));
  allocateCourts(state,fixtures);ensure(!scheduleConflicts(fixtures).length,'The fixture plan has a scheduling conflict.');state.fixtures=fixtures;
}
