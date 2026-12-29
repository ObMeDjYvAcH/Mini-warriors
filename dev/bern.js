// Бернар (v44): урон и радиус круга по уровням, широкая аура III, кадры. MANUAL=1
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(600,440,2);const ok=(n,v,x='')=>console.log(v?'ok ':'BAD',n,x);
for(const lv of[0,1,2]){const r=await p.evaluate(lv=>{GAME.galH=2;GAME.tryOut('b');GAME.lvl[18]=lv;GAME.start();document.querySelector('#go').click();for(let i=0;i<400;i++)GAME.step(.033);
 const S=GAME.squads.find(s=>s.type===18),M=S.men[0],H=GAME.HERO[2],R=H.area[lv];M.x=S.x=0;M.z=S.z=0;S.abl=0;const put=(s,x,z)=>{s.x=s.cx=x;s.z=s.cz=z;s.path=[];s.dest=null;s.foe=null;s.men.forEach((m,i)=>{m.x=x+(i%3-1)*.5;m.z=z+(i/3|0)*.5})};
 const F=GAME.squads.filter(s=>s.team),O=GAME.squads.filter(s=>!s.team&&s!==S);for(const s of O)put(s,40,45);for(const s of F)put(s,-40,-45);
 // замер без драки: шагаем только круги, цель у края и сразу за краем
 GAME.cast(S,0,-5);const z=GAME.zones[0],[A,B]=[F[0].men[0],F[1].men[0]],a=O[0].men[0];A.x=z.x+R-.2;A.z=z.z;B.x=z.x+R+.4;B.z=z.z;A.hp=A.hp0=B.hp=B.hp0=500;a.x=z.x;a.z=z.z;a.hp=1;a.hp0=500;
 for(let i=0;i<300;i++)GAME.stepZones(.033);const o={R,in:+(500-A.hp).toFixed(1),out:500-B.hp,own:a.hp-1|0,left:GAME.zones.length};
 A.hp=3;A.arm=9;S.abl=0;GAME.cast(S,0,-5);A.x=GAME.zones[0].x;A.z=GAME.zones[0].z;const k=GAME.men.length;for(let i=0;i<300;i++)GAME.stepZones(.033);o.dies=!GAME.men.includes(A);
 // аура
 a.hp=100;a.x=H.aura-.2;a.z=0;M.x=M.z=0;const c=O[1].men[0];c.hp0=500;c.hp=100;c.x=H.aura+.3;c.z=0;for(let i=0;i<60;i++)GAME.stepAura(.033);o.aura=[+(a.hp-100).toFixed(1),+(c.hp-100).toFixed(1)];return o},lv);
 ok('ур '+(lv+1),r.in>10&&r.out===0&&r.own>30&&!r.left&&r.dies&&(lv<2?r.aura[0]===0:r.aura[0]>2)&&r.aura[1]===0,JSON.stringify(r));
 if(lv!==1){await p.evaluate(()=>{const S=GAME.squads.find(s=>s.type===18),M=S.men[0],F=GAME.squads.filter(s=>s.team),O=GAME.squads.filter(s=>!s.team&&s!==S);const put=(s,x,z)=>{s.x=s.cx=x;s.z=s.cz=z;s.men.forEach((m,i)=>{m.x=x+(i%3-1)*.8;m.z=z+(i/3|0)*.8})};M.x=S.x=0;M.z=S.z=3;put(O[0],-1.5,-1);put(O[1],2,-1);put(F[0],-1.5,-4);put(F[1],2,-4);for(const f of F)for(const m of f.men)m.hp=m.hp0;S.abl=0;GAME.cast(S,0,-2);for(let i=0;i<50;i++)GAME.step(.033);GAME.cam(0,-1,26)});await snap(p,'bern'+lv+'.jpg')}}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)})
