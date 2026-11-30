import {winner,gamesWon,type DemoState,type Group} from './types.ts';
export function standings(state:DemoState,group:Group){
  return state.teams.filter(t=>state.groups[t.id]===group).map(t=>{
    const row={teamId:t.id,seed:t.seed,played:0,won:0,lost:0,points:0,gameDiff:0,pointDiff:0};
    for(const f of state.fixtures.filter(f=>f.stage==='group'&&f.status==='final'&&(f.homeId===t.id||f.awayId===t.id))){const side=f.homeId===t.id?0:1,opposite=side===0?1:0,wins=gamesWon(f);row.played++;if(winner(f)===t.id){row.won++;row.points+=state.settings.winPoints;}else row.lost++;row.gameDiff+=wins[side]-wins[opposite];row.pointDiff+=f.games.reduce((n,g)=>n+g.score[side]-g.score[opposite],0);}
    return row;
  }).sort((a,b)=>b.points-a.points||b.gameDiff-a.gameDiff||b.pointDiff-a.pointDiff||a.seed-b.seed);
}
