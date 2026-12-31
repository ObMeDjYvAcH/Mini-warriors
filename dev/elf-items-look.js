// эльфийские вещи (v62): вкладка «Артефакты» и новое оружие в руках. MANUAL=1 node elf-items-look.js [ширина] [высота] [tab|arms]
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780,W=process.argv[4]||'';(async()=>{const{b,p}=await open(VW,VH,W==='arms'?2:1);
const fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
if(W!=='arms'){await p.evaluate(()=>{GAME.gallery();GAME.showType(8)});for(const id of (process.env.IDS||'eboots,ecloak,eseed,eoak').split(',')){await p.evaluate(id=>GAME.artPick(id),id);await fr(100);await snap(p,`ei${VW}-${id}.jpg`)}
console.log('не влезло:',await p.evaluate(()=>[...document.querySelectorAll('#gT button,#gL button,#gL b')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText).join('|')||'нет'))}
if(W!=='tab'){await p.evaluate(()=>{const G=GAME;G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();window.S=[[29,'ebow'],[30,'eblades'],[31,'eglaive'],[31,'espears'],[32,'eash'],[32,'eoak']].map(([t,a],i)=>{const s=G.mkSquad(0,t,(i%3)*4.6-15,(i/3|0)*5.5-4,0,false,i%3,{t,arts:[a],o:0});s.cx=s.x;s.cz=s.z;s.h=0;return s});});
const pose=(j,nm)=>p.evaluate(j=>{const G=GAME;for(const s of S){s.st=0;s.men.forEach((m,i)=>{m.x=s.x+(i%3-1)*1.15;m.z=s.z+(i/3|0)*1.3;m.h=.15;m.scale=m.k;m.sp=0;m.aim=j?1:0;m.draw=j===1&&s.type===29?.9:0;m.kn=0;m.wd=j===1?1:0;m.jv=j===2?1:0;m.jOut=j===2?1:0;m.atk=j===2?.62:0;m.aN=i;})}document.querySelector('#msg').style.display='none';G.cam(-10,-1,18,0);G.shot()},j).then(()=>p.screenshot({path:`/home/user/t/ei${VW}-${nm}.jpg`,type:'jpeg',quality:88}));
await pose(0,'march');await pose(1,'aim');await pose(2,'hit')}
await b.close()})()
