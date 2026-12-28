// картинки: обход, лес, холм, мост (телефон)
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1.5);
await p.evaluate(()=>{const G=GAME;G.jump(0,{},[0]);G.clearAll();window.P=(t,ty,x,z,n)=>{const s=G.mkSquad(t,ty,x,z,n);[s.cx,s.cz]=[x,z];return s};document.querySelector('#msg').classList.add('off')});
const shot=async f=>{await p.evaluate(()=>{for(let i=0;i<20;i++)GAME.tick(.016)});await snap(p,f)};
await p.evaluate(()=>{const G=GAME,a=P(0,3,2,2,7),e=P(1,2,2,-6+12,9);a.h=0;const c=P(0,0,12,4,7);e.h=Math.PI;G.orderAttack(e,a);G.cam(5,5,60);for(let i=0;i<50;i++)G.step(1/30);window.C=c;G.select(c)});await shot('v1.jpg');
await p.evaluate(()=>{const G=GAME;G.select(null);G.orderAttack(C,G.squads.find(s=>s.team));for(let i=0;i<200&&!G.tags.length;i++)G.step(1/30);G.shot()});await shot('v2.jpg');
await p.evaluate(()=>{const G=GAME;G.clearAll();P(0,0,4,-3.5,7);P(0,1,-20,14,7);P(1,1,5,-33,7);const c=P(0,2,8,8,7);G.cam(0,-6,80);for(let i=0;i<20;i++)G.step(1/30);for(let i=0;i<20;i++)G.tick(.016)});await shot('v3.jpg');
await p.evaluate(()=>{const G=GAME;G.clearAll();const s=P(0,1,-14,4,7);G.cam(-20,0,80);G.step(.03);const [x,y]=G.proj(-28,G.hv(-28,2),2);G.select(s);G.drag={s,px:x,py:y,t:0};G.updDrag(1)});await shot('v4.jpg');
await p.evaluate(()=>{const G=GAME;G.drag=null;G.clearAll();G.buildWorld(4,777);const w=[];for(let z=-20;z<30;z+=1)for(let x=-30;x<30;x+=1)if(G.inWood(x,z)&&G.navOK(x,z))w.push([x,z]);w.sort((a,b)=>Math.hypot(a[0]-9,a[1]+8)-Math.hypot(b[0]-9,b[1]+8));P(0,2,...w[0],7);G.cam(w[0][0],w[0][1]+3,75);G.step(.03)});await shot('v5.jpg');
await p.evaluate(()=>{const G=GAME;G.clearAll();G.buildWorld(1);P(0,1,-20,-24,7);P(0,3,22,-2,7);G.cam(0,-10,100);G.step(.03)});await shot('v6.jpg');
await b.close()})()
