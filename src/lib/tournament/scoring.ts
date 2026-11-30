import {ensure,fixture,type DemoState,type Game,type Side} from './types.ts';

export function completeGame(game:Game,target:number,winBy:number){return Math.max(...game.score)>=target&&Math.abs(game.score[0]-game.score[1])>=winBy;}
export function activeGame(state:DemoState,id:string){return fixture(state,id).games.find(g=>!g.confirmed);}
export function startFixture(state:DemoState,id:string){
  const f=fixture(state,id);ensure(f.status==='scheduled','Only a scheduled encounter can be started.');
  ensure(!state.fixtures.some(other=>other.id!==id&&['live','review'].includes(other.status)&&(other.court===f.court||[other.homeId,other.awayId].some(t=>t===f.homeId||t===f.awayId))),'Finish the active encounter on this court or for these teams first.');f.status='live';
}
export function addPoint(state:DemoState,id:string,side:Side){
  ensure(side===0||side===1,'Choose a valid scoring side.');const f=fixture(state,id),g=activeGame(state,id);
  ensure(f.status==='live'&&g,'Start the encounter before scoring.');ensure(!completeGame(g,state.settings.target,state.settings.winBy),'The game is complete. Confirm it or undo the last point.');g.score[side]++;g.points.push(side);
}
export function undoPoint(state:DemoState,id:string){const f=fixture(state,id),g=activeGame(state,id);ensure(f.status==='live'&&g&&g.points.length,'There is no unconfirmed point to undo.');const side=g.points.pop()!;g.score[side]--;}
export function confirmGame(state:DemoState,id:string){const f=fixture(state,id),g=activeGame(state,id);ensure(f.status==='live'&&g&&completeGame(g,state.settings.target,state.settings.winBy),'Reach the target and win-by-two margin before confirming this game.');g.confirmed=true;if(f.games.every(g=>g.confirmed))f.status='review';}
export function confirmFixture(state:DemoState,id:string){const f=fixture(state,id);ensure(f.status==='review'&&f.games.length===5&&f.games.every(g=>g.confirmed&&completeGame(g,state.settings.target,state.settings.winBy)),'Confirm all five category games before the final result.');f.status='final';}
export function fillGames(state:DemoState,id:string){
  const f=fixture(state,id);if(f.status==='final'||f.status==='review')return;
  if(f.status==='scheduled')startFixture(state,id);
  for(let i=0;i<f.games.length;i++){
    const g=f.games[i];if(g.confirmed)continue;
    const win:Side=i%2===0?0:1,lose:Side=win===0?1:0;
    while(!completeGame(g,state.settings.target,state.settings.winBy)&&g.score[lose]<state.settings.target-4)addPoint(state,id,lose);
    while(!completeGame(g,state.settings.target,state.settings.winBy))addPoint(state,id,win);
    confirmGame(state,id);
  }
}
