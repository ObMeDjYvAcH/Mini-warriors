// сеты (v81): каждое свойство с сетом и без него, плюс ни у одной вещи нет минуса. MANUAL=1 node sets.js
const {open}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
console.log(await p.evaluate(()=>{let off='';const G=GAME,o=[],X=-6,S={dome:['dhelm','dplate','dboots','daxe'],leaf:['eboots','ecloak','email','eseed'],dr:['mail','boots','horn']};
const fresh=()=>{G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click()},mk=(team,t,x,z,arts=[],lv=0)=>{const s=G.mkSquad(team,t,x,z,0,false,lv,team?null:{t,arts,o:0});s.cx=s.x;s.cz=s.z;if(off&&!team)s.A.fx[off]=0;return s};
const hp=s=>s.men.reduce((a,m)=>a+m.hp,0),fat=(s,h)=>s.men.forEach(m=>m.hp=m.hp0=h),run=(n,fn)=>{for(let i=0;i<n;i++){G.step(.033);if(fn&&fn(i)===true)return i}return -1},avg=(n,f)=>{let s=0;for(let i=0;i<n;i++)s+=f();return +(s/n).toFixed(1)};
const two=(nm,f,a)=>{off=G.SETS.find(q=>G.setN(q,a)>=q.steps[0][0]).steps[0][1];const x=f(a);off='';o.push(`${nm}: без свойства ${x}, с ним ${f(a)}`)}; // те же вещи, выключено только свойство сета
o.push('минусы: '+Object.values(G.ARTS).filter(a=>a.minus).length+', вещей '+Object.keys(G.ARTS).length+', вещь сета не подходит никому: '+G.SETS.flatMap(q=>q.ids.filter(i=>!G.UNIT.some((u,t)=>G.suits(i,t)))).join());
// стрелы по дружине издали
const shot=(foe,a,t=2)=>{fresh();const s=mk(0,t,X,2,a);fat(s,2000);const f=mk(1,foe,X,-12);fat(f,2000);let h=hp(s);run(240,()=>{f.foe=s;f.think=9;f.x=X;f.z=-12});return +(h-hp(s)).toFixed(0)};
two('лучники 8 с, урон',a=>shot(1,a),S.dome);two('арбалеты 8 с, урон',a=>shot(4,a),S.dome);two('вблизи мечники, урон',a=>{fresh();const s=mk(0,2,X,2,a);fat(s,2000);const f=mk(1,2,X,-1);fat(f,2000);const h=hp(s);run(240);return (h-hp(s))|0},S.dome);
two('стрелки в перчатках',a=>shot(1,a,1),['dhelm','dplate','dboots','dgloves']);
// своя стрельба из-под купола
two('лучники из-под купола, урон врагу',a=>{fresh();const s=mk(0,1,X,2,a);fat(s,2000);const f=mk(1,0,X,-10);fat(f,2000);const h=hp(f);run(240,()=>{f.x=X;f.z=-10;f.mode='hold';f.path=[]});return (h-hp(f))|0},['dhelm','dplate','dboots','dgloves']);
// листья
two('Тень леса 3: урон вблизи за 10 с',a=>avg(4,()=>{fresh();const s=mk(0,0,X,2,a);fat(s,2000);const f=mk(1,0,X,0);fat(f,2000);const h=hp(s);run(300);return h-hp(s)}),['eboots','ecloak','email']);
{fresh();const s=mk(0,0,X,2,S.leaf);const f=mk(1,0,X,0);fat(f,500);let at=-1,h0=0,n0=0;run(1800,i=>{if(s.fade>0){at=i;h0=hp(s);n0=s.men.length;return true}});const l=[];if(at>=0){run(85,()=>{l.push(hp(s))});}o.push(`исчезновение: на ${(at*.033).toFixed(1)} с, бойцов ${n0}, здоровье ${h0|0}>${hp(s)|0}, падало ли здоровье ${l.some((v,i)=>i&&v<l[i-1]-.01)}, остаток ${s.fade.toFixed(2)}, второй раз ${(()=>{let k=0;run(900,()=>{if(s.fade>2.9)k++});return k})()}`)}
// разбег
two('Дружина: сбито с ног за 4 с',a=>{fresh();const s=mk(0,0,X,10,a);fat(s,500);const f=mk(1,0,X,-4);fat(f,500);const st=new Set;G.orderAttack(s,f);run(300,()=>{f.path=[];f.x=X;f.z=-4;for(const m of f.men)if(m.stun>.8)st.add(m)});return st.size},S.dr);
// пары
two('Огненный залп: кругов огня за 15 с',a=>{fresh();const s=mk(0,1,X,4,a);const f=mk(1,0,X,-8);fat(f,5000);fat(s,5000);let n=0,w=0;run(450,()=>{const k=G.zones.filter(z=>z.k===5).length;if(k>w)n++;w=k;f.x=X;f.z=-8});return n+' урон '+(5000*f.men.length-hp(f)|0)},['longbow','firearr']);
two('Полевой лекарь: вылечено в бою за 8 с',a=>{fresh();const s=mk(0,0,X,4,a),q=mk(0,2,X+2,6);fat(q,1000);q.men.forEach(m=>m.hp=500);const f=mk(1,1,X,-10);fat(f,900);f.men.forEach(m=>{m.ready=-999});let g=0,l=hp(q);run(240,()=>{f.x=X;f.z=-1;f.cx=X;f.cz=-1;const h=hp(q);if(h>l)g+=h-l;l=h});return g.toFixed(0)},['flask','bag']);
two('Зов оленя: пробежек',a=>{fresh();const s=mk(0,32,X,6,a);const f=mk(1,0,X,-6);fat(f,9000);fat(s,9000);run(5);s.lk=6;const seen=new Set;G.stagCall(s);run(500,()=>{for(const a of G.stags)seen.add(a)});return seen.size},['ewreath','eoak']);
two('Злые призраки: урон',a=>avg(6,()=>{fresh();const s=mk(0,0,X,2,a);const f=mk(1,2,X,0);fat(f,4000);s.men.forEach(m=>m.hp=1);const h=hp(f);run(360);return h-hp(f)}),['fallen','stone']);
return o.join('\n')}));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
