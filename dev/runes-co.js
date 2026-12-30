// руны гномов вдвоём: друг жмёт ярость и бег, хозяин видит; друг видит руну хозяина, стену и знак над отрядом. NORTC=1, рядом broker.js
const{pair,snap}=require('./co.js');(async()=>{const{b,H,G}=await pair();const Z=ms=>new Promise(r=>setTimeout(r,ms)),btn=(p,t)=>p.click(`button:has-text("${t}"):visible`),ph=(p,x)=>p.waitForFunction(x=>GAME.info.phase==x,x,{polling:80,timeout:30000});
await btn(H,'Играть с другом');await btn(H,'Создать комнату');await H.waitForSelector('.code');const code=await H.textContent('.code');await btn(G,'Играть с другом');await btn(G,'Войти по коду');await G.fill('#net input',code);await G.click('#net button');
await ph(H,'map');await ph(G,'map');await Promise.all([H,G].map(p=>p.waitForFunction(()=>GAME.war.heroes[0]&&GAME.war.heroes[1],0,{polling:80})));await Z(400);
let bad=0;const ok=(n,x,i='')=>{if(!x)bad++;console.log(x?'ok ':'BAD',n,JSON.stringify(i))};
await H.evaluate(()=>{const w=GAME.war;w.army.push({t:19,arts:[],dead:false,o:1},{t:21,arts:[],dead:false,o:1},{t:22,arts:[],dead:false,o:0});GAME.openMap()});await Z(700);
await H.evaluate(()=>{const w=GAME.war,c=w.rows[w.row][w.col].to[0],q=w.rows[w.row+1][c];q.k='coin';delete q.ws;q.w=[[7,0],[7,0]];q.fac='b';GAME.warGo(c)});await ph(H,'rest');await ph(G,'rest');await Z(300);
await G.evaluate(()=>GAME.net.msg({t:'rdy'}));await H.click('#go');await ph(G,'fight');await Z(500);
const use=(p,t,k)=>p.evaluate(([t,k])=>GAME.dwarfUse(GAME.squads.find(s=>s.type===t),k),[t,k]),see=(p,t)=>p.evaluate(t=>{const s=GAME.squads.find(s=>s.type===t);return{k:s.runeK||0,t:+s.runeT.toFixed(1),cd:Math.round(s.runeCd),wall:+s.wall.toFixed(1),clip:s.clip,sign:GAME.signs.some(o=>o.s===s)}},t);
await use(G,19,'wall');await Z(3000);let a=await see(H,19),c=await see(G,19);ok('стена у обоих',a.wall===1&&c.wall===1,[a,c]);
await use(G,19,'fury');await Z(700);a=await see(H,19);c=await see(G,19);ok('ярость друга у обоих, стена раскрылась, знак',a.k===1&&c.k===1&&a.t>5&&c.t>5&&c.wall<.5&&c.sign&&a.sign,[a,c]);await snap(G,'rc1.jpg');
await use(H,22,'wind');await Z(700);a=await see(H,22);c=await see(G,22);ok('бег баллисты хозяина у обоих, болты целы',a.k===2&&c.k===2&&c.t>5&&a.clip===c.clip,[a,c]);
a=await see(H,21);ok('берсерки друга ждут 8 секунд, свои у каждого',a.cd>0&&a.cd<=8,a);await use(G,19,'wall');await Z(900);c=await see(G,19);ok('стена гасит руну и у друга',c.t===0&&c.wall>.2&&c.cd>20,c);
console.log(bad?'ПЛОХО: '+bad:'всё хорошо');
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
