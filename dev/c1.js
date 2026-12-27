const{pair,snap}=require('./co.js');(async()=>{const{b,H,G}=await pair();const btn=(p,t)=>p.click(`button:has-text("${t}"):visible`);
await snap(H,'n1.jpg');await btn(H,'Играть с другом');await snap(H,'n2.jpg');await btn(H,'Создать комнату');await H.waitForSelector('.code');const code=await H.textContent('.code');console.log('code',code);await snap(H,'n3.jpg');
await btn(G,'Играть с другом');await btn(G,'Войти по коду');await G.fill('#net input',code);await snap(G,'n4.jpg');const t0=Date.now();await G.click('#net button');
for(const p of[H,G])await p.waitForFunction(()=>GAME.info.phase=='map',0,{polling:100,timeout:40000});console.log('on map',Date.now()-t0,'ms');
await new Promise(r=>setTimeout(r,2500));const cs=await G.$$('#wB .pn.can');console.log('guest pins',cs.length);await cs[cs.length-1].click();await new Promise(r=>setTimeout(r,700));console.log('hint',await H.evaluate(()=>GAME.wHint));await snap(H,'n5.jpg');
await H.click('#wB .pn.can');await new Promise(r=>setTimeout(r,500));await snap(G,'n6.jpg');await H.click('#wI button');
for(const p of[H,G])await p.waitForFunction(()=>GAME.info.phase=='rest',0,{polling:100});await new Promise(r=>setTimeout(r,1500));
const st=()=>Promise.all([H,G].map(p=>p.evaluate(()=>[GAME.info.phase,GAME.info.wave,GAME.squads.map(s=>`${s.nid}:${s.team}${s.ref&&s.ref.o||0} t${s.type}x${s.men.length}@${s.x.toFixed(1)},${s.z.toFixed(1)}`).join(' ')].join('|'))));console.log(...(await st()).map(x=>'\n'+x));
await snap(H,'n7.jpg');await snap(G,'n8.jpg');
await G.evaluate(()=>{const s=GAME.squads.find(s=>s.ref.o);window.S=s.nid;GAME.order(s,-20,-2)});await new Promise(r=>setTimeout(r,4000));console.log('after order',...(await st()).map(x=>'\n'+x));
await btn(G,'В бой');await new Promise(r=>setTimeout(r,500));console.log('host go:',await H.textContent('#go'),'guest go:',await G.textContent('#go'));await H.click('#go');
await H.waitForFunction(()=>GAME.squads.some(s=>s.team&&s.cz>-32),0,{polling:200,timeout:40000});await G.evaluate(()=>{const s=GAME.squads.find(s=>s.ref.o&&s.type==1),f=GAME.squads.find(s=>s.team);GAME.orderAttack(s,f)});await new Promise(r=>setTimeout(r,5000));
await snap(H,'n9.jpg');await snap(G,'na.jpg');console.log(...(await st()).map(x=>'\n'+x));
console.log('pack',await H.evaluate(()=>GAME.pack().length),'arrows',await H.evaluate(()=>GAME.arrows.length),await G.evaluate(()=>GAME.arrows.length));
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
