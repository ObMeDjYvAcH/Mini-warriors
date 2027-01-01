// призраки крупно: стоят, взмах, дым, смерть. Кадры /home/user/t/wv*.jpg
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(700,420,1);
const go=(f,own,foe,n,d=17,at)=>p.evaluate(([own,foe,n,d,at])=>{const G=GAME;G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();for(const [t,x,z] of own){const s=G.mkSquad(0,t,x,z);s.cx=s.x;s.cz=s.z}for(const [t,x,z] of foe){const s=G.mkSquad(1,t,x,z);s.cx=s.x;s.cz=s.z}for(let i=0;i<n;i++)G.step(.033);const s=G.squads.find(s=>s.team)||G.squads[0];G.cam(...(at||[s.cx,s.cz]),d);for(const q of ['#msg','#hud'])document.querySelector(q).style.visibility='hidden'},[own,foe,n,d,at]).then(()=>snap(p,f));
await go('wv1.jpg',[[2,-6,12]],[[38,-8,-2],[39,-2,-2]],25,24,[-5,1]);
await go('wv2.jpg',[[0,-6,6]],[[38,-6,-2]],70,20);
await go('wv3.jpg',[[1,-6,12]],[[39,-6,-7]],50,24);
await go('wv4.jpg',[[1,-6,12]],[[39,-6,-7]],95,20);
await b.close()})()
