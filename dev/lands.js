// броды и лунный храм (v55): дороги, круги, кадры. MANUAL=1 lands.js [ширина] [высота]
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780;(async()=>{const{b,p}=await open(VW,VH,1);const ev=(f,a)=>p.evaluate(f,a),fr=n=>ev(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
await ev(()=>{GAME.gallery();GAME.showType(11)});await fr(30);await snap(p,`l${VW}-gal.jpg`);
for(const [k,n] of [['FORDS','brod'],['MOON','hram']]){
console.log(await ev(k=>{const G=GAME;G.gallery();G.elfMap=G[k];G.showType(11);const t=performance.now();G.tryOut('s');return G.M.name+', загрузка '+(performance.now()-t|0)+' мс'},k));await fr(4);await snap(p,`l${VW}-${n}.jpg`);
console.log('дороги',await ev(()=>{const G=GAME,o=[];for(const [k,q] of Object.entries(G.M.spawn))for(const h of G.homes){const f=G.findPath(...q,h.x,h.z),l=f[f.length-1];o.push(k+h.n+(l&&Math.hypot(l[0]-h.x,l[1]-h.z)<2?'+':'НЕТ')+f.length)}return o.join(' ')+' | кадр '+G.info.calls+' вызовов, '+G.info.tris+' треуг.'}));
await ev(()=>document.querySelector('#go').click());for(let i=0;i<4;i++){await fr(270);if(i>1){await ev(()=>{const f=GAME.squads.find(s=>s.team&&s.cx!==undefined);f&&GAME.cam(f.cx,f.cz,VWd=innerWidth<innerHeight?95:70);GAME.tick(.001)});await snap(p,`l${VW}-${n}${i}.jpg`)}}
console.log(await ev(()=>GAME.info.phase+' '+GAME.homes.map(h=>`${h.hp|0}/${h.k|0}`)))}
// правила: враг один в круге берёт, оба — стоит, наш один — отбивает
console.log(await ev(()=>{const G=GAME,o=[],one=(k,L)=>{G.gallery();G.elfMap=G[k];G.showType(11);G.tryOut('s');document.querySelector('#go').click();G.clearAll();return L.map(a=>{const s=G.mkSquad(...a);s.cx=a[2];s.cz=a[3];return s})},run=(t,f)=>{let i=0;for(;i<t*30&&!(f&&f());i++)G.step(1/30);return (i/30).toFixed(1)};
let h;one('FORDS',[[0,30,1,30,0,false,2],[1,5,-24.6,8.8]]);h=G.homes[0];o.push('взяли за '+run(60,()=>h.hp<=0));for(const m of G.men)if(m.team)m.hp=.01;G.squads.filter(s=>s.team).forEach(s=>{for(const m of s.men.slice())m.x=0});
one('FORDS',[[0,30,-24.6,9,0,false,2],[1,5,1,-50]]);h=G.homes[0];h.hp=0;o.push('отбили за '+run(60,()=>h.hp>=100));
one('MOON',[[0,31,0,-2,0,false,2],[1,11,0,46]]);h=G.homes[0];h.k=20;G.clearAll;run(3);o.push('кольцо за 3 с '+h.k.toFixed(1));h.k=99.9;o.push('победа '+run(20,()=>G.info.phase==='over')+' '+G.info.phase);return o.join(', ')}));await fr(60);await p.waitForTimeout(1800);await snap(p,`l${VW}-win.jpg`);await b.close()})()
