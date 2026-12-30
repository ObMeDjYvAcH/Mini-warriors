// тан Торгрим: смотр, заряженный удар и раскол земли на трёх уровнях (кого задело, сколько здоровья снято), отмена, кадры. MANUAL=1 node thane.js [ширина] [высота]
const {open,snap}=require('./run.js');const[W=390,H=780]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(W,H,1);p.setDefaultTimeout(8000);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
await p.click('#units');await p.click('#gT button:nth-child(8)');await p.click('#gL button:nth-child(5)');await fr(75);await snap(p,'t0.jpg');
for(const lv of[0,1,2]){await p.evaluate(lv=>{GAME.galH=4;GAME.tryOut('b')},lv);await fr(4);
const r=await p.evaluate(lv=>{document.querySelector('#go').click();for(let i=0;i<300&&!GAME.squads.some(s=>s.team);i++)GAME.step(.033);const S=GAME.squads.find(s=>s.type==28);window.S=S;S.lv=lv;S.L=GAME.LV[28][lv];const m=S.men[0];m.lv=lv;m.L=S.L;m.arm=S.L.arm;const x=m.x,z=m.z;
for(const s of GAME.squads.slice())if(s!==S){for(const q of s.men)GAME.men.splice(GAME.men.indexOf(q),1);GAME.squads.splice(GAME.squads.indexOf(s),1)}
// первый отряд вплотную, второй в 6 м за ним, третий сбоку: его задеть не должно
window.E=[[0,-2.2],[0,-6],[7,-3]].map(([a,c])=>{const e=GAME.mkSquad(1,5,x+a,z+c,0);e.men.forEach((q,i)=>{q.x=x+a+(i%4-1.5)*.7;q.z=z+c-(i>>2)*.7;q.hp=q.hp0=100});e.cx=e.x=x+a;e.cz=e.z=z+c;e.speed=0;return e});GAME.cam(x,z-4,44);
const d0=S.dest;const on=GAME.prime(S),a=S.prime;GAME.prime(S);const off=S.prime;GAME.prime(S);return{on,a,off,ends:S.prime}},lv);await fr(3);
if(!lv)await snap(p,'t1.jpg');let n=0;const hp=()=>p.evaluate(()=>E.map(e=>e.men.map(m=>Math.round(m.hp)).join(',')));
for(;n<160&&!await p.evaluate(()=>GAME.zones.length);n++){if(await p.evaluate(()=>S.men[0].atk>.75))await snap(p,`t2${lv}.jpg`);await fr(1);await p.evaluate(()=>{for(const e of E)for(const m of e.men)if(m.s!==E[0]){m.cd=9}})}
const h0=await hp();for(const[k,f]of[[4,'a'],[5,'b'],[14,'c'],[45,'d']]){await fr(k);await snap(p,`t3${lv}${f}.jpg`)}
console.log('ур',lv+1,JSON.stringify(r),'ждал кадров',n,'\n было',h0.join(' | '),'\n стало',(await hp()).join(' | '),'cd',await p.evaluate(()=>S.abl.toFixed(1)+' заряжен '+S.prime+' своё здоровье '+(S.men[0].hp/S.men[0].hp0).toFixed(2)+' '+GAME.info.calls+' вызовов '+GAME.info.tris))}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
