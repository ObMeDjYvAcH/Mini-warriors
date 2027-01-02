// обучение, нештатные случаи: промах рывком, гибель отрядов, пауза, заново, поражение, враги убиты без рывка. MANUAL=1 node tutor-edge.js
const{open}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);let bad=0;const ok=(n,x,i='')=>{if(!x)bad++;console.log(x?'ok ':'BAD',n,x?'':JSON.stringify(i))},ev=(f,a)=>p.evaluate(f,a),run=n=>ev(n=>{for(let k=0;k<n;k++)GAME.tick(.033)},n);
const T=()=>ev(()=>({i:GAME.tut&&GAME.tut.i,t:document.querySelector('#tut').hidden?'':document.querySelector('#tut').textContent,ph:GAME.info.phase}));
await ev(()=>GAME.tutStart(1));await run(10);
await ev(()=>{const s=GAME.squads.find(s=>s.type===16);GAME.cast(s,s.x+12,s.z+3)});await run(60);let q=await T();ok('промах: просит ещё раз',q.i===0&&/Мимо/.test(q.t),q);
await ev(()=>{for(const m of GAME.men.slice())if(m.team)GAME.hurt(m,1e4,0,0,0)});await run(20);q=await T();ok('убиты без рывка: пришли новые, шаг прежний',q.i===0&&await ev(()=>GAME.squads.some(s=>s.team&&s.men.length)),q);
await ev(()=>{for(const m of GAME.men.slice())if(!m.team)GAME.hurt(m,1e4,0,0,0)});await run(20);ok('павшие вернулись',await ev(()=>GAME.squads.filter(s=>!s.team&&s.men.length).length)===3,await T());
await p.click('#pz');await run(1);ok('пауза прячет строку',!(await T()).t);await p.click('#again1');await run(5);q=await T();ok('заново',q.i===0&&q.ph==='fight',q);
await p.click('#pz');await p.click('#pm');q=await T();ok('в меню',q.i===null&&q.ph==='menu'&&!q.t,q);
await ev(()=>GAME.tutStart(2));await run(5);ok('урок 3: знаки двух сторон',await ev(()=>document.querySelectorAll('#inc button').length)===2);await p.click('#go');await run(20);await ev(()=>{for(const m of GAME.men.slice())if(!m.team)GAME.hurt(m,1e4,0,0,0)});await run(10);await p.waitForSelector('#end:not([hidden])');
ok('поражение',/Поражение/.test(await p.textContent('#eT'))&&await ev(()=>localStorage.getItem('vil-tut'))===null);await p.click('#again2');await run(5);q=await T();ok('ещё раз',q.i===0&&q.ph==='rest',q);
await p.click('#pz');await p.click('#pm');
// игрок ничего не нажимает: никто из своих не бьёт, враги целы, урок не проходится сам
for(const[l,i]of[[0,4],[0,5],[1,0],[1,1],[1,6],[2,0]]){await ev(([l,i])=>{GAME.tutStart(l);for(let k=0;k<6;k++)GAME.tick(.033);if(l<2){const t=GAME.tut;t.got='firearr';while(t.i<i&&GAME.tutNext)GAME.tutNext()}},[l,i]);await ev(()=>{document.querySelector('#pick').hidden=true;GAME.paused=false});if(l===2)await p.click('#go');
const r=await ev(()=>{const n=()=>GAME.men.filter(m=>m.team).length;let top=0;for(let k=0;k<1400;k++){GAME.tick(.033);top=Math.max(top,n())}return{top,now:n(),kills:GAME.stats.kills,own:GAME.stats.lost,i:GAME.tut.i,ph:GAME.info.phase}});ok(`без игрока 46 с, урок ${l+1} шаг ${i}: никто не нападает`,r.top>0&&r.now===r.top&&!r.kills&&!r.own&&r.ph!=='over',r)}
await ev(()=>document.querySelector('#pm').click());ok('обычный смотр цел',await ev(()=>{document.querySelector('#units').click();return GAME.info.phase==='gallery'}));
console.log(bad?'ОШИБОК '+bad:'ВСЁ ХОРОШО');await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)});
