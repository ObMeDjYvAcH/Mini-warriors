// правила удачи эльфов: листья, метка, проскок, взмах, шаг назад, потеря листьев. elf-rules.js
const {open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
console.log(await p.evaluate(()=>{const G=GAME,o=[];
const set=(t,e,d,x=-6,z=0)=>{G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();const s=G.mkSquad(0,t,x,z,0,false,0),f=G.mkSquad(1,e,x,z-d,0,false,0);for(const q of[s,f]){q.cx=q.x;q.cz=q.z}return[s,f]};
const run=(n,fn)=>{for(let i=0;i<n;i++){G.step(.033);if(fn&&fn(i))return i}return -1};const hp=s=>s.men.reduce((a,m)=>a+m.hp,0),ch=(s,n,cb)=>{let l=s.lk||0,L=[];run(n,i=>{const k=s.lk||0;if(k!==l){L.push(`${(i*.033).toFixed(1)}с:${l}>${k}`);l=k}return cb&&cb(i)});return L.join(' ')};
let [s,f]=set(29,2,18);f.men.forEach(m=>{m.hp=m.max=900});let mk=0,mh=0;o.push('стрелки, поле: '+ch(s,420,()=>{if(f.mark>0&&!mk)mk=f.mark;f.men.forEach(m=>{m.x=f.x+(m.slot%3-1);m.z=f.z+(m.slot>2)});return 0})+' метка '+(mk>0));
[s,f]=set(30,2,5);f.men.forEach(m=>{m.hp=m.max=400});let sl=0,beh=0,lost=0;G.orderAttack(s,f);o.push('клинки: '+ch(s,500,()=>{if(s.men.some(m=>m.sl)&&!sl){sl=1;beh=s.cz-f.cz}if(f.lost>0)lost=1;if(sl===1&&!s.men.some(m=>m.sl)){sl=2;beh=beh.toFixed(1)+'>'+(s.cz-f.cz).toFixed(1)}return 0})+` проскок ${sl} сторона ${beh} потерял ${lost} живы ${s.men.length}`);
[s,f]=set(31,0,5);f.men.forEach(m=>{m.hp=m.max=300});s.men.forEach(m=>{m.hp=m.max=300});let bl=0,home=null,back=0;const z0=s.z;o.push('стражи: '+ch(s,400,()=>{if(s.blow>0)bl=1;if(s.home&&!home){home=s.home.slice();back=s.z-z0}return 0})+` взмах ${bl} отошли ${back.toFixed(1)} дом ${home}`);
G.men.filter(m=>m.team).forEach(m=>m.hp=.01);G.squads.splice(G.squads.indexOf(f),1);for(const m of f.men.slice())G.men.splice(G.men.indexOf(m),1);const f2=G.mkSquad(1,0,-6,-40,0,false,0);f2.men.forEach(m=>m.hp=m.max=1e4);run(150);o.push('вернулись: z '+s.cz.toFixed(1)+' (было '+z0+')');
[s,f]=set(30,0,6);s.lk=5;s.men.forEach(m=>{m.hp=m.max=300;m.h=Math.PI});s.h=0;s.men.forEach(m=>m.h=0);o.push('удар в спину?: '+ch(s,300));
[s,f]=set(29,0,5);s.lk=5;s.men.forEach(m=>{m.hp=m.max=300});o.push('стрелки вблизи: '+ch(s,250));
return o.join('\n')}));await b.close()})()
