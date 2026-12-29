// осада во Вратах с разбойниками; если бой длится >240 с, выписать, кто где застрял
const {open,snap}=require('./run.js');const id=process.argv[2];(async()=>{const{b,p}=await open(390,780,1);p.setDefaultTimeout(0);
const wb=require('fs').readFileSync('./wb.js','utf8');const i=wb.indexOf('window.BOT=');const bot=wb.slice(i,wb.indexOf('}}}});',i)+3);await p.evaluate(b=>{(0,eval)(b)},bot);
const t0=Date.now();let n=0,times=[];while(Date.now()-t0<50000){n++;const r=await p.evaluate(async()=>{GAME.newWar([0,1]);GAME.hero(0,[16,17,18,27][Math.random()*4|0]);const w=GAME.war,W=GAME.WAR;
const c=w.rows[1].findIndex(q=>q);const cell=w.rows[1][c];GAME.allyCell(cell,4,'b');w.row=4;w.col=c;w.rows[4]=w.rows[1];w.cell=cell;w.fight=(0,eval)('fightOf')(w,cell);GAME.start();document.querySelector('#go').click();let t=0,o=0;
for(;t<240&&GAME.info.phase!='over';t+=.033){if((o-=.033)<0){o=1.5;BOT()}GAME.step(.033)}
const S=()=>GAME.squads.map(s=>({t:s.type,tm:s.team,npc:!!s.npc,mode:s.mode,foe:s.foe&&s.foe.type,x:+(s.cx??s.x).toFixed(1),z:+(s.cz??s.z).toFixed(1),n:s.men.length,m:s.men.slice(0,3).map(m=>[+m.x.toFixed(1),+m.z.toFixed(1),+m.hp.toFixed(1),GAME.navOK(m.x,m.z)?1:0].join('/'))}));
if(GAME.info.phase=='over')return{t};const a=S();for(let i=0;i<300;i++){GAME.step(.033)}return{t,a,b:S(),info:GAME.info.phase}});times.push(r.t|0);if(r.a){console.log('STALL',id,n,JSON.stringify(r.a),'\nПОСЛЕ10с',JSON.stringify(r.b.map(s=>[s.t,s.x,s.z,s.m.join(' ')])));const e=r.a.find(s=>s.tm);if(e){await p.evaluate(e=>GAME.cam(e.x,e.z,40),e);await snap(p,'stall'+id+'_'+n+'.jpg')}}}
console.log(id,'боёв',n,'макс',Math.max(...times));await b.close()})()
