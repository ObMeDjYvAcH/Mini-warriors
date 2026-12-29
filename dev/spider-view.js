// кадры боя: fight.js карта; ждёт событие и снимает
const {open}=require('./run.js');const [m,W,H,dpr]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(W||1200,H||760,dpr||1);
await p.evaluate(m=>{const G=GAME;G.gallery();G.showType(9);G.galMap=m;for(let i=0;i<G.lvl.length;i++)G.lvl[i]=1;G.tryOut('s');for(const id of ['hud','msg','cards'])document.getElementById(id).style.visibility='hidden';document.querySelector('#go').click();
const c=G.squads.map(s=>[s.x,s.z]),cx=c.reduce((a,q)=>a+q[0],0)/c.length,cz=c.reduce((a,q)=>a+q[1],0)/c.length;G.clearAll();const n=[[0,0]],dz=m===5?-1:1,F=(x,z)=>[cx+x,cz+z*dz];window.CC=[cx,cz-7*dz];
const mk=(t,ty,x,z,k)=>{const q=F(x,z),s=G.mkSquad(t,ty,q[0],q[1],k||0,false,t?0:2);s.h=(t?0:Math.PI)+(dz<0?Math.PI:0);s.cx=q[0];s.cz=q[1];for(const o of s.men){o.h=s.h;o.up=0}return s};
window.S={sh:mk(0,19,0,-1),hm:mk(0,20,-6.5,1),br:mk(0,21,6.5,1),el:mk(0,17,1,6),q:mk(1,25,0,-14),a:mk(1,24,7,-11),b:mk(1,23,-7,-11,11),e:mk(1,26,-10.5,-14.5)};G.dwarfUse(S.sh,'wall');S.q.lay=2;S.q.ven=.3;S.a.webCd=.6;S.e.hatch=2},m);
for(const [i,n] of [[0,45],[1,40],[2,45],[3,70],[4,110],[5,200]]){await p.evaluate(n=>{for(let i=0;i<n;i++){GAME.step(.033)}for(let i=0;i<4;i++)GAME.tick(.012);GAME.cam(CC[0],CC[1],46)},n);await p.evaluate(()=>GAME.shot());await p.screenshot({path:`/home/user/t/f${m}-${i}.jpg`,type:'jpeg',quality:90})}
await b.close()})()
