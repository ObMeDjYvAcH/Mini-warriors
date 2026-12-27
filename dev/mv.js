const fs=require('fs'),{open}=require('./run.js');const f=process.argv[2];(async()=>{const{b,p}=await open(200,200,1);if(f){await p.route('**/index.html',r=>r.fulfill({body:fs.readFileSync(f,'utf8'),contentType:'text/html'}));await p.reload()}
console.log(await p.evaluate(()=>{const G=GAME,o=[],w=a=>a-Math.PI*2*Math.round(a/Math.PI/2);G.newWar;const names=[];
for(let mp=0;mp<4;mp++){const cnt={};let n=0,inb=0,dig=0,slip=0,sn=0,still=0,reach=[],turn=0,sw=0;const T0=performance.now();
for(let g=0;g<6;g++){G.war=mp<9?{...{},row:3,army:[],cell:{map:mp,k:'x',type:'x'},won:0,coins:0,fight:[[]],lvl:G.UNIT.map(()=>0),bag:[]}:null;try{G.start()}catch(e){return e.stack}
G.clearAll();const pr=G.mkSquad(0,1,[-20,20,0,-8,10,26][g],[12,20,26,34,8,30][g]);const S=[G.mkSquad(1,9,[-15,10,0,20,-20,5][g],-40),G.mkSquad(1,10,[0,-10,15,-20,12,-15][g],-38)];for(const m of pr.men){m.hp=1e6}
let t=0,rt=null;const ph=new Map;for(;t<26;t+=.033){G.step(.033);for(const m of pr.men){m.hp=1e6}for(const s of S)for(const m of s.men){m.hp=500;const k=m.scale*m.size,h=m.h,q=(d,y)=>{const x=m.x+Math.sin(h)*d*k,z=m.z+Math.cos(h)*d*k;return !!G.hitObj(x,G.hv(x,z)+y,z)};n++;if(q(1,.55)||q(0,.55)||q(-.55,.55)){inb++;const ob=[1,0,-.55].map(d=>G.hitObj(m.x+Math.sin(h)*d*k,G.hv(m.x+Math.sin(h)*d*k,m.z+Math.cos(h)*d*k)+.55,m.z+Math.cos(h)*d*k)).find(q=>q);const kk=[ob.t,ob.fence?'F':'',(ob.r0||ob.w).toFixed(1),ob.x.toFixed(0),ob.z.toFixed(0),m.melee?'melee':'',m.free>0?'free':''].join();cnt[kk]=(cnt[kk]||0)+1};
const tp=m.tp||0,y0=m.tp===undefined?G.hv(m.x,m.z):(G.hv(m.x+Math.sin(h)*.45*k,m.z+Math.cos(h)*.45*k)+G.hv(m.x-Math.sin(h)*.45*k,m.z-Math.cos(h)*.45*k))/2,ry=y0+Math.sin(tp)*.75*k+.35*k;if(G.hv(m.x-Math.sin(h)*.75*k,m.z-Math.cos(h)*.75*k)>ry)dig++;
const v=Math.hypot(m.vx,m.vz);if(v>2.5&&!m.melee){sn++;if(Math.abs(w(Math.atan2(m.vx,m.vz)-h))>.45)slip++}
if(ph.has(m)){const dh=Math.abs(w(h-ph.get(m)))/.033;if(dh>8)sw++}ph.set(m,h)}
if(rt===null&&S.some(s=>s.men.some(m=>pr.men.some(e=>Math.hypot(e.x-m.x,e.z-m.z)<2.6))))rt=t}
reach.push(rt===null?'-':rt.toFixed(1))}
const c=x=>(100*x).toFixed(2)+'%';o.push(`карта ${mp}: в предметах ${c(inb/n)}, хвост в земле ${c(dig/n)}, боком ${c(slip/sn)}, рывки ${c(sw/n)}, добежали ${reach.join(' ')}, ${(performance.now()-T0|0)}мс`)}return o.join('\n')}));await b.close()})()
