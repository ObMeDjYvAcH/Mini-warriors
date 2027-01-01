// костяной дракон: кадры боя. MANUAL=1 node dragon.js [ширина] [высота]; ждёт дыхание, снимает удар, струю, лужу и гибель
const {open,snap}=require('./run.js');const [W,H]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(W||900,H||700,1);
await p.evaluate(()=>{const G=GAME;G.gallery();G.galU=1;G.showType(6)});await p.evaluate(()=>{for(let i=0;i<20;i++)GAME.tick(.03)});await snap(p,'d0.jpg');
await p.evaluate(()=>{const G=GAME;for(let i=0;i<5;i++)G.lvl[i]=1;G.tryOut('u');for(const id of ['hud','msg','cards'])document.getElementById(id).style.visibility='hidden';document.querySelector('#go').click();
const c=G.squads[0];window.CC=[c.x,c.z-2];G.clearAll();const mk=(t,ty,x,z,k)=>{const s=G.mkSquad(t,ty,CC[0]+x,CC[1]+z,k||0,false,t?0:1);s.h=t?0:Math.PI;s.cx=s.x;s.cz=s.z;for(const o of s.men){o.h=s.h;o.up=0}return s};
window.S={d:mk(1,G.BDR,0,-9),k:mk(0,2,-1,3),a:mk(0,1,5,7),p:mk(0,0,-6,4)};S.d.lv=0;window.ST=(n,f)=>{for(let i=0;i<n;i++){G.step(.033);if(f&&f())break}for(let i=0;i<4;i++)G.tick(.012);G.cam(CC[0],CC[1]-1,30)}});
const shot=async(f,n,c)=>{const r=await p.evaluate(([n,c])=>{ST(n,c&&new Function('return '+c));const m=S.d.men[0];return m?[m.x.toFixed(1),m.z.toFixed(1),m.hp|0,GAME.pools.length,m.atk.toFixed(2)].join(' '):'dead'},[n,c]);console.log(f,r);await snap(p,f)};
await shot('d1.jpg',55);await shot('d2.jpg',300,'S.d.men[0].atk>.01&&S.d.men[0].atk<.72');await shot('d3.jpg',400,'GAME.pools[0]&&GAME.pools[0].t>.9');await shot('d4.jpg',60,'GAME.pools[0]&&GAME.pools[0].t>1.75');await shot('d5.jpg',60,'GAME.pools[0]&&GAME.pools[0].t>3.4');
await p.evaluate(()=>GAME.hurt(S.d.men[0],1e5,0,-1));await shot('d6.jpg',14);await shot('d7.jpg',70);
await b.close()})()
