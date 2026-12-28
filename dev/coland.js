// местность и фланги вдвоём: друг видит листок, дугу и надписи, его приказ ставит отряд в лес
const{pair,snap}=require('./co.js');(async()=>{const{b,H,G}=await pair();const btn=(p,t)=>p.click(`button:has-text("${t}"):visible`),Z=ms=>new Promise(r=>setTimeout(r,ms));
await btn(H,'Играть с другом');await btn(H,'Создать комнату');await H.waitForSelector('.code');const code=await H.textContent('.code');await btn(G,'Играть с другом');await btn(G,'Войти по коду');await G.fill('#net input',code);await G.click('#net button');
for(const p of[H,G])await p.waitForFunction(()=>GAME.info.phase=='map'&&GAME.war.heroes.every(Boolean),0,{polling:100,timeout:40000});
await H.evaluate(()=>{for(let i=0;i<60;i++)GAME.mapTick(.05);const w=GAME.war,c=w.rows[0][2].to[0],q=w.rows[1][c];q.k='coin';q.fac='b';q.map=0;q.w=[[5,0],[7,0]];GAME.warGo(c)});for(const p of[H,G])await p.waitForFunction(()=>GAME.info.phase=='rest',0,{polling:80,timeout:30000});
await G.evaluate(()=>{window.S=new Set();setInterval(()=>{for(const t of GAME.tags)S.add(t.s)},30)});await Z(500);
console.log('лес одинаков',await H.evaluate(()=>GAME.cover.join(''))===await G.evaluate(()=>GAME.cover.join('')));
await G.evaluate(()=>{const s=GAME.squads.find(s=>!s.team&&s.ref.o===1&&s.type==0);window.ID=s.nid;GAME.order(s,4,-3.5)});await Z(6000);
const st=p=>p.evaluate(()=>GAME.squads.filter(s=>!s.team).map(s=>s.type+(s.hid?'скрыт':'виден')+'@'+(s.cx|0)+','+(s.cz|0)).join(' '));console.log('хозяин',await st(H),'\nдруг  ',await st(G));
await G.evaluate(()=>GAME.cam(2,0,75));await snap(G,'g1.jpg');
await H.evaluate(()=>{const G=GAME;for(const s of G.squads)if(!s.team&&s.type>15)for(const m of s.men)m.hp=1e4;const L=G.squads.filter(s=>!s.team&&s.type==0),e=G.mkSquad(1,7,0,8,6,0,0);for(const m of e.men)m.hp=m.hp0=900;[e.cx,e.cz]=[0,8];const d=G.mkSquad(1,7,-6,2,6,0,0);[d.cx,d.cz]=[-6,2];for(const m of d.men)m.hp=m.hp0=900;for(const s of L){for(const m of s.men)m.hp=900;G.orderAttack(s,e)}G.orderAttack(e,L[0]);G.orderAttack(d,L[0])});
await Z(5000);await G.evaluate(()=>{const s=GAME.squads.find(s=>!s.team&&s.ref.o===1&&s.type==0);GAME.select(s);GAME.cam(0,4,55)});await Z(300);await snap(G,'g2.jpg');await Z(6000);
console.log('надписи у друга',await G.evaluate(()=>[...S].join(', ')));console.log('разворот строя, хозяин/друг',await H.evaluate(()=>GAME.squads.filter(s=>s.fr!==undefined).map(s=>s.type+':'+s.fr.toFixed(1)).join(' ')),'/',await G.evaluate(()=>GAME.squads.filter(s=>s.fr!==undefined).map(s=>s.type+':'+s.fr.toFixed(1)).join(' ')));
await b.close();process.exit(0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
