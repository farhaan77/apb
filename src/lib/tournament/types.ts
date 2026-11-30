export type Category='Men'|'Women';
export type Group='A'|'B';
export type Stage='group'|'semifinal'|'final';
export type Side=0|1;
export type Team={id:string;name:string;short:string;company:string;color:string;shape:number;seed:number};
export type Player={id:string;name:string;company:string;category:Category;status:'available'|'sold'|'unsold'|'skipped'};
export type Allocation={playerId:string;teamId:string;amount:number;method:'auction'|'direct'|'seed'};
export type Settings={name:string;venue:string;startsAt:string;courtCount:number;slotMinutes:number;target:number;winBy:number;winPoints:number;purse:number;basePrice:number;increment:number;auctionEnabled:boolean;configured:boolean};
export type Game={category:string;score:[number,number];points:Side[];confirmed:boolean};
export type Fixture={id:string;label:string;stage:Stage;group:Group|null;round:number;homeId:string;awayId:string;court:number;referee:string;startsAt:string;endsAt:string;status:'scheduled'|'live'|'review'|'final';games:Game[]};
export type Bid={playerId:string;teamId:string;amount:number};
export type DemoState={version:1;revision:number;settings:Settings;teams:Team[];players:Player[];allocations:Allocation[];bid:Bid|null;bidHistory:Bid[];lotId:string|null;rostersLocked:boolean;groupsLocked:boolean;groups:Record<string,Group>;fixtures:Fixture[];activity:string[]};
export const CATEGORIES=["Men’s singles","Women’s singles","Men’s doubles","Women’s doubles","Mixed doubles"];
export const ROSTER_SIZE=6;
export const CATEGORY_QUOTA=3;
export class TournamentError extends Error {constructor(message:string){super(message);this.name='TournamentError';}}
export function ensure(condition:unknown,message:string):asserts condition {if(!condition)throw new TournamentError(message);}
export function team(state:DemoState,id:string){const item=state.teams.find(t=>t.id===id);ensure(item,'Franchise not found.');return item;}
export function player(state:DemoState,id:string){const item=state.players.find(p=>p.id===id);ensure(item,'Player not found.');return item;}
export function fixture(state:DemoState,id:string){const item=state.fixtures.find(f=>f.id===id);ensure(item,'Match not found.');return item;}
export function roster(state:DemoState,id:string){return state.allocations.filter(a=>a.teamId===id).map(a=>player(state,a.playerId));}
export function spent(state:DemoState,id:string){return state.allocations.filter(a=>a.teamId===id).reduce((n,a)=>n+a.amount,0);}
export function currentLot(state:DemoState){return state.players.find(p=>p.id===state.lotId&&p.status==='available')||state.players.find(p=>p.status==='available');}
export function gamesWon(f:Fixture):[number,number]{return f.games.reduce<[number,number]>((wins,g)=>{if(g.confirmed)wins[g.score[0]>g.score[1]?0:1]++;return wins;},[0,0]);}
export function winner(f:Fixture){ensure(f.status==='final','Confirm the full result first.');const score=gamesWon(f);return score[0]>score[1]?f.homeId:f.awayId;}
