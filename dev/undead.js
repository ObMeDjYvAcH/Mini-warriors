const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
const run=(bot,lv,n)=>p.evaluate(([bot,lv,n])=>{const G=GAME,out=[];for(let g=0;g<n;g++){G.tryOut('u');for(let i=0;i<5;i++)G.lvl[i]=lv;G.start();let maxS=0,maxM=0,maxOwn=0,nan=0,i=0,tele=0,pos=null,jump=0,t0=G.T,waves=[],lw=0;
for(;i<30000&&G.info.phase!=='over';i++){if(G.info.phase==='rest'&&i%30===0)document.querySelector('#go').click();G.step(.033);
const li=G.squads.find(s=>s.type===15);if(li){if(pos&&pos[0]===li.id&&Math.hypot(pos[1]-li.x,pos[2]-li.z)>5)tele++;pos=[li.id,li.x,li.z]}
maxOwn=Math.max(maxOwn,G.squads.reduce((a,s)=>a+(s.own?s.men.length:0),0));maxM=Math.max(maxM,G.men.length);if(G.men.some(m=>!isFinite(m.x+m.z+m.hp)))nan++;
if(G.info.wave!==lw){waves.push((G.T-t0).toFixed(0));lw=G.info.wave}
if(bot&&i%45===0&&G.info.phase==='fight'){const own=G.squads.filter(s=>!s.team&&s.cx!==undefined),foe=G.squads.filter(s=>s.team&&s.cx!==undefined),near=(s,L)=>L.map(f=>[Math.hypot(f.cx-s.cx,f.cz-s.cz),f]).sort((a,b)=>a[0]-b[0])[0];
for(const s of own){const q=near(s,foe);if(!q)continue;if(li&&(s.type===2||s.type===0)&&q[0]>9)G.orderAttack(s,li);else if(q[0]<14&&![1,4].includes(s.type))G.orderAttack(s,q[1]);else if(li&&foe.length===1)G.orderAttack(s,li)}}}
out.push(`${bot?'бот':'стоят'} ур${lv+1}: волна ${G.info.wave}/4 [${waves}] ${(G.T-t0).toFixed(0)}c, своих ${G.men.filter(m=>!m.team).length}, макс людей ${maxM}, скелетов лича ${maxOwn}, переносов ${tele}, nan ${nan}, ${JSON.stringify(G.info.stats)}, врагов ${G.men.filter(m=>m.team).length}`)}return out.join('\n')},[bot,lv,n]);
console.log(await run(0,0,2));console.log(await run(1,0,3));console.log(await run(1,1,2));
await p.waitForTimeout(1600);await p.screenshot({path:'/home/user/t/end.jpg'});
await b.close()})()
