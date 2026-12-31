// насколько вещь меняет исход: отряд против врага, остаток здоровья своих минус врага, доли. MANUAL=1 node elf-items-duel.js [повторов]
const {open}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
console.log(await p.evaluate(N=>{const G=GAME,o=[];const hp=s=>s.men.reduce((a,m)=>a+m.hp,0);
const one=(t,e,a)=>{G.jump(0,{},[],[]);G.clearAll();document.querySelector('#go').click();const s=G.mkSquad(0,t,-6,0,0,false,0,{t,arts:a,o:0}),f=G.mkSquad(1,e,-6,-22,0,false,0);for(const q of[s,f]){q.cx=q.x;q.cz=q.z}const A=hp(s),B=hp(f);f.mode='attack';f.foe=s;for(let i=0;i<1800&&s.men.length&&f.men.length;i++)G.step(.033);return hp(s)/A-hp(f)/B};
for(const[t,L]of[[31,['','eglaive','espears','email','dplate']],[30,['','eblades','email','eboots']],[29,['','ebow','bodkin','ecloak']],[32,['','eash','ewreath','etiara']],[2,['','mail','email','dplate']],[0,['','mail','email','boots','eboots']]])for(const e of[5,7]){const r=L.map(a=>{let s=0;for(let i=0;i<N;i++)s+=one(t,e,a?[a]:[]);return (a||'без вещи')+' '+(s/N).toFixed(2)});o.push(G.UNIT[t].name+' против '+G.UNIT[e].name+': '+r.join(', '))}
return o.join('\n')},+process.argv[2]||12));await b.close()})()
