// герой в походе: выбор, бой, ранение, уровень в лагере, старое сохранение
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);p.setDefaultTimeout(8000);
const ms=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.mapTick(.033);GAME.mapShot()},n);const S=async n=>{await ms(45);await p.screenshot({path:n+'.jpg',type:'jpeg',quality:85})};
const win=low=>p.evaluate(low=>{for(let i=0;i<9000&&GAME.info.phase!='over';i++){if(i==200&&low){const h=GAME.squads.find(s=>s.type>15);if(h)GAME.hurt(h.men[0],9999,0,1)}GAME.step(.033);for(const s of GAME.squads)if(s.team)for(const m of s.men)m.hp=Math.min(m.hp,.1);else for(const m of s.men)m.hp=m.hp0;const e=GAME.squads.find(s=>s.team);if(i%60==0&&e&&e.cx!==undefined)for(const s of GAME.squads)if(!s.team&&s.foe!==e)GAME.orderAttack(s,e)}return GAME.info.phase},low);
const go=async k=>{await p.evaluate(k=>{const w=GAME.war,c=w.rows[w.row][w.col].to[0];if(k)w.rows[w.row+1][c].k=k;GAME.warGo(c);for(let i=0;i<400&&GAME.march;i++)GAME.mapTick(.05)},k);await p.waitForFunction(()=>GAME.info.phase=='rest',0,{polling:50})};
await p.click('#warB');await p.click('#pick button:nth-child(3)');await p.click('#pick button:nth-child(2)');await p.waitForSelector('#pick:not([hidden]) h2:has-text("Герой")');await S('w1');
await p.click('#pick .pick button:nth-child(1)');await S('w2');console.log(await p.evaluate(()=>JSON.stringify(GAME.war.heroes)));
await p.click('#wA button.hr');await S('w3');await p.click('[data-a=ok]');
await go('train');console.log(await p.evaluate(()=>GAME.squads.map(s=>s.type+'x'+s.men.length)+''));
console.log(await win(true),await p.evaluate(()=>JSON.stringify(GAME.war.heroes)));await p.waitForSelector('#pick:not([hidden]) .pick button');await S('w4');await p.click('#pick .pick button');await p.waitForFunction(()=>GAME.info.phase=='map',0,{polling:50});await S('w5');
await p.evaluate(()=>{GAME.war.pts=3;GAME.openMap()});await S('w5');if(await p.isVisible('[data-a=ok]'))await p.click('[data-a=ok]');await p.click('#wA button.hr');await S('w6');await p.click('[data-a=up]');await p.click('[data-a=ok]');console.log(await p.evaluate(()=>JSON.stringify([GAME.war.heroes,GAME.war.lvl,GAME.war.pts])));
await p.evaluate(()=>{const w=GAME.war;while(w.army.length<6)w.army.push({t:w.army.length%5,arts:['ring'],dead:false,o:0});GAME.openMap()});await S('w7');
await go();console.log('half',await p.evaluate(()=>GAME.squads.filter(s=>s.type>15).map(s=>s.lv+' '+s.men[0].hp+'/'+s.men[0].hp0)+''));await p.evaluate(()=>{for(let i=0;i<30;i++)GAME.tick(.033)});await snap(p,'w8.jpg');
// перезагрузка
await p.reload();await p.click('#warB');if(await p.isVisible('#pick'))await p.click('#pick button');await ms(5);console.log('reload',await p.evaluate(()=>JSON.stringify(GAME.war.heroes)+GAME.info.phase));
// старое сохранение v15
await p.evaluate(()=>{const w=JSON.parse(localStorage.getItem('vil-war'));delete w.heroes;w.lvl=w.lvl.slice(0,16);localStorage.setItem('vil-war',JSON.stringify(w))});await p.reload();await p.click('#warB');if(!await p.evaluate(()=>/Герой/.test(document.querySelector('#pick h2').textContent)))await p.click('#pick button');await p.waitForSelector('#pick:not([hidden]) h2:has-text("Герой")');await p.click('#pick .pick button:nth-child(3)');await S('w9');console.log('old',await p.evaluate(()=>JSON.stringify([GAME.war.heroes,GAME.war.lvl])));
await go('art');console.log(await p.evaluate(()=>{for(let i=0;i<9000&&GAME.info.phase!='over';i++){GAME.step(.033);if(GAME.info.phase=='fight')for(const s of GAME.squads.slice())if(!s.team)for(const m of s.men.slice())GAME.hurt(m,9999,0,1)}return GAME.info.phase}));await p.waitForSelector('#end:not([hidden])');console.log('end ok');
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
