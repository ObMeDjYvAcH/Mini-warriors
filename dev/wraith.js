// чёрные призраки: правила и картинки. wraith.js [ширина] [высота]
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(+process.argv[2]||844,+process.argv[3]||390,1);
console.log(await p.evaluate(()=>{const G=GAME,o=[],ok=(n,v,x='')=>o.push((v?'да  ':'НЕТ ')+n+' '+x);const c=g=>g.attributes.position.count/3;ok('треугольников',c(G.WRT.body)+c(G.WRT.up[1])+c(G.WRT.face[0])<1500,[c(G.WRT.body),c(G.WRT.up[0]),c(G.WRT.up[1]),c(G.WRT.face[0])].join(' '));
const set=()=>{G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();},put=(tm,t,x,z)=>{const s=G.mkSquad(tm,t,x,z);s.cx=s.x;s.cz=s.z;return s};
set();let a=put(0,1,-6,14),k=put(0,2,-2,4),v=put(1,G.WRV,-6,-10),sh=0,hit=0,t=0;for(;t<20&&!(sh&&!(v.shade>0));t+=.033){G.step(.033);if(v.shade>0){sh++;hit+=v.men.filter(m=>m.eth).length}}ok('фиолетовые ушли в дым и вышли у стрелков',sh>10&&Math.hypot(a.cx-v.cx,a.cz-v.cz)<7,`${(sh*.033).toFixed(1)} c, до лучников ${Math.hypot(a.cx-v.cx,a.cz-v.cz).toFixed(1)}`);ok('после дыма снова плотные',v.men.every(m=>!m.eth));for(let i=0;i<90;i++)G.step(.033);ok('второй раз не уходят',!(v.shade>0)&&v.shN===1);
set();k=put(0,2,-6,10);a=put(0,1,0,10);v=put(1,G.WRB,-4,-8);for(let i=0;i<20;i++)G.step(.033);ok('синие выбрали рыцарей',v.foe===k);let cold=0;for(let i=0;i<300&&v.men.length;i++){G.step(.033);cold=Math.max(cold,k.men.filter(m=>m.numb>G.T).length)}ok('холод',cold>3,cold);
set();a=put(0,1,-6,14);v=put(1,G.WRB,-6,-4);const h0=v.men.reduce((q,m)=>q+m.hp,0);for(let i=0;i<120;i++)G.step(.033);ok('стрелы ранят',v.men.reduce((q,m)=>q+m.hp,0)<h0);
for(const fac of 'busWwm'.replace('W','')){let n=0,l=0;for(let i=0;i<400;i++){G.newWar([0,1]);const w=G.genWave(8,fac);l+=w.length;n+=w.some(e=>e[0]===38||e[0]===39)}o.push(`волна 8 ${fac}: с призраками ${n/4}% отрядов ${(l/400).toFixed(1)}`)}
let e=0;for(let i=0;i<300;i++)e+=G.genWave(3,'u').some(e=>e[0]>37);ok('в начале похода нет',!e);return o.join('\n')}));
await p.reload();
const shot=async(f,js)=>{await p.evaluate(js);await p.evaluate(()=>{});await snap(p,f)};
await shot('wr1.jpg',()=>{const G=GAME;G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();const q=(tm,t,x,z)=>{const s=G.mkSquad(tm,t,x,z);s.cx=s.x;s.cz=s.z};q(0,2,-4,9);q(0,1,2,13);q(1,38,-6,0);q(1,39,2,-4);q(1,5,7,0);for(let i=0;i<55;i++)G.step(.033)});
await shot('wr2.jpg',()=>{for(let i=0;i<45;i++)GAME.step(.033)});await shot('wr3.jpg',()=>{for(let i=0;i<40;i++)GAME.step(.033)});
await b.close()})()
