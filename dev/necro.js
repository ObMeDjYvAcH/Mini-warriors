// сорок вариантов поля «Некрополь»: до всех мест можно дойти, руины не налезают друг на друга; карты трёх походов разные
const{open,snap}=require('./run.js');(async()=>{const{b,p}=await open(390,780,1);
console.log(await p.evaluate(()=>{const o=[];const t0=performance.now();let bad=0,N=40;for(let i=1;i<=N;i++){GAME.buildWorld(4,i*7919+i*i);const M=GAME.M,st=M.start[0][0];
for(const[k,q]of[...Object.entries(M.spawn),...M.lich.map((q,i)=>['l'+i,q]),...M.start.flat().map((q,i)=>['s'+i,q])]){const p=GAME.findPath(q[0],q[1],st[0],st[1]);const e=p[p.length-1];let nw=GAME.nav();const n=nw.nav[Math.floor(q[1]+58)*nw.NW+Math.floor(q[0]+44)];
if(!p.length||Math.hypot(e[0]-st[0],e[1]-st[1])>4){bad++;o.push(i+k+' nopath')}else if(!n&&k.length==1)o.push(i+k+' blocked')}
for(const h of M.ruins){for(const g of M.ruins)if(g!==h&&Math.hypot(g.x-h.x,g.z-h.z)<7)o.push(i+' ruins close')}}
return 'bad '+bad+' ms/map '+((performance.now()-t0)/N|0)+' '+o.join('; ')}));
// два похода: карты разные
console.log(await p.evaluate(()=>{const S=()=>{GAME.newWar([0,1]);const w=GAME.war;return w.sd+' '+Object.values(w.rows).map(r=>r.map(q=>q?q.k[0]+q.map:'--').join(' ')).join(' | ')};return [S(),S(),S()].join('\n')}));
await b.close()})()
