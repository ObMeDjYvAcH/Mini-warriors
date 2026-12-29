// вид карт гномов: смотр с выбором карты и бой. dview.js ширина высота
const {open,snap}=require('./run.js');const [w,h]=process.argv.slice(2).map(Number);(async()=>{const{b,p}=await open(w,h,1);p.setDefaultTimeout(6000);
await p.evaluate(()=>{GAME.gallery();GAME.showType(9);for(let i=0;i<20;i++)GAME.tick(.033)});await snap(p,`v${w}-g.jpg`);
for(const m of [5,6,7]){await p.evaluate(()=>{GAME.gallery();GAME.showType(9)});await p.click(`.dm button[data-m="${m}"]`);await p.click(m===6?'#gal .go3':'#gal .go2');await p.evaluate(()=>{for(let i=0;i<10;i++)GAME.tick(.033);document.querySelector('#go').click();for(let i=0;i<620;i++)GAME.step(.033);for(let i=0;i<5;i++)GAME.tick(.033)});await snap(p,`v${w}-${m}.jpg`);console.log(m,await p.evaluate(()=>[GAME.info.phase,GAME.M.name,document.querySelector('#msg').textContent].join(' | ')))}
await p.evaluate(()=>{GAME.gallery();for(let i=0;i<5;i++)GAME.tick(.033)});await snap(p,`v${w}-back.jpg`);await b.close()})()
