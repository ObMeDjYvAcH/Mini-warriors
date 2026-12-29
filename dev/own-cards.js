// вдвоём у каждого внизу только своё войско: на карте похода и в бою; отключился друг — его отряды видны хозяину. NORTC=1, рядом broker.js
const{pair,snap}=require('./co.js');(async()=>{const{b,H,G,mk}=await pair(+process.argv[2]||390,+process.argv[3]||780);const Z=ms=>new Promise(r=>setTimeout(r,ms)),btn=(p,t)=>p.click(`button:has-text("${t}"):visible`),ph=(p,x)=>p.waitForFunction(x=>GAME.info.phase==x,x,{polling:80,timeout:30000});
const join=async(p,code)=>{await btn(p,'Играть с другом');await btn(p,'Войти по коду');await p.fill('#net input',code);await p.click('#net button')};
await btn(H,'Играть с другом');await btn(H,'Создать комнату');await H.waitForSelector('.code');const code=await H.textContent('.code');await join(G,code);await ph(H,'map');await ph(G,'map');
await Promise.all([H,G].map(p=>p.waitForFunction(()=>GAME.war.heroes[0]&&GAME.war.heroes[1],0,{polling:80})));
await H.evaluate(()=>{const w=GAME.war;w.army.push({t:2,arts:['mace','dshield'],dead:false,o:0},{t:4,arts:[],dead:false,o:1});GAME.openMap()});await Z(900);
const st=(p,q)=>p.$$eval(q+' button',l=>l.map(e=>(e.classList.contains('al')?'ДРУГ ':'')+e.getAttribute('aria-label')).join(' | '));let bad=0;const T=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok ':'НЕТ',n,x)};
for(const[n,p]of[['хозяин',H],['друг',G]]){const x=await st(p,'#wA');T('карта '+n,!x.includes('ДРУГ')&&x.split('|').length==4,x)}
await snap(H,'own1.jpg');await snap(G,'own2.jpg');
await G.click('#wA button:nth-child(4)');T('карточка у друга его',!(await G.textContent('#sqd')).includes('Отряд друга'),(await G.textContent('#sqd h2')));await G.click('#sqd [data-a=ok]');
await H.evaluate(()=>{const w=GAME.war;GAME.warGo(w.rows[w.row][w.col].to[0])});await ph(H,'rest');await ph(G,'rest');await Z(800);
for(const[n,p]of[['хозяин',H],['друг',G]]){const x=await st(p,'#cards');T('бой '+n,!x.includes('ДРУГ')&&x.split('|').length==4,x)}
await snap(H,'own3.jpg');await snap(G,'own4.jpg');
await H.evaluate(()=>GAME.openMap());await ph(G,'map');await G.close();await H.waitForFunction(()=>!GAME.net.on,0,{polling:100});await Z(300);let x=await st(H,'#wA');T('друг вышел: у хозяина все',x.split('|').length==8,x);
const G2=await mk('G2');await join(G2,code);await ph(G2,'map');await Z(900);x=await st(H,'#wA');T('друг вернулся: снова свои',x.split('|').length==4,x);x=await st(G2,'#wA');T('у вернувшегося свои',x.split('|').length==4,x);
await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,700));process.exit(1)})
