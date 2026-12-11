import a from'fs'
a.glob('/input/*',(e,[f])=>a.writeFileSync(`/output/${f.slice(7,-2)}out`,`${a.readFileSync(f)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>m.length+c||'')))