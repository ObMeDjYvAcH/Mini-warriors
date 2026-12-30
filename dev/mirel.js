// Мирель: смотр, рывок с вращением на трёх уровнях (кого задело, где встала), отказ без врагов, кадры. MANUAL=1 node mirel.js [ширина] [высота]
const {open,snap}=require('./run.js');const[W=390,H=780]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(W,H,1);p.setDefaultTimeout(8000);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
await p.click('#units');await p.click('#gT button:nth-child(8)');await p.click('#gL button:nth-child(5)');await fr(75);await snap(p,'m0.jpg');
for(const lv of[0,1,2]){await p.evaluate(()=>{GAME.galH=5;GAME.tryOut('b')});await fr(4);
console.log('ур',lv+1,await p.evaluate(lv=>{document.querySelector('#go').click();for(let i=0;i<300&&!GAME.squads.some(s=>s.team);i++)GAME.step(.033);const S=GAME.squads.find(s=>s.type==33);window.S=S;S.lv=lv;S.L=GAME.LV[33][lv];const m=S.men[0];m.lv=lv;m.L=S.L;m.arm=S.L.arm;const x=m.x,z=m.z;
for(const s of GAME.squads.slice())if(s!==S){for(const q of s.men)GAME.men.splice(GAME.men.indexOf(q),1);GAME.squads.splice(GAME.squads.indexOf(s),1)}
const no=GAME.whirl(S),cd0=S.abl;
// первый отряд в 7 м, второй сбоку: его задеть не должно
window.E=[[0,-6.5],[8,-6]].map(([a,c])=>{const e=GAME.mkSquad(1,5,x+a,z+c,0);e.men.forEach((q,i)=>{q.x=x+a+(i%4-1.5)*.8;q.z=z+c-(i>>2)*.8;q.hp=q.hp0=100});e.cx=e.x=x+a;e.cz=e.z=z+c;e.speed=0;return e});window.Z=z;GAME.cam(x,z-4,44);return JSON.stringify({'без врагов':no,cd0,'сработало':GAME.whirl(S),D:S.dash&&{len:+S.dash.len.toFixed(1),near:+S.dash.near.toFixed(1)}})},lv));
let n=0;for(;n<90&&await p.evaluate(()=>!!S.dash);n++){if(n%5==2)await snap(p,`m${lv+1}${String.fromCharCode(97+(n/5|0))}.jpg`);await fr(1)}
await fr(3);await snap(p,`m${lv+1}z.jpg`);console.log(' кадров',n,await p.evaluate(()=>JSON.stringify({'первый':E[0].men.map(m=>Math.round(m.hp)),'второй':E[1].men.map(m=>Math.round(m.hp)),'за спиной на':+(E[0].cz-S.men[0].z).toFixed(1),lost:+(E[0].lost||0).toFixed(1),cd:+S.abl.toFixed(1),силуэтов:GAME.shades.length,calls:GAME.info.calls,tris:GAME.info.tris})))}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
