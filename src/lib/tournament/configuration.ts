import {ensure,roster,spent,CATEGORY_QUOTA,ROSTER_SIZE,type DemoState,type Settings} from './types.ts';

export function configure(state:DemoState,settings:Settings){
  ensure(!state.rostersLocked,'Tournament settings are locked with the rosters. Reset the demo to change the format.');
  ensure(settings.name.trim().length>=3&&settings.name.trim().length<=80,'Use an event name between 3 and 80 characters.');
  ensure(settings.venue.trim().length>=3&&settings.venue.trim().length<=100,'Enter a venue between 3 and 100 characters.');
  ensure(Number.isFinite(Date.parse(settings.startsAt)),'Enter a valid tournament date and time.');
  ensure(Number.isInteger(settings.courtCount)&&settings.courtCount>=1&&settings.courtCount<=4,'Choose one to four courts.');
  ensure(Number.isInteger(settings.slotMinutes)&&settings.slotMinutes>=45&&settings.slotMinutes<=180,'Allow 45 to 180 minutes per team encounter.');
  ensure([11,15].includes(settings.target)&&settings.winBy===2,'Use the 11- or 15-point rally profile, win by two.');
  ensure(Number.isInteger(settings.winPoints)&&settings.winPoints>=1&&settings.winPoints<=5,'Win points must be between one and five.');
  ensure(Number.isInteger(settings.purse)&&settings.purse>=100000&&settings.purse<=2000000,'Choose a sample purse from 100,000 to 2,000,000.');
  ensure(settings.basePrice===10000&&settings.increment===5000,'This demo uses a 10,000 base price and 5,000 increments.');
  if(settings.auctionEnabled)for(const t of state.teams)ensure(settings.purse>=spent(state,t.id)+(ROSTER_SIZE-roster(state,t.id).length)*settings.basePrice,'The purse must cover allocations and the remaining minimum-price places.');
  if(!settings.auctionEnabled){state.allocations.forEach(a=>{a.amount=0;a.method='direct';});state.bid=null;}
  state.settings={...settings,name:settings.name.trim(),venue:settings.venue.trim(),configured:true};
}
export function validateRosters(state:DemoState){
  for(const t of state.teams){const members=roster(state,t.id);ensure(members.length===ROSTER_SIZE,`${t.name} needs six players before locking.`);for(const category of ['Men','Women'])ensure(members.filter(p=>p.category===category).length===CATEGORY_QUOTA,`${t.name} needs three Men and three Women category players.`);ensure(spent(state,t.id)<=state.settings.purse,'A team is over its sample budget.');}
  ensure(new Set(state.allocations.map(a=>a.playerId)).size===state.allocations.length,'A player cannot be allocated twice.');
}
