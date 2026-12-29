// маг Освальд: смотр, искры (сколько долетело), огненный шар (какую долю здоровья снял) на трёх уровнях, кадры боя. MANUAL=1 node mage.js
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);p.setDefaultTimeout(8000);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
await p.click('#units');await p.click('#gT button:nth-child(8)');await p.click('#gL button:nth-child(4)');await fr(75);await snap(p,'m0.jpg');
for(const lv of[0,1,2]){await p.evaluate(lv=>{GAME.lvs=lv;GAME.galH=3;GAME.tryOut('b')},lv);await fr(4);
const r=await p.evaluate(lv=>{document.querySelector('#go').click();for(let i=0;i<300&&!GAME.squads.some(s=>s.team);i++)GAME.step(.033);const S=GAME.squads.find(s=>s.type==27);window.S=S;S.lv=lv;S.L=GAME.LV[27][lv];S.men[0].lv=lv;S.men[0].L=S.L;const x=S.men[0].x,z=S.men[0].z;
// мишень: отряд налётчиков в 10 м стоит на месте, остальных убираем
for(const s of GAME.squads.slice())if(s!==S){for(const m of s.men)GAME.men.splice(GAME.men.indexOf(m),1);GAME.squads.splice(GAME.squads.indexOf(s),1)}
const e=GAME.mkSquad(1,5,x+1,z-10,0);e.speed=0;window.E=e;for(const m of e.men)m.hp=m.hp0=1e4;let fired=0,hits=0,last=0;const h0=e.men.reduce((a,m)=>a+(m.hN||0),0);for(let i=0;i<600;i++){GAME.step(.033);e.x=x+1;e.z=z-10}
const m0=S.men[0];const out={shots:m0.sN||0,hits:e.men.reduce((a,m)=>a+(m.hN||0),0)-h0,fly:GAME.orbs.length};for(const m of e.men)m.hp=m.hp0=29;S.path=[];S.shot=9;S.st=0;GAME.orbs.length=0;S.abl=0;GAME.cam(x,z-6,46);return out},lv);
if(!lv){await p.evaluate(()=>{S.shot=0;for(const m of E.men)m.hp=m.hp0=29});await fr(24);await snap(p,'m1.jpg');await p.evaluate(()=>{for(const m of E.men)m.hp=29;S.shot=9;S.st=0;GAME.orbs.length=0;S.men[0].rel=0})}
await p.evaluate(()=>{window.h0=E.men.map(m=>m.hp);GAME.cast(S,E.cx,E.cz)});for(const[n,f]of[[14,'a'],[10,'b'],[13,'c'],[8,'d']]){for(let i=0;i<n;i++){await fr(1);await p.evaluate(()=>{S.shot=9;for(const m of E.men)m.foe=null})}if(lv!=1)await snap(p,`m${2+lv}${f}.jpg`)}
console.log('ур',lv+1,JSON.stringify(r),'после шара',await p.evaluate(()=>E.men.length+' живы: '+E.men.map(m=>(m.hp/m.hp0).toFixed(2))+' лежат '+E.men.filter(m=>m.stun>0).length+' cd '+S.abl.toFixed(0)+' tris '+GAME.info.tris))}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
