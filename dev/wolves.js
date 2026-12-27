const {open,snap}=require('./run.js'),fs=require('fs');(async()=>{const{b,p}=await open(390,780,1.5);
await p.evaluate(()=>{GAME.gallery();GAME.showType(5);for(let i=0;i<100;i++)GAME.tick(.033)});await snap(p,'w1.jpg');
console.log(await p.evaluate(()=>{const G=GAME,out=[];const duel=(name,own,foe)=>{let win=0,L=0,E=0,N=8;for(let g=0;g<N;g++){G.jump(0,{},[]);G.clearAll();own.forEach(([t,x,z])=>G.mkSquad(0,t,x,z));foe.forEach(([t,x,z])=>G.mkSquad(1,t,x,z));for(let i=0;i<1500&&G.squads.some(s=>s.team)&&G.squads.some(s=>!s.team);i++)G.step(.033);if(G.squads.some(s=>!s.team))win++;L+=G.men.filter(m=>!m.team).length;E+=G.men.filter(m=>m.team).length}out.push(`${name}: побед ${win}/${N}, осталось своих ${(L/N).toFixed(1)}, врагов ${(E/N).toFixed(1)}`)};
const W=[[9,0,-14]];duel('волки/лучники',[[1,0,12]],W);duel('волки/селяне',[[0,0,12]],W);duel('волки/рыцари',[[2,0,12]],W);duel('волки/копейщики',[[3,0,12]],W);duel('волки/арбалетчики',[[4,0,12]],W);duel('налётчики/селяне',[[0,0,12]],[[5,0,-14]]);duel('налётчики/лучники',[[1,0,12]],[[5,0,-14]]);
const S=[[10,0,-14],[9,3,-12]];duel('вожак+3/селяне+лучники',[[0,0,6],[1,0,14]],S);duel('вожак+3/копейщики+лучники',[[3,0,6],[1,0,14]],S);duel('вожак/копейщики',[[3,0,10]],[[10,0,-14]]);duel('людоед/копейщики',[[3,0,10]],[[8,0,-14]]);
// гибель вожака
G.jump(0,{},[]);G.clearAll();G.mkSquad(0,1,0,14);const v=G.mkSquad(1,10,0,-12),w=G.mkSquad(1,9,3,-12);let t=0;G.info;for(let i=0;i<60;i++)G.step(.033);v.men[0].hp=.01;while(v.men.length&&t++<2000)G.step(.033);const f=w.flee;let k=0;while(G.squads.includes(w)&&k++<1500)G.step(.033);out.push(`вожак погиб: flee=${f}, волки ушли за ${(k*.033).toFixed(1)}с, врагов ${G.men.filter(m=>m.team).length}`);return out.join('\n')}));

await b.close()})()
