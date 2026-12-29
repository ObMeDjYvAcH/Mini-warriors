// вещи на фоне карточек: worn.js [ширина] [высота]
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780;(async()=>{const{b,p}=await open(VW,VH,2);p.setDefaultTimeout(6000);let bad=0;const ok=(n,x,i='')=>{if(!x)bad++;console.log(x?'ok ':'BAD',n,i)};
await p.evaluate(()=>{const W=[['fork','boots'],['longbow','firearr'],['shield'],['pike','ring'],[]];GAME.tryOut('b');for(const s of GAME.squads)if(!s.team)GAME.dress(s,W[s.type]||null);for(let i=0;i<8;i++)GAME.tick(.033)});
const n=()=>p.evaluate(()=>[...document.querySelectorAll('#cards button')].map(b=>b.querySelectorAll('.wr img').length).join());ok('по картинке на вещь',await n()==='0,2,2,1,2,0',await n());ok('картинки не пустые',await p.evaluate(()=>[...document.querySelectorAll('#cards .wr img')].every(i=>i.naturalWidth===120)));
await snap(p,`worn${VW}.jpg`);await p.tap('#cards button:nth-child(3)');await p.evaluate(()=>{for(let i=0;i<4;i++)GAME.tick(.033)});ok('карточка выбирается',await p.evaluate(()=>GAME.info.sel&&GAME.info.sel.type===1));await snap(p,`worn${VW}-on.jpg`);
await p.evaluate(()=>{const s=GAME.squads.find(s=>!s.team&&s.type===2);GAME.dress(s,['mail','fsword']);for(let i=0;i<4;i++)GAME.tick(.033)});ok('новая вещь видна сразу',await n()==='0,2,2,2,2,0');
await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)})
