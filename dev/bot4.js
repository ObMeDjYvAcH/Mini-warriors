const {open}=require('./run.js');(async()=>{const m=Math.min(1,+process.argv[2]);const{b,p}=await open(200,200,1);
const setups=[[[[0,0,0],[0,1]]],[[[1,0,0],[0,1,0]],[[0,0,1],[0,1,2]],[[0,1,0],[0,1,1]]],[[[0,0,0],[0,1,2],{men:1}],[[2,2,2],[0,1,2]],[[0,0,0],[0,1,2]]]][+process.argv[2]];
for(const [lv,ro,u={}] of setups){let out=[];for(const mode of ['none','def','def','def']){
out.push(await p.evaluate(([m,u,ro,mode,lv])=>{GAME.jump(m,u,ro,lv);let t=0,o=0,far=0;const cs=[];for(;t<420&&GAME.info.phase!='over';t+=.033){
 if(mode=='def'&&(o-=.033)<0){o=1.5;for(const s of GAME.squads.filter(s=>!s.team)){const near=GAME.squads.filter(f=>f.team&&f.cx!==undefined&&((s.type==1||s.type==4)?1:Math.hypot(f.cx-s.x,f.cz-s.z)<26||f.house&&f.mode=='idle')).sort((a,b)=>Math.hypot(a.cx-s.x,a.cz-s.z)-Math.hypot(b.cx-s.x,b.cz-s.z))[0];if(near&&s.foe!==near&&((s.type!=1&&s.type!=4)||near.cz>0||near.mode=='idle'))GAME.orderAttack(s,near)}}
 GAME.step(.033);}
 const i=GAME.info;const own=GAME.squads.filter(s=>!s.team).length,en=GAME.squads.filter(s=>s.team);
 return (i.phase=='over'?(own&&i.houses&&!en.length?'WIN':'lose'):'TIMEOUT '+JSON.stringify(en.map(s=>[s.type,s.mode,s.cx|0,s.cz|0,s.x|0,s.z|0,s.men.length])))+` w${i.wave} h${i.houses} own${own} -${i.stats.lost} ${t|0}s`},[m,u,ro,mode,lv]));}
console.log(m,JSON.stringify([lv,u]),ro.join(''),out.join(' | '));}
await b.close()})()
