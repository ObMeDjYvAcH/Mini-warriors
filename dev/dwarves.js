// гномы: смотр, кнопки, стена, руна, картинки. dwarves.js [ширина] [высота]
const {open,snap}=require('./run.js');const VW=+process.argv[2]||390,VH=+process.argv[3]||780;(async()=>{const{b,p}=await open(VW,VH,1);p.setDefaultTimeout(6000);let bad=0;
const ok=(n,x,i='')=>{if(!x)bad++;console.log(x?'ok ':'BAD',n,i)},fr=n=>p.evaluate(n=>{for(let i=0;i<n;i++)GAME.tick(.033)},n);
await p.evaluate(()=>{GAME.gallery();GAME.showType(9)});await fr(60);await snap(p,`d${VW}-0.jpg`);
await p.evaluate(()=>{GAME.tryOut(true)});await fr(5);
ok('войско',await p.evaluate(()=>GAME.squads.map(s=>s.type).join()==='19,20,19,21,22,16'));
const S='GAME.squads.find(s=>s.type===19)';await p.evaluate(`{const s=${S};GAME.cam(s.x,s.z-2,38)}`);
await p.tap('#cards button:has(.sg):not(.hr)');await fr(4);const B=await p.$$eval('#abl button',l=>l.map(e=>{const r=e.getBoundingClientRect();return[e.innerText.trim(),r.left|0,r.right|0,r.top|0]}));ok('четыре кнопки на экране',B.length===4&&B.every(q=>q[1]>=0&&q[2]<=VW),JSON.stringify(B));
await snap(p,`d${VW}-1.jpg`);const id=await p.evaluate(()=>GAME.info.sel.id);await p.tap('#abl button:nth-child(1)');await p.evaluate(()=>{for(let i=0;i<60;i++)GAME.step(.033)});await fr(4);
ok('стена сомкнулась',await p.evaluate(id=>GAME.squads.find(s=>s.id===id).wall===1,id));await p.tap('#abl button:nth-child(2)');await p.evaluate(()=>{for(let i=0;i<25;i++)GAME.step(.033)});await fr(3);ok('руна горит',await p.evaluate(id=>{const s=GAME.squads.find(s=>s.id===id);return s.runeT>0&&s.runeCd>30&&GAME.squads.filter(o=>o.type===20||o.type===21).every(o=>o.runeCd>5)},id));
await snap(p,`d${VW}-2.jpg`);
if(VW<500){await p.evaluate(()=>{GAME.gallery();GAME.galD=20;GAME.showType(9)});await fr(2);await p.evaluate(()=>{for(const i of [19,20])GAME.lvl[i]=1;GAME.tryOut(true);GAME.clearAll();document.querySelector('#go').click();const G=GAME,x=0,z=16,s=G.mkSquad(0,19,x,z,0,false,2),h=G.mkSquad(0,20,x+9,z,0,false,2),f=[G.mkSquad(1,5,x,z-13,0,false,0),G.mkSquad(1,0,x+9,z-13,0,false,0)];for(const q of [s,h,...f]){q.cx=q.x;q.cz=q.z}G.dwarfUse(s,'wall');for(let i=0;i<125;i++)G.step(.033);G.dwarfUse(h,'rune');for(let i=0;i<20;i++)G.step(.033);G.cam(x+4,z-1,44);window.S=s});await snap(p,'d-fight.jpg');
console.log(await p.evaluate(()=>[S.wall,S.bend,S.men.length,GAME.men.filter(m=>m.team).length].join()))}
console.log(bad?'ПЛОХО '+bad:'всё хорошо');await b.close()})()
