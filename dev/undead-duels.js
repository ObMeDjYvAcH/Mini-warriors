const {open}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
console.log(await p.evaluate(()=>{const G=GAME,out=[];G.tryOut('u');
const duel=(name,own,foe,N=6)=>{let win=0,L=0,E=0,t=0;for(let g=0;g<N;g++){G.clearAll();G.info.stats.rz=G.info.stats.gh=G.info.stats.rt=1;own.forEach(([t,x,z])=>G.mkSquad(0,t,x,z));foe.forEach(([t,x,z])=>G.mkSquad(1,t,x,z));let i=0;for(;i<2400&&(G.squads.some(s=>s.team)||G.corpses.some(c=>c.rise>0))&&G.squads.some(s=>!s.team);i++)G.step(.033);t+=i*.033;if(G.squads.some(s=>!s.team))win++;L+=G.men.filter(m=>!m.team).length;E+=G.men.filter(m=>m.team).length}out.push(`${name}: побед ${win}/${N}, своих ${(L/N).toFixed(1)}, врагов ${(E/N).toFixed(1)}, ${(t/N).toFixed(0)} c`)};
const nm=['селяне','лучники','рыцари','копейщики','арбалеты'],un={11:'скелеты',12:'ск-лучники',13:'зомби',14:'привидения'};
for(const u of [11,12,13,14])for(let o=0;o<5;o++)duel(un[u]+'/'+nm[o],[[o,0,16]],[[u,0,-8]]);
return out.join('\n')}));await b.close()})()
