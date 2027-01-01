const { chromium } = require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
exports.open=async(w=390,h=780,dpr=1.5)=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:true,isMobile:true});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').slice(0,400)));p.on('console',m=>{if(m.type()=='error'||/THREE/.test(m.text()))console.log('LOG',m.text().slice(0,600))});
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('three.min'))return r.fulfill({body:fs.readFileSync('/home/user/game/three128.js','utf8'),contentType:'text/javascript'});if(u.startsWith('file:'))return r.continue();if(/fonts\.g/.test(u)){try{return r.fulfill({body:require('child_process').execFileSync('curl',['-sS','-A','Mozilla/5.0 Chrome/140','-m','20',u]),contentType:u.includes('css2')?'text/css':'font/woff2',headers:{'access-control-allow-origin':'*'}})}catch(e){}}return r.abort()});
await p.addInitScript(()=>{try{if(!localStorage.getItem('vil-lang'))localStorage.setItem('vil-lang','ru')}catch(e){}const q=[];window.__raf=q;window.requestAnimationFrame=f=>{q.push(f);return 1}});
if(!process.env.MANUAL)await p.addInitScript(AUTO);await p.goto('file://'+(process.env.GAMEFILE||'/home/user/game/index.html'));return{b,p}};
exports.snap=async(p,f)=>{await p.evaluate(()=>GAME.shot());await p.screenshot({path:'/home/user/t/'+f,type:'jpeg',quality:88})};

// сам берёт первого свободного героя, чтобы старым проверкам не мешал вопрос на карте (MANUAL=1 выключает)
const AUTO=exports.AUTO=()=>setInterval(()=>{const q=document.querySelector('#pick');if(q&&!q.hidden&&/геро/i.test(q.querySelector('h2').textContent)){const b=q.querySelector('.pick button:not([disabled])');b&&b.click()}},40);
