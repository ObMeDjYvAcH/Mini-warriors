import sys
s=open('/home/user/w55/index.html').read() if len(sys.argv)<2 else open(sys.argv[1]).read()
a='function hurt(m, d, dx, dz, push = 2.6, by) {';assert s.count(a)==1
s=s.replace(a,'function hurt(m, ...a) { const h = Math.max(0, m.hp), r = hurt0(m, ...a), k = h - Math.max(0, m.hp), D = window.DMG; if (D && k > 0) { const b = a[4]; if (b) D.out[b.type + (b.team ? "e" : "")] = (D.out[b.type + (b.team ? "e" : "")] || 0) + k; const t = m.type + (m.team ? "e" : ""); D.in[t] = (D.in[t] || 0) + k; } return r; }\nfunction hurt0(m, d, dx, dz, push = 2.6, by) {')
s=s.replace('window.GAME = {','window.FOEX = FOE; window.setFoeK = v => { foeK = v; }; window.BW = n => bossWaves(n); window.GAME = {',1)
open(sys.argv[2] if len(sys.argv)>2 else '/home/user/game/lab.html','w').write(s)
