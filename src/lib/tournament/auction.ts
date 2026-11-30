import {ensure,team,player,roster,spent,currentLot,ROSTER_SIZE,CATEGORY_QUOTA,type DemoState,type Bid} from './types.ts';
import {validateRosters} from './configuration.ts';

export function allocationProblem(state:DemoState,playerId:string,teamId:string,amount:number){
  const p=player(state,playerId),t=team(state,teamId),members=roster(state,t.id);
  if(state.rostersLocked)return 'The team rosters are locked.';
  if(p.status==='sold'||state.allocations.some(a=>a.playerId===p.id))return 'This player already belongs to a team.';
  if(members.length>=ROSTER_SIZE)return 'This squad already has six players.';
  if(members.filter(m=>m.category===p.category).length>=CATEGORY_QUOTA)return `This squad already has three ${p.category} category players.`;
  if(!Number.isInteger(amount)||amount<0)return 'Use a valid whole-number sample price.';
  if(state.settings.auctionEnabled&&state.settings.purse-spent(state,t.id)-amount<(ROSTER_SIZE-members.length-1)*state.settings.basePrice)return 'Keep enough purse for every remaining place at the base price.';
  return '';
}
export function recordBid(state:DemoState,bid:Bid){
  ensure(state.settings.configured,'Save the event settings before recording bids.');
  ensure(state.settings.auctionEnabled,'This event uses direct allocation.');
  ensure(currentLot(state)?.id===bid.playerId,'Choose the current auction lot.');
  const minimum=state.bid?state.bid.amount+state.settings.increment:state.settings.basePrice;
  ensure(bid.amount>=minimum&&(bid.amount-state.settings.basePrice)%state.settings.increment===0,`Bid at least ${minimum.toLocaleString('en-IN')} in 5,000 increments.`);
  ensure(!allocationProblem(state,bid.playerId,bid.teamId,bid.amount),allocationProblem(state,bid.playerId,bid.teamId,bid.amount));
  state.bid={...bid};state.bidHistory.push({...bid});
}
export function allocate(state:DemoState,playerId:string,teamId:string,amount:number,method:'auction'|'direct'){
  ensure(state.settings.configured,'Save the event settings first.');
  ensure(!allocationProblem(state,playerId,teamId,amount),allocationProblem(state,playerId,teamId,amount));
  state.allocations.push({playerId,teamId,amount,method});player(state,playerId).status='sold';state.bid=null;state.lotId=null;
}
export function confirmSale(state:DemoState){ensure(state.bid,'Record a sample winning bid first.');const bid={...state.bid};allocate(state,bid.playerId,bid.teamId,bid.amount,'auction');}
export function fillSquads(state:DemoState){
  ensure(state.settings.configured,'Save the event settings first.');ensure(!state.rostersLocked,'The rosters are already locked.');
  state.bid=null;
  for(const t of state.teams)for(const category of ['Men','Women'] as const){
    while(roster(state,t.id).filter(p=>p.category===category).length<CATEGORY_QUOTA){
      const p=state.players.find(p=>p.category===category&&!state.allocations.some(a=>a.playerId===p.id));
      ensure(p,`Register another ${category} category player to complete the squads.`);
      allocate(state,p.id,t.id,state.settings.auctionEnabled?state.settings.basePrice:0,state.settings.auctionEnabled?'auction':'direct');
    }
  }
}
export function lockRosters(state:DemoState){ensure(state.settings.configured,'Save the event settings first.');ensure(!state.bid,'Confirm or clear the current bid before locking.');validateRosters(state);state.rostersLocked=true;state.lotId=null;}
