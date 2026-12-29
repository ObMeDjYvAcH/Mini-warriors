// вещи горной стражи на бойцах для глаз: node dw-look.js
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(900,520,1);
console.log(await p.evaluate(()=>{GAME.jump(0,{},[],[1,1,1,1,1]);GAME.clearAll();document.querySelector('#go').click();const A=['dhelm','dshield','dboots','daxe'],o=[];const T=[[2,A],[0,['dhelm','dboots','daxe','dlamp']],[17,A],[19,['dhelm','dboots','daxe']],[1,['dhelm','dboots']],[4,['dhelm','dboots','dgloves']],[3,['dhelm','dboots']]].map(([t,a])=>[t===17?18+0:t,a]);
const U=GAME.galWho;const L=[[2,A],[0,['dhelm','dboots','daxe','dlamp']],[U[5],A],[U[7],['dhelm','dboots','daxe']],[1,['dhelm','dboots']],[4,['dhelm','dboots']],[3,['dhelm','dboots']]];
L.forEach(([t,a],i)=>{const s=GAME.mkSquad(0,t,-13+(i%4)*4.6,i<4?12:17,0,false,i%3,{arts:a});s.h=0;s.cx=s.x;s.cz=s.z;for(const m of s.men)m.h=0});for(let i=0;i<20;i++)GAME.tick(.033);for(const m of GAME.men){m.h=0;m.s.h=0}
for(const k in GAME.AW){const g=GAME.AW[k].geometry;o.push(k+' '+(g.index?g.index.count:g.attributes.position.count)/3)}GAME.cam(-6,14,24);return o.join(', ')}));await snap(p,'dl1.jpg');
await p.evaluate(()=>{for(let i=0;i<6;i++)GAME.tick(.033);for(const m of GAME.men){m.atk=.8;m.aim=1;m.s.guard=1}GAME.cam(-9.5,13,14)});await snap(p,'dl2.jpg');await p.evaluate(()=>{GAME.cam(-2,13,14)});await snap(p,'dl3.jpg');
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
