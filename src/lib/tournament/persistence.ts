import {createDemo} from '../../data/demo-event.ts';
import {validateRosters} from './configuration.ts';
import {completeGame} from './scoring.ts';
import {scheduleConflicts} from './courts.ts';
import type {DemoState} from './types.ts';

export const STORAGE_KEY='apb-phase1-demo:v1';
export function isDemoState(value:unknown):value is DemoState{
  try{
    const s=value as DemoState;
    if(!s||s.version!==1||!Number.isSafeInteger(s.revision)||s.revision<0||!s.settings||!Array.isArray(s.teams)||s.teams.length!==8||!Array.isArray(s.players)||s.players.length<48||s.players.length>200||!Array.isArray(s.allocations)||!Array.isArray(s.fixtures)||s.fixtures.length>15||!Array.isArray(s.bidHistory)||!Array.isArray(s.activity))return false;
    const c=s.settings;
    if(typeof c.name!=='string'||typeof c.venue!=='string'||!Number.isFinite(Date.parse(c.startsAt))||![11,15].includes(c.target)||c.winBy!==2||!Number.isInteger(c.courtCount)||c.courtCount<1||c.courtCount>4||!Number.isInteger(c.slotMinutes)||c.slotMinutes<45||c.slotMinutes>180||!Number.isInteger(c.purse)||c.purse<100000||c.purse>2000000||c.basePrice!==10000||c.increment!==5000||!Number.isInteger(c.winPoints)||c.winPoints<1||c.winPoints>5||typeof c.auctionEnabled!=='boolean'||typeof c.configured!=='boolean')return false;
    if(typeof s.rostersLocked!=='boolean'||typeof s.groupsLocked!=='boolean'||!s.groups)return false;
    const teamIds=new Set(s.teams.map(t=>t.id)),playerIds=new Set(s.players.map(p=>p.id));
    if(teamIds.size!==8||playerIds.size!==s.players.length||new Set(s.allocations.map(a=>a.playerId)).size!==s.allocations.length)return false;
    if(s.teams.some(t=>typeof t.id!=='string'||typeof t.name!=='string'||typeof t.company!=='string'||typeof t.short!=='string'||!/^#[0-9a-fA-F]{6}$/.test(t.color)||!Number.isInteger(t.seed)||!Number.isInteger(t.shape)||t.shape<0||t.shape>7||!['A','B'].includes(s.groups[t.id])))return false;
    if(s.players.some(p=>typeof p.id!=='string'||typeof p.name!=='string'||typeof p.company!=='string'||!['Men','Women'].includes(p.category)||!['available','sold','unsold','skipped'].includes(p.status)))return false;
    if(s.allocations.some(a=>!teamIds.has(a.teamId)||!playerIds.has(a.playerId)||!Number.isInteger(a.amount)||a.amount<0||!['auction','seed','direct'].includes(a.method)))return false;
    if(s.players.some(p=>(p.status==='sold')!==s.allocations.some(a=>a.playerId===p.id)))return false;
    if(s.bid&&(!teamIds.has(s.bid.teamId)||!playerIds.has(s.bid.playerId)||!Number.isInteger(s.bid.amount)||s.bid.amount<10000))return false;
    if(s.rostersLocked)validateRosters(s);
    if(s.groupsLocked&&(!s.rostersLocked||['A','B'].some(g=>s.teams.filter(t=>s.groups[t.id]===g).length!==4)))return false;
    if(s.fixtures.length&&!s.groupsLocked)return false;
    if(new Set(s.fixtures.map(f=>f.id)).size!==s.fixtures.length)return false;
    for(const f of s.fixtures){
      if(!teamIds.has(f.homeId)||!teamIds.has(f.awayId)||f.homeId===f.awayId||!['group','semifinal','final'].includes(f.stage)||!['scheduled','live','review','final'].includes(f.status)||!Number.isInteger(f.court)||f.court<1||f.court>c.courtCount||!Number.isFinite(Date.parse(f.startsAt))||!Number.isFinite(Date.parse(f.endsAt))||Date.parse(f.endsAt)<=Date.parse(f.startsAt)||!Array.isArray(f.games)||f.games.length!==5)return false;
      for(const g of f.games){
        if(!Array.isArray(g.score)||g.score.length!==2||g.score.some(n=>!Number.isSafeInteger(n)||n<0)||!Array.isArray(g.points)||g.points.length>20000||g.points.some(n=>n!==0&&n!==1)||g.points.filter(n=>n===0).length!==g.score[0]||g.points.filter(n=>n===1).length!==g.score[1]||typeof g.confirmed!=='boolean'||typeof g.category!=='string')return false;
        if(g.confirmed&&!completeGame(g,c.target,c.winBy))return false;
      }
      if(['review','final'].includes(f.status)&&!f.games.every(g=>g.confirmed))return false;
    }
    if(scheduleConflicts(s.fixtures).length)return false;
    return true;
  }catch{return false;}
}
export function restoreDemo(raw:string|null){if(!raw)return {state:createDemo(),notice:''};try{const parsed=JSON.parse(raw);if(isDemoState(parsed))return {state:parsed,notice:''};}catch{}return {state:createDemo(),notice:'The saved demo could not be read. Starter data has been restored.'};}
