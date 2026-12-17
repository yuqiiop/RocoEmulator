// node tools/run-tests.mjs trait-coverage.js > docs/reports/traits-v22.csv
const lines19=[['形态编号','精灵','形态','特性','接入状态','图鉴说明']]
for(const [group,boss] of [[D,false],[forms,true]])for(const [id,d] of Object.entries(group)){
 const added=boss?leaders22.includes(d.p):traits22.has(d.p),enabled=boss?bossTraits.has(d.p):d.ok
 lines19.push([id,d.name,boss?'首领':'基础',d.p,enabled?(added?'V22 新接入':'已接入'):'仅展示',id==='491'?'入场时随机获得 1～6 点，在场时双方根据点数获得不同效果。':d.desc||passives[d.p]||''])
}
console.log('\ufeff'+lines19.map(row=>row.map(s=> '"'+String(s).replaceAll('"','""').replaceAll('\u200b','')+'"').join(',')).join('\r\n'))
