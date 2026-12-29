// огненный шар по полным отрядам разных видов и уровней: сколько выжило и с каким здоровьем. MANUAL=1 node mage-kill.js
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
await p.evaluate(()=>{GAME.gallery();GAME.galH=3;GAME.tryOut('u');GAME.tick(.03);document.querySelector('#go').click();for(let i=0;i<300&&!GAME.squads.some(s=>s.team);i++)GAME.step(.033);window.S=GAME.squads.find(s=>s.type==27)});
for(const ml of[0,1,2])console.log('маг',ml+1,await p.evaluate(ml=>{S.lv=ml;S.L=GAME.LV[27][ml];const m=S.men[0];m.lv=ml;m.L=S.L;const out=[];
for(const[t,lv,buf]of[[12,0],[6,0],[1,0],[1,1],[1,2],[4,1],[1,0,1],[13,0],[11,0],[5,0],[8,0]]){for(const s of GAME.squads.slice())if(s!==S){for(const e of s.men)GAME.men.splice(GAME.men.indexOf(e),1);GAME.squads.splice(GAME.squads.indexOf(s),1)}
const e=GAME.mkSquad(1,t,m.x+1,m.z-10,0,false,lv);[e.cx,e.cz]=[e.x,e.z];const n=e.men.length,all=e.men.slice();if(buf)e.mor=1e9;S.abl=0;S.shot=99;m.cast=0;GAME.zones.length=0;GAME.cast(S,e.x,e.z);const P=all.map(q=>[q.x,q.z]);for(let i=0;i<60&&!(GAME.zones[0]&&GAME.zones[0].n);i++){all.forEach((q,j)=>{if(q.hp>0){[q.x,q.z]=P[j]}});e.speed=0;S.shot=99;GAME.step(.033)}
out.push(GAME.UNIT[t].name+' '+(lv+1)+(buf?' усил.':'')+': '+e.men.length+'/'+n+(e.men[0]?' по '+(e.men.reduce((a,q)=>a+q.hp/q.hp0,0)/e.men.length*100).toFixed(0)+'%':''))}return '\n  '+out.join('\n  ')},ml));
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
