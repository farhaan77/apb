import {ensure,player,team,fixture,currentLot,type DemoState,type Settings,type Player,type Group,type Side} from './types.ts';
import {configure} from './configuration.ts';
import {recordBid,confirmSale,allocate,fillSquads,lockRosters} from './auction.ts';
import {lockGroups,generateGroupFixtures} from './fixtures.ts';
import {startFixture,addPoint,undoPoint,confirmGame,confirmFixture,fillGames} from './scoring.ts';
import {generateSemifinals,advanceFinal} from './progression.ts';

export type Action=
  |{type:'configure';settings:Settings}|{type:'register';name:string;company:string;category:Player['category']}
  |{type:'edit-team';id:string;name:string;company:string}|{type:'select-lot';id:string}
  |{type:'bid';teamId:string;amount:number}|{type:'clear-bid'}|{type:'confirm-sale'}
  |{type:'lot-status';status:'unsold'|'skipped'}|{type:'reoffer'}|{type:'allocate';playerId:string;teamId:string}
  |{type:'fill-squads'}|{type:'lock-rosters'}|{type:'assign-group';teamId:string;group:Group}|{type:'assign-groups';groups:Record<string,Group>}|{type:'balance-groups'}|{type:'lock-groups'}|{type:'generate-fixtures'}
  |{type:'start'|'undo'|'confirm-game'|'confirm-result'|'fill-games'|'simulate-fixture';id:string}
  |{type:'point';id:string;side:Side}|{type:'simulate-groups'}|{type:'generate-semifinals'};

export function transition(state:DemoState,action:Action):DemoState{
  if(action.type==='confirm-result'&&fixture(state,action.id).status==='final')return state;
  const next=structuredClone(state);
  switch(action.type){
    case 'configure':configure(next,action.settings);break;
    case 'register':{
      ensure(!next.rostersLocked,'Player registration is closed after the roster lock.');const name=action.name.trim(),company=action.company.trim();
      ensure(name.length>=3&&name.length<=70,'Enter a fictional player name between 3 and 70 characters.');ensure(company.length>=2&&company.length<=100,'Enter a company between 2 and 100 characters.');ensure(['Men','Women'].includes(action.category),'Choose a player category.');ensure(!next.players.some(p=>p.name.toLocaleLowerCase()===name.toLocaleLowerCase()),'A player with this name is already registered.');ensure(next.players.length<200,'This demo supports up to 200 registered players.');
      const id=`p-${String(Math.max(...next.players.map(p=>Number(p.id.slice(2))))+1).padStart(3,'0')}`;next.players.push({id,name,company,category:action.category,status:'available'});break;
    }
    case 'edit-team':{ensure(!next.rostersLocked,'Franchise details are locked with the rosters.');const t=team(next,action.id);ensure(action.name.trim().length>=3&&action.name.trim().length<=45,'Use a franchise name between 3 and 45 characters.');ensure(action.company.trim().length>=2&&action.company.trim().length<=100,'Enter a valid representing company.');ensure(!next.teams.some(t=>t.id!==action.id&&t.name.toLowerCase()===action.name.trim().toLowerCase()),'Franchise names must be unique.');t.name=action.name.trim();t.company=action.company.trim();break;}
    case 'select-lot':ensure(!next.rostersLocked,'The rosters are locked.');ensure(!next.bid,'Confirm or clear the current bid before switching lots.');ensure(player(next,action.id).status==='available','This player is not an available lot.');next.lotId=action.id;break;
    case 'bid':{const lot=currentLot(next);ensure(lot,'No available player lots remain.');recordBid(next,{playerId:lot.id,teamId:action.teamId,amount:action.amount});break;}
    case 'clear-bid':next.bid=null;break;
    case 'confirm-sale':confirmSale(next);break;
    case 'lot-status':{ensure(!next.rostersLocked,'The rosters are locked.');const lot=currentLot(next);ensure(lot,'No available lots remain.');lot.status=action.status;next.bid=null;next.lotId=null;break;}
    case 'reoffer':ensure(!next.rostersLocked,'The rosters are locked.');next.players.filter(p=>p.status==='unsold'||p.status==='skipped').forEach(p=>{p.status='available';});break;
    case 'allocate':ensure(!next.settings.auctionEnabled,'Use the auction console to confirm a sale.');allocate(next,action.playerId,action.teamId,0,'direct');break;
    case 'fill-squads':fillSquads(next);break;
    case 'lock-rosters':lockRosters(next);break;
    case 'assign-group':ensure(next.rostersLocked&&!next.groupsLocked,'Group changes require locked rosters and an unlocked draw.');team(next,action.teamId);ensure(['A','B'].includes(action.group),'Choose group A or B.');next.groups[action.teamId]=action.group;break;
    case 'assign-groups':ensure(next.rostersLocked&&!next.groupsLocked,'The group draw is not editable.');ensure(Object.keys(action.groups).length===8&&next.teams.every(t=>['A','B'].includes(action.groups[t.id])),'Assign all eight teams to group A or B.');next.groups={...action.groups};break;
    case 'balance-groups':ensure(next.rostersLocked&&!next.groupsLocked,'The group draw is not editable.');next.groups=Object.fromEntries(next.teams.map((t,i)=>[t.id,i<4?'A':'B']));break;
    case 'lock-groups':lockGroups(next);break;
    case 'generate-fixtures':generateGroupFixtures(next);break;
    case 'start':startFixture(next,action.id);break;
    case 'point':addPoint(next,action.id,action.side);break;
    case 'undo':undoPoint(next,action.id);break;
    case 'confirm-game':confirmGame(next,action.id);break;
    case 'fill-games':fillGames(next,action.id);break;
    case 'confirm-result':confirmFixture(next,action.id);advanceFinal(next);break;
    case 'simulate-fixture':{if(fixture(next,action.id).status==='final')return state;fillGames(next,action.id);confirmFixture(next,action.id);advanceFinal(next);break;}
    case 'simulate-groups':{const groups=next.fixtures.filter(f=>f.stage==='group'&&f.status!=='final').sort((a,b)=>Number(b.status==='live'||b.status==='review')-Number(a.status==='live'||a.status==='review'));ensure(groups.length,'There are no unfinished group encounters.');for(const f of groups){fillGames(next,f.id);confirmFixture(next,f.id);}break;}
    case 'generate-semifinals':generateSemifinals(next);break;
  }
  next.revision++;
  if(action.type!=='point'&&action.type!=='undo')next.activity=[`${action.type.replaceAll('-',' ')} · update ${next.revision}`,...next.activity].slice(0,30);
  return next;
}
