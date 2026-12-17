// node tools/run-tests.mjs coverage.js > docs/reports/skills-v18.csv
const columns=['技能','结算状态','属性','类别','基础能耗','基础威力','效果说明','可装配形态数']
const csvRow=fields=>fields.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')
console.log('\ufeff'+csvRow(columns))
for(let [k,[c,w,t,a,d]] of Object.entries(info)){
 let n=Object.values(D).filter(p=>p.m.includes(k)).length
 console.log(csvRow([k,M[k]?v18Moves.includes(k)?"V18 新接入":v17Moves.includes(k)?"V17 新接入":v16Moves.includes(k)?"V16 新接入":v15Moves.includes(k)?"V15 新接入":v14Moves.includes(k)?"V14 新接入":v13Moves.includes(k)?"V13 新接入":v11Moves.includes(k)?"V11 新接入":v10Moves.includes(k)?"V10 新接入":v8Moves.includes(k)?"V8 新接入":v7Moves.includes(k)?'V7 新接入':wave.includes(k)&&k!=='风墙'?'V6 新接入':'已接入':'仅展示',T[t],a,c,w,d,n]))
}
