const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(200,200,1);const [A,B,MAXW,SM,CO,H1=0,H2=0]=process.argv.slice(2).map(Number);const t0=Date.now(),RES=[];
await p.evaluate(()=>{const st=window.setTimeout;window.setTimeout=(f,t)=>st(f,0);
window.BOT=()=>{for(const s of GAME.squads.filter(s=>!s.team)){const rg=GAME.UNIT[s.type].ranged;const near=GAME.squads.filter(f=>f.team&&f.cx!==undefined&&(rg||Math.hypot(f.cx-s.x,f.cz-s.z)<26||f.house&&f.mode=='idle'||f.type==15)).sort((a,b)=>Math.hypot(a.cx-s.x,a.cz-s.z)-Math.hypot(b.cx-s.x,b.cz-s.z))[0];if(near&&s.foe!==near&&(!rg||near.cz>-14||near.mode=='idle'))GAME.orderAttack(s,near)}
if(GAME.HERO)for(const s of GAME.squads.filter(s=>!s.team&&s.type>15&&!(s.abl>0)&&!s.dash)){const m=s.men[0],far=s.type==16?13:26,E=GAME.men.filter(e=>e.team&&Math.hypot(e.x-m.x,e.z-m.z)<far);
if(s.type==18){const L=GAME.men.filter(e=>!e.team&&e.hp<e.hp0*.6&&Math.hypot(e.x-m.x,e.z-m.z)<10),q=GAME.squads.find(q=>!q.team&&q.type<16&&q.men.length<5&&q.cx!==undefined&&Math.hypot(q.cx-m.x,q.cz-m.z)<11);if(q&&E.length)GAME.cast(s,q.cx,q.cz);else if(L.length>3)GAME.cast(s,L[0].x,L[0].z);continue}
let best=null,bn=E.some(e=>e.giant)?1:3;for(const e of E){let n=0;for(const f of E)if(s.type==16?(()=>{const d=Math.hypot(e.x-m.x,e.z-m.z)||1,q=(f.x-m.x)*(e.z-m.z)/d-(f.z-m.z)*(e.x-m.x)/d;return Math.abs(q)<1.7&&(f.x-m.x)*(e.x-m.x)+(f.z-m.z)*(e.z-m.z)>0})():Math.hypot(f.x-e.x,f.z-e.z)<3.4)n+=f.giant?4:1;if(n>bn){bn=n;best=e}}if(best){const k=s.type==16?1.3:1;GAME.cast(s,m.x+(best.x-m.x)*k,m.z+(best.z-m.z)*k)}}}});
for(let g=0;g<20&&Date.now()-t0<(+process.env.MS||95000);g++){await p.evaluate(([a,b,c])=>GAME.newWar([a,b],!!c),[A,B,CO]);if(H1)await p.evaluate(([a,b])=>{GAME.hero(0,a);if(b)GAME.hero(1,b)},[H1,CO?H2:0]);let log=[];
for(;;){const r=await p.evaluate(async smart=>{const w=GAME.war,W=GAME.WAR,U=GAME.UNIT,LV=a=>a.o?w.lvl2:w.lvl,pk=a=>a.o?'p2':'pts';
 for(const a of w.army)if(a.dead&&w.coins>=W.buy(w.row)){w.coins-=W.buy(w.row);a.dead=false}
 const camp=w.rows[w.row][w.col].k=='train',left=w.army.some(a=>!a.dead&&LV(a)[a.t]<2);
 if(camp)for(const a of (w.heroes||[]).filter(Boolean)){const l=LV(a);if(l[a.t]<2){if(W.heroUp){if(w.coins>=W.heroUp[l[a.t]]){w.coins-=W.heroUp[l[a.t]];l[a.t]++}}else if(w[pk(a)]>=W.up[l[a.t]]){w[pk(a)]-=W.up[l[a.t]];l[a.t]++}}}
 while(camp&&left&&w.coins>=W.point+(w.army.some(a=>a.dead)?99:9)){w.coins-=W.point;w.pts++}
 if(camp)for(const a of w.army)if(!a.dead&&LV(a)[a.t]<2&&w[pk(a)]>=W.up[LV(a)[a.t]]){w[pk(a)]-=W.up[LV(a)[a.t]];LV(a)[a.t]++}
 if(w.open)for(const o of w.co?[0,1]:[0]){const l=[2,3,4].filter(t=>!w.open[o].includes(t));if(l.length)GAME.warAct(o,{k:'open',v:l[Math.random()*l.length|0]})}
 for(const a of w.army)for(const id of [...w.bag].sort((x,y)=>GAME.ARTS[y].rar-GAME.ARTS[x].rar))if(!a.dead&&(GAME.fits?GAME.fits(a,id):a.arts.length<2&&!a.arts.includes(id)&&(GAME.ARTS[id].for===undefined||GAME.ARTS[id].for===a.t))){a.arts.push(...w.bag.splice(w.bag.indexOf(id),1))}
 const opt=[...w.rows[w.row][w.col].to];const pr={gold:4,elder:4,forge:3,boss:9,squad:5,swap:w.open&&w.open[0].length>2&&w.army.some(a=>a.t<2)?5:w.open?.5:2.5,skill:3,train:left&&w.pts?6:0,art:2,coin:w.army.some(a=>a.dead)?4:1};opt.sort((x,y)=>(pr[w.rows[w.row+1][y].k]+Math.random()*2)-(pr[w.rows[w.row+1][x].k]+Math.random()*2));const c=opt[0],k=w.rows[w.row+1][c];GAME.warGo(c);if(!GAME.march)return{out:'NOMARCH',end:1};for(let i=0;i<400&&GAME.march;i++)GAME.mapTick(.05);
 while(GAME.info.phase=='map')await new Promise(r=>setTimeout(r,5));let t=0,o=0,mx=0,ms=0;const T0=performance.now();
 for(;t<600&&GAME.info.phase!='over';t+=.033){if((o-=.033)<0){o=1.5;if(smart)BOT();mx=Math.max(mx,GAME.men.length)}GAME.step(.033)}
 const st=GAME.info.phase!='over'?'TIMEOUT '+GAME.squads.filter(s=>s.team).map(s=>[s.type,s.mode,s.x|0,s.z|0]).join(';'):'';const own=GAME.squads.filter(s=>!s.team).length;
 const out=`${w.row}${k.k[0]}${k.fac}${k.map}:${k.ws?k.ws.map(x=>x.length).join('+'):k.w.length}→${w.army.filter(a=>!a.dead).length}/${w.army.length} ${t|0}s m${mx} h${GAME.info.houses}${st}`;
 if(!own||st)return {out,end:1};for(let i=0;i<400&&GAME.info.phase!='map';i++){await new Promise(r=>setTimeout(r,5));const q=document.querySelector('#pick');if(!q.hidden){const l=[...q.querySelectorAll('.pick button')].filter(x=>!/Назад|Ничего/.test(x.textContent));const tk=q.querySelector('.take');if(tk){q.querySelector('.lc').click();tk.click()}else if(l.length)l[k.k=='swap'?Math.random()*l.length|0:0].click()}}
 return {out:out+(k.ws?' won'+w.won:''),c:w.coins,p:w.pts,ph:GAME.info.phase}},SM);
 log.push(r.out+(r.c!==undefined?` ${r.c}м`:''));if(r.end||log.length>=MAXW||Date.now()-t0>100000)break}
RES.push(log.length);console.log(log.length,'|',log.join(' | '))}
console.log('ВОЛНЫ',RES.sort((a,b)=>a-b).join(' '));await b.close()})()
