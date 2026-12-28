// сохранения v15 (одному и вдвоём) открываются в новой версии; друг поднимает уровень героя за монеты
const fs=require('fs'),{pair,snap}=require('./co.js'),{chromium}=require('/opt/node22/lib/node_modules/playwright');
const http=require('http');let FILE=process.env.OLD||'/home/user/t/old15.html';http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(FILE))}).listen(8123,'127.0.0.1');
process.env.URL='http://127.0.0.1:8123/';const NEW='/home/user/game/index.html';
(async()=>{const{b,H,G}=await pair();const Z=ms=>new Promise(r=>setTimeout(r,ms)),btn=(p,t)=>p.click(`button:has-text("${t}"):visible`),ph=(p,x)=>p.waitForFunction(x=>GAME.info.phase==x,x,{polling:80,timeout:30000});
const enter=async()=>{await H.waitForSelector('.code');const code=await H.textContent('.code');await btn(G,'Играть с другом');await btn(G,'Войти по коду');await G.fill('#net input',code);await G.click('#net button')};
await btn(H,'Играть с другом');await btn(H,'Создать комнату');await enter();await ph(H,'map');await ph(G,'map');
// v15: немного пройти, взять вещи, уровни
await H.evaluate(()=>{const w=GAME.war;w.bag=Object.keys(GAME.ARTS||{}).slice(0,3);w.lvl[1]=1;w.pts=3;w.coins=20;w.row=3;w.won=3;w.col=w.rows[3].findIndex(Boolean);w.army[0].t=2;GAME.openMap()});await Z(500);
await H.evaluate(()=>{const w=GAME.war;GAME.warGo(w.rows[w.row][w.col].to[0])});await ph(H,'rest');await Z(500);
console.log('v15 сохранения',await H.evaluate(()=>JSON.stringify(Object.entries(localStorage).map(([k,v])=>[k,v.length,k=='vil-co'?JSON.parse(v).row:'']))));
await H.evaluate(()=>{localStorage.setItem('vil-war',(()=>{const w=JSON.parse(localStorage.getItem('vil-co'));w.co=0;w.army=w.army.filter(a=>!a.o);return JSON.stringify(w)})())});
FILE=NEW;await H.goto(process.env.URL);await G.goto(process.env.URL);await btn(H,'Играть с другом');console.log('кнопки',await H.$$eval('button',l=>l.filter(e=>e.offsetParent).map(e=>e.textContent.slice(0,40)).join(' | ')));
await btn(H,'Продолжить');await enter();await ph(H,'map');await ph(G,'map');await Promise.all([H,G].map(p=>p.waitForFunction(()=>GAME.war.heroes[0]&&GAME.war.heroes[1],0,{polling:80})));await Z(800);
const st=p=>p.evaluate(()=>{const w=GAME.war;return JSON.stringify([w.row,w.army,w.bag,w.heroes,w.glory,w.open,w.coins])});const x=await st(H),y=await st(G);console.log(x,x===y?'same':'DIFF '+y);
await H.evaluate(()=>{const w=GAME.war;w.coins=60;w.rows[w.row][w.col].k='train';GAME.openMap()});await Z(1200);if(await G.isHidden('#sqd'))await G.evaluate(()=>GAME.squadCard(-1));await snap(G,'camp.jpg');
await G.click('#sqd [data-a=up][data-i="101"]');await Z(900);const lv=p=>p.evaluate(()=>[GAME.war.lvl2[GAME.war.heroes[1].t],GAME.war.coins].join());console.log('герой друга: уровень, монеты',await lv(H),'/',await lv(G));
for(const p of[H,G])if(await p.isVisible('#sqd [data-a=ok]'))await p.click('#sqd [data-a=ok]');
await H.evaluate(()=>{for(let i=0;i<60;i++)GAME.mapTick(.05);const w=GAME.war;GAME.warGo(w.rows[w.row][w.col].to[0])});await ph(H,'rest');await ph(G,'rest');await Z(800);const sq=p=>p.evaluate(()=>GAME.squads.map(s=>s.type+'x'+s.men.length+'/'+s.lv).join(' '));console.log('бой',await sq(H),'|',await sq(G));
// одиночный старый поход
await H.goto(process.env.URL);console.log('меню',await H.$$eval('button',l=>l.filter(e=>e.offsetParent).map(e=>e.textContent.slice(0,40)).join(' | ')));
await H.click('button:has-text("Бесконечная война"):visible');await Z(300);if(await H.evaluate(()=>GAME.info.phase)!='map')await btn(H,'Продолжить').catch(e=>console.log(e.message.slice(0,100)));await ph(H,'map');console.log('одному',await st(H));
await b.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
