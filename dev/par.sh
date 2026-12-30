#!/bin/bash
# par.sh jobs.json out : 4 процесса, задания по кругу
for i in 0 1 2 3; do node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1]));console.log(JSON.stringify(j.filter((_,i)=>i%4==process.argv[2])))' $1 $i | node balance-lab.js > $2.$i 2>&1 & done; wait; cat $2.[0-3] > $2; rm $2.[0-3]
