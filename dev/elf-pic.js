// крупные снимки эльфов в бою: удачный залп с меткой, проскок клинков, взмах стражей. elf-pic.js
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(780,560,1.6);
const go=(k)=>p.evaluate(k=>{const G=GAME;G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();const mk=(tm,t,x,z,l)=>{const s=G.mkSquad(tm,t,x,z,0,false,l);s.cx=x;s.cz=z;return s};document.querySelectorAll('#msg').forEach(e=>e.style.opacity=0);
if(k===0){const s=mk(0,29,-6,7,2),f=mk(1,2,-6,-10,0);s.lk=6;for(let i=0;i<140;i++){G.step(.033);if(f.mark>0){for(let j=0;j<7;j++)G.step(.033);break}}G.cam(-6,0,24,.5)}
if(k===1){const s=mk(0,30,-6,3,2),f=mk(1,2,-6,-3,0);f.men.forEach(m=>m.hp=m.max=200);s.men.forEach(m=>m.hp=m.max=200);s.lk=5;G.orderAttack(s,f);for(let i=0;i<200;i++){G.step(.033);if(s.men.some(m=>m.sl&&m.sl.t>.15))break}G.cam(s.cx,s.cz,18,.5)}
if(k===2){const s=mk(0,31,-6,3,2),f=mk(1,0,-6,-3,0);f.men.forEach(m=>m.hp=m.max=200);s.men.forEach(m=>m.hp=m.max=200);s.lk=6;G.orderAttack(s,f);for(let i=0;i<200;i++){G.step(.033);if(s.blow>0){for(let j=0;j<2;j++)G.step(.033);break}}G.cam(s.cx,s.cz,18,.5)}
if(k===3){const a=mk(0,29,-10,4,1),c=mk(0,30,-4,5,1),d=mk(0,31,2,4,1);a.lk=2;c.lk=4;d.lk=6;for(let i=0;i<30;i++)G.step(.033);G.cam(-4,4,22,.4)}},k);
for(const k of [0,1,2,3]){await go(k);await snap(p,`ep${k}.jpg`)}await b.close()})()
