// эльфы: смотр, вид моделей, кнопки. elves.js [ширина] [высота]
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780;(async()=>{const{b,p}=await open(VW,VH,1);p.setDefaultTimeout(6000);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
console.log(await p.evaluate(()=>['b','w','leg'].map(k=>GAME.ELF[k].flat().map(g=>g.attributes.position.count/3|0).join()).join(' | ')));
for(const t of [29,30,31]){await p.evaluate(t=>{GAME.gallery();GAME.galE=t;GAME.showType(11)},t);await fr(t==29?85:78);await snap(p,`e${VW}-${t}.jpg`)}
await p.evaluate(()=>GAME.tryOut(true));await fr(4);console.log(await p.evaluate(()=>[GAME.M.name,GAME.squads.map(s=>s.type+':'+s.men.length).join(),GAME.info.tris].join(' ')));
await p.evaluate(()=>{document.querySelector('#go').click();GAME.squads.forEach((s,i)=>s.lk=i+2)});await fr(5);await snap(p,`e${VW}-b.jpg`);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#gT button,#gL button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText).join('|')||'влезло'));await b.close()})()
