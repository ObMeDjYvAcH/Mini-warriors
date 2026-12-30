// жар Освальда (v60): урон в секунду по уровням, край поля, свои, привидение, крупные, добивание, картинка. MANUAL=1 node heat.js [ширина] [высота]
const {open,snap}=require('./run.js');const[W=390,H=780]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(W,H,1);p.setDefaultTimeout(8000);
await p.click('#units');for(const lv of[0,1,2]){await p.evaluate(()=>{GAME.galH=3;GAME.tryOut('b')});await p.evaluate(()=>{for(let i=0;i<4;i++)GAME.tick(.033)});
console.log('ур',lv+1,await p.evaluate(lv=>{document.querySelector('#go').click();for(let i=0;i<300&&!GAME.squads.some(s=>s.team);i++)GAME.step(.033);const S=GAME.squads.find(s=>s.type==27);window.S=S;S.lv=lv;S.L=GAME.LV[27][lv];const o=S.men[0];o.lv=lv;o.L=S.L;const x=o.x,z=o.z;
for(const s of GAME.squads.slice())if(s!==S){for(const m of s.men)GAME.men.splice(GAME.men.indexOf(m),1);GAME.squads.splice(GAME.squads.indexOf(s),1)}
const put=(team,t,dx,dz)=>{const e=GAME.mkSquad(team,t,x,z,1);for(const m of e.men.slice(1))GAME.men.splice(GAME.men.indexOf(m),1);e.men.length=1;const m=e.men[0];m.hp=m.hp0=500;m.px=x+dx;m.pz=z+dz;return m};
const L={'рядом':put(1,5,2,0),'у края':put(1,5,3.4,0),'за краем':put(1,5,-3.9,0),'секироносец':put(1,7,0,3),'свой':put(0,0,-2,0)};
const go=n=>{for(let i=0;i<n;i++){S.shot=9;S.st=0;o.x=S.x=x;o.z=S.z=z;for(const m of Object.values(L)){m.x=m.px;m.z=m.pz;m.s.cx=m.px;m.s.cz=m.pz;m.foe=null;m.cd=9;m.atk=0}GAME.step(.033)}};
go(152);const r={};for(const k in L)r[k]=+((500-L[k].hp)/152/.033).toFixed(2);r['маг']=o.hp/o.hp0;L['рядом'].hp=1;go(40);r['добит']=!GAME.men.includes(L['рядом']);GAME.cam(x,z-1,30);return JSON.stringify(r)},lv));await snap(p,`h${lv+1}.jpg`)}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
