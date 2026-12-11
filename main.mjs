import a from'fs'
let i='/input/',[f]=a.readdirSync(i)
a.writeFileSync(`/output/${f.slice(0,-2)}out`,(''+a.readFileSync(i+f)).replace(/^.*\n|(.)\1*/g,(m,c)=>m.length+c||''))