// проверка правил местности: обход, холм, лес, мост
const {open}=require('./run.js');(async()=>{const{b,p}=await open(200,200,1);
const r=await p.evaluate(()=>{const G=GAME,out={};G.jump(0,{},[0]);const N=14;
const run=(set,n=N,T=40)=>{let w=0,left=0;for(let i=0;i<n;i++){G.clearAll();G.war=null;const L=set();for(let t=0;t<T;t+=1/30){GAME.step(1/30);if(!G.squads.some(s=>s.team)||!G.squads.some(s=>!s.team))break}const a=G.men.filter(m=>!m.team).length,e=G.men.filter(m=>m.team).length;w+=a&&!e?1:0;left+=a-e}return w+'/'+n+' перевес '+(left/n).toFixed(1)};
const at=(a,b)=>{G.orderAttack(a,b)};const S=(t,ty,x,z,h)=>{const s=G.mkSquad(t,ty,x,z,7);[s.cx,s.cz]=[x,z];if(h!==undefined)s.h=h;return s};
// ровное место: 26..44,-? берём поле у (0,-24)
const X=6,Z=-22;
out.front1=run(()=>{const a=S(0,0,X,Z+6),e=S(1,2,X,Z);at(a,e);at(e,a)});
const two=(off)=>()=>{const a=S(0,0,X,Z+6),c=S(0,0,X+(off?-9:2.5),Z+(off?-2:8)),e=S(1,2,X,Z,0),e2=S(1,2,X,Z-3.5,0);at(a,e);at(c,e);at(e,a);at(e2,a)};
out.two_front=run(two(0));out.two_side=run(two(1));
const k=G.LAND_K.flank;G.LAND_K.flank=1;out.two_side_nobonus=run(two(1));G.LAND_K.flank=k;
return out});console.log(JSON.stringify(r,null,1));
const q=await p.evaluate(()=>{const G=GAME,o={};
// лес: стрелки не видят отряд, враг проходит мимо
G.clearAll();let c=null;for(let x=-2;x<10;x+=.5)for(let z=-9;z<3;z+=.5)if(G.inWood(x,z)&&G.navOK(x,z)&&(!c||Math.hypot(x-4,z+3.5)<Math.hypot(c[0]-4,c[1]+3.5)))c=[x,z];o.wood=c;
for(const wood of [1,0]){G.clearAll();const s=G.mkSquad(0,2,...(wood?c:[4,3]),7),e=G.mkSquad(1,1,wood?c[0]:4,(wood?c[1]:3)+14,7);e.house={hp:1,x:0,z:99,door:[4,20]};const h0=s.men.reduce((a,m)=>a+m.hp,0);let sh=0;for(let t=0;t<8;t+=1/30){G.step(1/30);e.think=9;e.path=[];e.mode='idle';sh=Math.max(sh,e.men.reduce((a,m)=>a+(m.sN||0),0))}o['arrows_'+(wood?'wood':'open')]=sh+' hid '+s.hid}
// холм: бой пехоты сверху
for(const up of [1,0]){let w=0,l=0;for(let i=0;i<12;i++){G.clearAll();const a=G.mkSquad(0,0,up?-29:0,up?2:-24,7),e=G.mkSquad(1,0,up?-29:0,up?13:-13,9);for(const s of [a,e])[s.cx,s.cz]=[s.x,s.z];for(let t=0;t<45;t+=1/30){if(e.mode!='attack')G.orderAttack(e,a);G.step(1/30);if(!a.men.length||!e.men.length)break}w+=e.men.length?0:1;l+=a.men.length-e.men.length}o['hill_'+up]=w+'/12 '+(l/12).toFixed(1)}
// мост: копейщики против двух отрядов
for(const br of [1,0]){let w=0,l=0;for(let i=0;i<12;i++){G.clearAll();const bz=-14+4*Math.sin(-12*.07);const a=G.mkSquad(0,3,br?-12:0,br?bz+4:-24,7),z=br?bz-9:-35;a.h=Math.PI;const E=[G.mkSquad(1,0,br?-14:-3,z,7),G.mkSquad(1,0,br?-10:3,z-1,7)];for(const s of [a,...E])[s.cx,s.cz]=[s.x,s.z];for(const s of E)G.orderAttack(s,a);for(let t=0;t<60;t+=1/30){G.step(1/30);if(!a.men.length||!E.some(e=>e.men.length))break}w+=E.some(e=>e.men.length)?0:1;l+=a.men.length-E[0].men.length-E[1].men.length}o['bridge_'+br]=w+'/12 '+(l/12).toFixed(1)}
// стрелки врага на холм
G.clearAll();const s=G.mkSquad(0,0,-14,9,7),e=G.mkSquad(1,1,-26,-9,7);[s.cx,s.cz]=[s.x,s.z];[e.cx,e.cz]=[e.x,e.z];G.orderAttack(e,s);G.step(1/30);o.perch=e.perch;for(let t=0;t<7;t+=1/30){G.step(1/30);s.think=9}o.archerAt=[e.x,e.z,G.hv(e.x,e.z)].map(v=>+v.toFixed(1));
o.names=[[-12,-16.9],[4,-3.5],[-29,1],[20,-13],[0,25],[0,5]].map(a=>G.spotName(...a));G.buildWorld(3);o.castle=[[0,-6],[24,18],[0,-24],[0,3],[-5,12],[20,30]].map(a=>G.spotName(...a));G.buildWorld(2);o.pass=[[-18,-20],[17,-20],[0,10]].map(a=>G.spotName(...a));return o});console.log(JSON.stringify(q,null,1));await b.close()})()
