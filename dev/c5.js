const{pair,snap}=require('./co.js');(async()=>{const{b,H,G}=await pair(360,640);const Z=ms=>new Promise(r=>setTimeout(r,ms)),btn=(p,t)=>p.click(`button:has-text("${t}"):visible`);const ph=(p,x)=>p.waitForFunction(x=>GAME.info.phase==x,x,{polling:80,timeout:30000});
await btn(H,'Играть с другом');await btn(H,'Создать комнату');await H.waitForSelector('.code');const code=await H.textContent('.code');await snap(H,'v1.jpg');
await G.evaluate(c=>{location.hash='#'+c},code);await G.waitForSelector('text=Тебя зовут');await snap(G,'v2.jpg');await btn(G,'Войти');await ph(H,'map');await ph(G,'map');await Z(1500);
const S=async t=>console.log(t,...await Promise.all([H,G].map(p=>p.evaluate(()=>JSON.stringify({slow:GAME.net.ch.slow,on:GAME.net.on,age:Date.now()-GAME.net.seen,sq:GAME.squads.length})))));await S('map');
await H.evaluate(()=>{const w=GAME.war;GAME.warGo(w.rows[w.row][w.col].to[0])});await ph(H,'rest');await ph(G,'rest');await S('direct');
for(const p of[H,G])await p.evaluate(()=>{window.CUT=true});let mx=0;for(let i=0;i<40;i++){await Z(150);mx=Math.max(mx,await G.evaluate(()=>Date.now()-GAME.net.seen))}await S('cut, longest silence '+mx);
const pos=()=>H.evaluate(()=>{const s=GAME.squads.find(s=>s.ref&&s.ref.o);return s.x.toFixed(1)+','+s.z.toFixed(1)});const a=await pos();await G.evaluate(()=>GAME.order(GAME.squads.find(s=>s.ref.o),-20,-2));await Z(2500);console.log('order by relay',a,'->',await pos());
for(const p of[H,G])await p.evaluate(()=>{window.CUT=false});await Z(5000);await S('rtc again');
await G.evaluate(()=>GAME.net.ch.wake());await Z(5000);await S('after wake');await H.evaluate(()=>GAME.net.ch.wake());await Z(6000);await S('host wake');
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
