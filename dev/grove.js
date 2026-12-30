// роща и лесные пауки: дороги, правила и кадры. grove.js [ширина] [высота], MANUAL=1
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780;(async()=>{const{b,p}=await open(VW,VH,1);p.setDefaultTimeout(9000);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n),ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{const G=GAME;G.gallery();G.galS=1;G.showType(10)});await fr(60);await snap(p,`g${VW}-pauki.jpg`);await ev(()=>GAME.showType(11));await fr(40);await snap(p,`g${VW}-elfy.jpg`);
console.log(await ev(()=>{const t=performance.now();GAME.tryOut('s')();return GAME.M.name+', загрузка '+(performance.now()-t|0)+' мс'}).catch(()=>ev(()=>{GAME.tryOut('s');return GAME.M.name})));await fr(4);await snap(p,`g${VW}-start.jpg`);
console.log('дороги',await ev(()=>{const G=GAME,o=[];for(const [k,q] of Object.entries(G.M.spawn))for(const e of [[0,6],[0,-7],[-6,-9]]){const f=G.findPath(...q,...e),l=f[f.length-1];o.push(k+(l&&Math.hypot(l[0]-e[0],l[1]-e[1])<2?'+':'НЕТ'))}return o.join(' ')+' | на помосте отрядов '+G.squads.filter(s=>G.hv(s.x,s.z)>5).length}));
const lab=(f)=>ev(new Function(`const G=GAME;G.clearAll();document.querySelector('#go').click();for(const e of [${f}]){const s=G.mkSquad(...e);s.cx=e[2];s.cz=e[3]}`));
// прыжок за спину
await lab('[0,31,0,6,0,false,1],[1,35,8,3],[1,34,-8,4]');let seen=0;for(let i=0;i<260;i++){const r=await ev(()=>{GAME.step(.033);const f=GAME.men.filter(m=>m.fly&&m.fly.t>.2).length;return f});if(r&&!seen++){await ev(()=>{GAME.cam(0,4,34);GAME.tick(.001)});await snap(p,`g${VW}-leap.jpg`)}if(r===0&&seen)break;if(r)seen++}
console.log('прыжок',seen?'+':'НЕТ',await ev(()=>{const G=GAME,o=G.squads.find(s=>!s.team);return G.squads.filter(s=>s.team).map(s=>s.type+': '+(s.men.length?((s.men[0].x-o.men[0].x).toFixed(1)+','+(s.men[0].z-o.men[0].z).toFixed(1)):'—')).join(' ')+', сетей '+G.nets.length}));
await fr(20);await snap(p,`g${VW}-back.jpg`);
// паутина: замедляет и рвётся
console.log('паутина',await ev(()=>{const G=GAME;G.clearAll();const s=G.mkSquad(0,0,0,6,0,false,0);s.cx=0;s.cz=6;G.netAdd(0,6,2.6);let t=0;while(G.nets.length&&t<20){G.step(.033);t+=.033}return 'порвали за '+t.toFixed(1)+' с'}));
// Мать чащи
await lab('[0,30,-6,4,0,false,1],[0,31,0,5,0,false,1],[1,36,0,22]');let ph='';for(let i=0;i<420;i++){const r=await ev(()=>{GAME.step(.033);const m=GAME.men.find(m=>m.type===36);return m?m.sky?(m.sky.t<.8&&m.sky.t>.35?'up':m.sky.t>2.9&&m.sky.t<3.6?'shadow':m.sky.t>3.9?'fall':''):ph0(m):'dead';function ph0(m){return GAME.nets.length>1?'land':''}});if(r&&r!==ph&&!ph.includes(r)){ph+=r+' ';await ev(()=>{const m=GAME.men.find(m=>m.type===36),q=m.sky||m;GAME.cam(q.x,q.z,40);GAME.tick(.001)});await snap(p,`g${VW}-${r}.jpg`);if(r==='land')break}}
console.log('Мать чащи',ph);
// к дереву и на помост
await lab('[1,34,-20,-4],[1,35,18,3]');console.log('дерево',await ev(()=>{const G=GAME;G.mkSquad(0,0,0,30,0,false,2);let up=0,t=0;while(t<60&&G.homes[0].hp>20){G.step(.033);t+=.033;if(!up&&G.squads.some(s=>s.team&&G.hv(s.cx,s.cz)>5))up=t}G.cam(0,-10,50);G.tick(.001);return 'на помосте через '+up.toFixed(1)+' с, дерево '+G.homes[0].hp.toFixed(0)+' через '+t.toFixed(0)+' с'}));await snap(p,`g${VW}-tree.jpg`);
await b.close()})()
