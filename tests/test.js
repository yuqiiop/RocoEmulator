const init=()=>fresh(preset.slice(0,2).map(a=>a.map(build)))
function eq(a,b){if(a!==b)throw Error(a+' != '+b)}
init();resolve([{k:'聚能'},{k:'地刺'}]);eq(G.log.some(l=>l.msg.includes('被打断')),true)
init();resolve([{k:'截拳'},{k:'聚能'}]);eq(front(0).win,1);eq(front(0).en,7)
init();enter(0,1);resolve([{k:'地刺'},{k:'雪替身'}]);eq(G.s[0].team[2].en,3);eq(G.s[0].team[5].lv,62)
init();let a=G.s[0].team[5];level(a,26);enter(0,5);eq(stats(a)[5],274);resolve([{k:'圣龙狂斩'},{k:'聚能'}]);eq(a.lv,81)
init();enter(0,4);resolve([{k:'电磁偏转'},{k:'地刺'}]);resolve([{k:'落雷'},{k:'聚能'}]);eq(front(0).en,1);eq(G.s[0].count,3)
let counts={};for(let t=1;t<=100;t++){fresh([preset[t%3].map(build),preset[(t+1)%3].map(build)],t);while(!G.end){
 for(let i of [0,1])if(!front(i).hp)enter(i,best(i))
 resolve([ai(0),ai(1)])
 for(let s of G.s)for(let p of s.team)if(!(p.hp>=0&&p.hp<=stats(p)[0]&&p.en>=0&&p.en<=10))throw Error(JSON.stringify(p))
}counts[G.end]=(counts[G.end]||0)+1}console.log(counts)
init();mark(G.s[0],'光合',2);mark(G.s[1],'攻击',1);resolve([{k:'聚能'},{k:'聚能'}]);eq(G.s[1].mark,'光合');eq(G.s[1].layers,1)
init();front(0).bonus=true;eq(priority(front(0),'截拳','聚能')>7,true)
init();front(1).en=2;resolve([{k:'地刺'},{k:'雪替身'}]);eq(front(1).en,6)
init();front(0).hp=1;G.s[0].mana=1;resolve([{k:'聚能'},{k:'地刺'}]);eq(G.end,'橙方胜利')
const ids=Object.keys(D).map(Number);eq(ids.length,496)
let sets=new Set()
for(let id of ids){
 let a=[id,...preset[0].filter(n=>n!==id).slice(0,5)].map(build)
 fresh([a,preset[1].map(build)])
 let p=front(0);eq(p.m.length,4);eq(new Set(p.m).size,4)
 for(let k of D[id].m){sets.add(k);let test=front(0);test.m=[k,...p.m.filter(n=>n!==k)].slice(0,4);eq(Number.isFinite(cost(test,k)),true);if(attack(k))eq(Number.isFinite(damage(0,k)),true)}
 fresh([a,preset[1].map(build)])
 for(let n=0;n<20&&!G.end;n++){
 for(let i of [0,1])if(!front(i).hp)enter(i,best(i))
 resolve([ai(0),ai(1)])
 for(let s of G.s)for(let p of s.team)if(!(p.hp>=0&&p.hp<=stats(p)[0]&&p.en>=0&&p.en<=10&&new Set(p.m).size===4))throw Error(JSON.stringify(p))
 }
}
console.log(ids.length,sets.size,Object.values(D).filter(x=>x.ok).length)
fresh([preset[3].map(build),preset[3].map(build)])
let g=front(0);eq(cost(g,'齿轮扭矩'),2);eq(power(g,'齿轮扭矩'),85);eq(g.m.join(), '休息回复,轴承支撑,齿轮扭矩,相位移动')
resolve([{k:'聚能'},{k:'聚能'}]);eq(power(g,'齿轮扭矩'),100);eq(g.sync,3)
g.m=['钢铁洪流','主轴','防御','齿轮扭矩'];eq(newOrder(g).join(),'防御,主轴,齿轮扭矩,钢铁洪流')
enter(0,1);eq(available(front(0),'力量增效'),true);eq(power(front(0),'械斗'),45)
let old=g.m.join();enter(0,0);eq(g.m.join(),old)
init();let abu=G.s[0].team[5];level(abu,26);enter(0,5);eq(title(abu),'阿布');eq(ready(0),'');resolve([{item:true,k:'圣龙狂斩'},{k:'聚能'}]);eq(title(abu),'超能阿布');eq(abu.lv,81);eq(G.s[0].left,0)
fresh([preset[0].map(build),preset[0].map(build)],1,[1,2])
let w=setupWish(front(0),0);front(1).en=0;resolve([{k:w,item:true},{k:'聚能',item:true}]);eq(front(1).en,5);eq(front(0).en,8);eq(front(0).m[0],'光合作用');eq(G.s[0].left,1);eq(G.s[0].ready,5)
for(let [id,paths] of Object.entries(links))for(let route of paths){
 let s=preset[0].map(build);s[0]=build(+id);s[0].route=route;fresh([s,preset[0].map(build)]);eq(applyItem(0),true);eq(title(front(0)),forms[route].name)
}
console.log('44 forms and gear timing OK')
init();let f=front(0);let expected=damage(0,'藤绞');let start=front(1).hp;resolve([{k:'藤绞'},{k:'聚能'}]);eq(start-front(1).hp,expected)
init();G.s[0].team[0]=Object.assign(front(0),build(10));let before=damage(0,'气泡');G.weather='雨天';eq(Math.abs(damage(0,'气泡')-before*1.75)<2,true)
fresh([[470,...preset[0].slice(1)].map(build),preset[1].map(build)]);eq(front(0).lv,99);resolve([{k:'聚能'},{k:'聚能'}]);eq(front(0).lv,89)
for(let n=0;n<80;n++){
 fresh([preset[n%4].map(build),preset[(n+1)%4].map(build)],n,[n%3,(n+1)%3])
 while(!G.end){
 for(const i of [0,1])if(!front(i).hp)enter(i,best(i))
 resolve([botPlan(0),botPlan(1)])
 for(const s of G.s)for(const p of s.team)if(!Number.isFinite(p.hp)||!Number.isFinite(p.en)||p.m.some(k=>k.startsWith('愿力冲击')))throw Error('state')
 }
}
console.log('80 item matches OK')
// V4: charged status must not spend EN or give three-cost progress on interruption.
init();resolve([{k:'光合作用'},{k:'地刺'}]);eq(front(0).en,10);eq(G.s[0].layers,0)
fresh([preset[1].map(build),preset[0].map(build)],77,[2,1])
let grass=front(0),max=stats(grass)[0],amount=Math.round(max*.15)
grass.hp=50;eq(previewItem(0,()=>front(0).hp),50+amount);eq(grass.hp,50)
resolve([{k:'聚能',item:true},{k:'聚能'}]);eq(grass.hp,50+2*amount)
resolve([{k:'聚能'},{k:'聚能'}]);eq(grass.hp,50+3*amount)
enter(0,1);eq(grass.grass,false);enter(0,0);resolve([{k:'聚能'},{k:'聚能'}]);eq(grass.hp,50+3*amount)
init();let a0=front(0),beforeStats=stats(a0);devolve(a0);eq(trait(a0),'野性感官');eq(a0.stageId,154);eq(stats(a0)[1]<beforeStats[1],true)
enter(0,5);applyItem(0);let boss=front(0);devolve(boss);eq(title(boss),'阿布');eq(trait(boss),'圣龙的守护');eq(available(boss,'圣龙狂斩'),false)
init();let phys=front(1);eq(M[setupWish(phys,1)].join(),'2,80,9,物理');enter(1,2);let mag=front(1);mag.line=4;eq(M[setupWish(mag,1)].join(),'2,80,4,魔法')
console.log('V4: interrupt, healing, entry, devolution and wish OK')
fresh(preset.slice(0,2).map(t=>t.map(build)),42,[2,1])
let patient=front(0);patient.hp=100;patient.atk=1;enter(1,2)
resolve([{item:true,k:'聚能'},{k:'晒太阳'}]);eq(patient.hp,220);eq(patient.atk,0);eq(patient.grass,true);eq(ready(0),'已用完')
resolve([{k:'聚能'},{k:'聚能'}]);eq(patient.hp,280)
enter(0,1);eq(patient.grass,false);eq(ready(0),'已用完')
fresh(preset.slice(0,2).map(t=>t.map(build)),42,[1,2])
let attacker=front(0);enter(1,2)
eq(wishType(attacker),'物理');attacker.magic=1.9;eq(wishType(attacker),'魔法')
const wishKey=setupWish(attacker,0)
let targetHP=front(1).hp,values=wishValues(attacker)
resolve([{k:wishKey,item:true},{k:'晒太阳'}])
eq(M[wishKey][3],'物理');eq(attacker.magic,0);eq(targetHP-front(1).hp,damage(0,wishKey))
attacker.magic=1.9;setupWish(attacker,0);eq(M[wishKey][3],'魔法')
console.log('V5 grass and wish tests OK',values)
fresh([[124,62,29,298,370,493].map(build),preset[0].map(build)],6,[1,0])
eq(front(1).poison,0);enter(1,1,true);eq(front(1).poison,5);eq(cost(front(0),'毒液渗透'),0)
mark(G.s[1],'光合',1);negative(G.s[1],'降灵');negative(G.s[1],'降灵');enter(1,4,true);eq(front(1).en,8);eq(G.s[1].layers,1)
negative(G.s[1],'棘刺');eq(G.s[1].badCount,1);enter(1,0,true);eq(front(1).hp,376)
cleanseMarks(G.s[1]);eq(G.s[1].badCount+G.s[1].layers,0)
console.log('Status and mark tests OK')
// V6. Force each move into a neutral test slot and exercise both branch choices.
function trial(k,b=0,opp='聚能'){
 init()
 let p=front(0);p.m=[k,'啃咬','虫群','聚盐'];p.en=Math.max(10,cost(p,k))
 let a={k,b,j:1}
 resolve([a,{k:opp}])
 if(p.charging)resolve([a,{k:'聚能'}])
 if(!G.log.some(x=>x.msg.includes('使用'+k)))throw Error('No cast '+k)
 for(let i of [0,1])if(!Number.isFinite(front(i).hp+front(i).en+stats(front(i))[5]))throw Error(k)
 return p
}
for(let k of wave){
 trial(k)
 if(branches[k])trial(k,1)
 if(vsGuard.includes(k))trial(k,0,'雪替身')
 if(cat(k)==='防御')trial(k,0,'抓挠')
}
eq(trial('升龙咆哮').en,7);eq(G.s[0].count,1)
eq(trial('孢子爆散').moreHits.孢子爆散,2)
eq(trial('飞断').powerUp.啃咬,20);eq(cost(front(0),'啃咬'),1)
eq(trial('补觉',1).en,10)
eq(trial('野火',1).en,9);eq(front(1).def,-.9)
trial('摇篮曲',0,'雪替身');eq(front(1).stun,2);eq(front(1).en,10)
trial('硬门',0,'抓挠');eq(front(1).en,10);eq(front(1).hp<stats(front(1))[0],true)
init();front(0).m=['升龙咆哮','架势','龙吟','龙血']
resolve([{k:'架势'},{k:'聚能'}]);resolve([{k:'龙吟'},{k:'聚能'}]);eq(front(0).atk,1.5)
init();G.s[0].team[1].m=['惊鸿一瞥','羽化加速','风墙','翼击'];enter(0,1,true);eq(front(0).combo,1);eq(front(0).flat,0);eq(front(0).en,8)
init();front(0).m=['抛石','冲撞','水波术','重击'];resolve([{k:'重击'},{k:'聚能'}]);eq(cost(front(0),'抛石'),25);eq(cost(front(0),'冲撞'),6);eq(cost(front(0),'重击'),3);eq(power(front(0),'水波术'),110)
console.log('V6 tests passed',wave.length-1,'new moves')
// V7. Fixed stats make the website's integer sequence independently checkable.
function duel7(k,l='聚能'){resolve([{k},{k:l}])}
for(let k of v7Moves)trial(k)
eq(starPower(0),0);eq(starPower(1),1);eq(starPower(4),88);eq(starPower(8),232)
init();giveStars(0,4);eq(starAmount(0,'抓挠',4),123);eq(starAmount(0,'气泡',4),55)
eq(forecast(0,'连续爪击'),163);duel7('连续爪击','抓挠');eq(front(1).hp,406-163);eq(stars(G.s[1]),0)
init();giveStars(0,4);duel7('抓挠','吓退');eq(front(1).hp,406-58);eq(stars(G.s[1]),0)
init();duel7('超维投射');eq(strikes(front(0),'多维击打'),5)
duel7('多维击打');eq(stars(G.s[1]),4);duel7('抓挠');eq(stars(G.s[1]),0)
init();giveStars(0,4);duel7('引力偏转','抓挠');eq(front(1).hp,406-55);eq(stars(G.s[1]),0)
init();duel7('二律背反','雪替身');eq(stars(G.s[1]),6)
init();duel7('聚能');duel7('吹炎','风隐');eq(G.s[0].pos,0);eq(front(0).charging,'吹炎');eq(front(0).en,7);eq(G.s[1].pos>0,true)
duel7('吹炎','吓退');eq(G.s[0].pos,0);eq(front(0).en,7);eq(front(0).charging,null)
init();duel7('吹炎');front(1).def=1;duel7('吹炎','风隐');eq(G.s.every(s=>s.pos>0),true)
eq(G.log.filter(x=>x.msg.includes('强制离场'))[0].msg.includes('橙方'),true)
init();duel7('聚能');front(0).speed+=100;duel7('风隐');eq(G.log.filter(x=>x.msg.includes('强制离场'))[0].msg.includes('青方'),true)
init();duel7('聚能');duel7('抓挠','吓退');eq(G.s[0].pos>0,true);eq(front(1).hp,406)
let winners7=new Set()
for(let i=1;i<20;i++){init();G.r=2;G.seed=i*123456;front(0).speed+=11;forceBoth('风隐');winners7.add(G.log.filter(x=>x.msg.includes('强制离场'))[0].msg.includes('青方'))}
eq(winners7.size,2)
for(let k of Object.keys(morphRules)){
 const p=trial(k),n=Object.keys(p.morphs).find(j=>p.morphs[j]===k),next=p.m[n]
 eq(n!=null,true);eq(morphRules[k](next),true);eq(p.morphs[n],k)
 eq(atSlot(p,+n,()=>cost(p,next)),Math.max(0,M[next][0]-1))
}
init();front(0).m[0]='飞箭';duel7('飞箭');let borrowed7=front(0).m[0];eq(cat(borrowed7),'防御');duel7(borrowed7);eq(front(0).m[0],'飞箭')
console.log('V7 star damage, switch order, charge windows and morph tests passed')

// V8. Check damage sources separately and compare identical seeded switch-ins.
function attrLayers(p){return Math.round(stages.reduce((a,f)=>a+p[f]*(f==='speed'?.1:10),0))}
init();G.weather='沙暴';G.duration=5
eq(cost(front(0),'地刺'),1);eq(cost(front(0),'落石'),0);eq(cost(front(0),'岩脉崩毁'),4)
duel7('地刺');eq(front(0).en,9);eq(G.s[0].count,0)
fresh([[345,...preset[0].slice(1)].map(build),preset[1].map(build)])
giveStars(0,3);let d8=forecast(0,'抓挠');duel7('抓挠');eq(stars(G.s[1]),1);eq(front(1).hp,406-d8)
init();let copy8=front(0)
copy8.m=['飞箭','风墙','羽翼庇护','无风']
duel7('飞箭')
let dup8=copy8.m[0],original8=copy8.m.indexOf(dup8,1)
eq(original8>0,true)
eq(atSlot(copy8,0,()=>cost(copy8,dup8)),M[dup8][0]-1)
eq(atSlot(copy8,original8,()=>cost(copy8,dup8)),M[dup8][0])
resolve([{k:dup8,n:original8},{k:'聚能'}]);eq(copy8.m[0],dup8)
duel7('聚能')
changeSlots(copy8,orderedSlots(copy8,[1,2,3,0]),0,'测试换槽')
eq(copy8.morphs[3],'飞箭')
resolve([{k:dup8,n:3},{k:'聚能'}]);eq(copy8.m[3],'飞箭');eq(copy8.m[original8-1],dup8)
init();duel7('叠加态','混合态')
eq(attrLayers(front(0)),6)
init();duel7('聚能','混合态');eq(attrLayers(front(0)),-10);enter(0,1);enter(0,0);eq(attrLayers(front(0)),0)
init();duel7('补觉');duel7('蒸汽进行曲');duel7('做好事')
eq(attrLayers(front(0).permanentStats),6);eq(front(0).choiceCount,0)
enter(0,1);enter(0,0);eq(attrLayers(front(0).permanentStats),6);eq(attrLayers(front(0)),0)
init();duel7('补觉');duel7('吃独食');eq(attrLayers(front(1).permanentStats),-3)
init();duel7('纺纱');enter(1,1);eq(attrLayers(front(1)),-5)
init();duel7('聚能');negative(G.s[0],'棘刺')
let old8=front(0)
cast(0,{k:'掩护'},{k:'抓挠'},true,[false,false])
let entrant8=front(0),max8=stats(entrant8)[0]
eq(entrant8!==old8,true);eq(old8.guard,0);eq(entrant8.guard,.7)
eq(entrant8.hp,max8-Math.round(max8*.06))
let protected8=damage(1,'抓挠')
entrant8.guard=0;eq(protected8<damage(1,'抓挠'),true);entrant8.guard=.7
init();let status8=front(0);status8.burn=2;status8.poison=3;negative(G.s[0],'中毒')
duel7('雪替身');eq(status8.hp,400-16-36-12)
console.log('V8 cover, indirect damage, weather, morph copies and attribute tests OK')

// V10. Check response power, slot identity, and both targets of 灾厄.
{
 for(const k of v10Moves){
  eq(Object.values(D).some(d=>d.m.includes(k)),true)
  trial(k)
 }
 init()
 let p=front(0),q=front(1)
 p.m=['镜像反射','抓挠','镜像反射','聚盐']
 const before=p.hp
 cast(0,{k:'镜像反射',n:2},{k:'抓挠'},true,[false,false])
 eq(p.m.join('/'),'镜像反射/抓挠/抓挠/聚盐')
 eq(p.guard,.7);eq(p.en,9);eq(p.hp,before)
 init();p=front(0);q=front(1);p.m[0]='镜像反射'
 duel7('镜像反射');eq(p.m[0],'镜像反射')
 init();p=front(0);q=front(1);p.m[0]='听桥';q.m[0]='下注'
 const expected=Math.round(.9*stats(p)[1]/stats(q)[3]*(M.下注[1]+40)*1.25*factor(14,q))
 const old=q.hp
 cast(0,{k:'听桥',n:0},{k:'下注',n:0,b:0},true,[false,false])
 eq(q.hp,old-expected);eq(p.guard,.6);eq(p.en,6)
 init();p=front(0);q=front(1);p.m[0]='灾厄'
 giveStars(0,4)
 let own=p.hp,theirs=q.hp
 const loss=Math.round(.9*stats(p)[1]/stats(p)[3]*60*factor(18,p))
 eq(forecast(0,'灾厄'),-loss)
 cast(0,{k:'灾厄',n:0},{k:'抓挠'},false,[false,false])
 eq(p.hp,own-loss);eq(q.hp,theirs);eq(stars(G.s[1]),4)
 init();p=front(0);q=front(1);p.m[0]='灾厄'
 const dealt=Math.round(.9*stats(p)[1]/stats(q)[3]*180*factor(18,q))
 eq(forecast(0,'灾厄',true),dealt)
 duel7('灾厄');eq(p.hp,stats(p)[0]);eq(q.hp,Math.max(0,theirs-dealt))
}
console.log('V10 counters, self damage and slot replacement OK')

// V11. Check effects, including failures and interactions with committed actions.
{
 function pair11(a=4,b=7){
  const c=preset.slice(0,2).map(x=>x.map(build))
  c[0][0]=build(a);c[1][0]=build(b)
  fresh(c)
  return [front(0),front(1)]
 }
 function use11(k,b=0){
  const p=front(0);p.m[0]=k;p.en=10
  cast(0,{k,n:0,b},{k:'聚能'},false,[false,false])
 }
 let [p,q]=pair11()
 const ability=trait(p)
 devolve(p);devolve(p)
 eq(p.moeCount,2);eq(p.stageId,2)
 use11('蹦跶',1);eq(p.stageId,3);eq(p.moeCount,1);eq(trait(p),ability)
 use11('蹦跶',1);eq(p.moe,false);eq(title(p),D[4].name)
 use11('蹦跶');eq(p.moeCount,1)
 devolve(p);use11('反弹')
 eq(p.moeCount,0);eq(q.moeCount,2);eq(q.stageId,5);eq(p.moe,false)
 init();enter(0,5);applyItem(0);p=front(0);devolve(p);restoreStage(p)
 eq(title(p),'超能阿布');eq(available(p,'圣龙狂斩'),true)
 ;[p,q]=pair11()
 p.hp-=150
 use11('甜心续航');eq(p.stageId,3);eq(q.stageId,6)
 eq(p.hp,Math.min(stats(p)[0],stats(p)[0]-150+Math.round(stats(p)[0]*.4)))
 ;[p,q]=pair11(4,5)
 p.hp-=75;use11('甜心续航');eq(p.hp,stats(p)[0]-75)
 ;[p,q]=pair11()
 p.atk=-.4;eq(minusLayers(p),4);eq(cost(p,'间歇泉'),0);eq(cost(p,'蹦跶'),2)
 p.atk=0;p.poison=1;p.burn=1;p.permanentStats.magic=-.1
 eq(minusLayers(p),3);eq(cost(p,'间歇泉'),1)
 enter(0,1);enter(0,0);eq(cost(p,'间歇泉'),3)
 init();p=front(0);q=front(1)
 p.m[0]='透镜实验';q.m=['光合作用','光合作用','透射','抓挠']
 eq(power(p,'透镜实验'),150);p.branch=1;eq(power(p,'透镜实验'),100)
 resolve([{k:'透镜实验',n:0,b:1},{k:'光合作用',n:1}])
 eq(q.m[0],'光合作用');eq(q.m[1],'透射');eq(G.s[1].mark,'光合')
 init();p=front(0);q=front(1);q.en=1;p.m[0]='透镜实验'
 let original=q.m.join()
 resolve([{k:'透镜实验',n:0,b:1},{k:'聚能',n:4}])
 eq(q.en,6);eq(q.m.join(),original)
 init();p=front(0);q=front(1);p.speed=500;p.m[0]='隐藏条款';q.m[0]='补觉';q.en=3
 const a=p.m.join(),b=q.m.join()
 resolve([{k:'隐藏条款',n:0},{k:'补觉',n:0,b:1}])
 eq(p.m.join(),b);eq(q.m.join(),a);eq(q.en,9);eq(p.en,2)
 for(const name of drawNames){
  const c=preset.slice(0,2).map(x=>x.map(build))
  c[0][0].m=[name,'抓挠','啃咬','聚盐']
  fresh(c,31);p=front(0)
  const first=p.m[0]
  eq(drawPool(0,p,name).includes(first),true);eq(p.draws[0],name)
  eq(atSlot(p,0,()=>drawDiscount(p,first)),name==='借用'?0:2)
  const seed=G.seed;refreshDraws(0,p);eq(G.seed,seed)
  duel7('聚能');eq(p.drawTurn,2);eq(p.draws[0],name)
  fresh(c,31);eq(front(0).m[0],first)
 }
 init();p=front(0);q=front(1)
 for(const x of G.s[1].team.slice(1))x.hp=0
 q.m=['抓挠'];eq(drawPool(0,p,'取念').join(),'抓挠')
 const x=G.s[1].team[1];x.hp=100;x.id=370;x.m=['甜心续航']
 eq(drawPool(0,p,'取念').join(),'抓挠')
 p.m=['取念','抓挠','啃咬','聚盐'];delete p.drawTurn;refreshDraws(0,p)
 eq(atSlot(p,0,()=>cost(p,'抓挠')),Math.max(0,M.抓挠[0]-2))
 eq(atSlot(p,1,()=>cost(p,'抓挠')),M.抓挠[0])
 changeSlots(p,orderedSlots(p,[1,0,2,3]),0,'测试')
 eq(p.draws[1],'取念');eq(p.draws[0],undefined)
}
console.log('V11 stage restore, transfer, heal, debuffs, lens, exchange and random slots OK')
{
 init()
 let p=front(0),q=front(1)
 p.m=['加油','委屈','泥浆铠甲','叠加态']
 cast(0,{k:'加油',n:0},{k:'聚能'},false,[false,false])
 eq(G.s[0].mark,'萌芽');eq(G.s[0].layers,1)
 cast(0,{k:'委屈',n:1},{k:'抓挠'},true,[false,false])
 eq(G.s[0].layers,2);eq(p.guard,.7)
 mark(G.s[0],'萌芽',1)
 p.en=10;cast(0,{k:'泥浆铠甲',n:2},{k:'聚能'},false,[false,false])
 eq(Math.round(100*p.atk),90);eq(Math.round(100*p.def),90)
 gain(p,'speed',20);gain(p,'flat',40);gain(p,'combo',2);gain(p,'permW',10)
 eq(p.speed,50);eq(p.flat,70);eq(p.combo,5);eq(p.permW,40)
 init();p=front(0);mark(G.s[0],'萌芽',3)
 p.m[0]='叠加态';cast(0,{k:'叠加态',n:0},{k:'聚能'},false,[false,false])
 eq(attrLayers(p),16+3*stages.filter(f=>p[f]>0).length)
 rollAttributes(p,16,1,true)
 eq(attrLayers(p.permanentStats),16+3*stages.filter(f=>p.permanentStats[f]>0).length)
 init();duel7('委屈');eq(G.s[0].layers,0)
 init();p=front(0);q=front(1)
 for(const x of G.s[0].team.slice(1))x.m=['复写']
 p.m=['借用','抓挠','啃咬','聚盐'];delete p.drawTurn;refreshDraws(0,p)
 eq(p.m[0],'复写');eq(available(p,'复写'),false);eq(p.draws[0],'借用')
 G.s[0].team[1].m=['抓挠'];duel7('聚能');eq(p.drawTurn,2)
 eq(G.s[0].team[1].drawTurn,undefined)
 init();p=front(0);q=front(1)
 p.m[0]='隐藏条款';q.m[0]='升龙咆哮'
 resolve([{k:'隐藏条款',n:0},{k:'升龙咆哮',n:0}])
 eq(q.charging,'升龙咆哮');eq(q.m[0],'升龙咆哮');eq(cost(q,q.m[0]),0)
 resolve([{k:'聚能'},{k:'升龙咆哮',n:0}])
 eq(q.m[0],'隐藏条款');eq(q.charging,null)
 const cfg=preset.slice(0,2).map(x=>x.map(build))
 cfg[0][0]=build(4);cfg[1][0]=build(6);fresh(cfg)
 p=front(0);q=front(1);devolve(p);devolve(p);p.m[0]='反弹'
 cast(0,{k:'反弹',n:0},{k:'聚能'},false,[false,false])
 eq(p.moeCount,0);eq(q.moeCount,1);eq(q.stageId,5)
}
console.log('V11 bud triggers, nested draws, charge exchange and excess transfer OK')
{
 init()
 const p=front(0)
 p.m[0]='试飞';mark(G.s[0],'萌芽',3)
 choiceEffect(0,p,front(1),'试飞',false,[false,false])
 eq(p.powerUp.试飞,40)
 p.branch=1;choiceEffect(0,p,front(1),'试飞',false,[false,false])
 eq(p.moreHits.试飞,4)
 clear(G.s[0]);grow(p,'试飞',10);eq(p.powerUp.试飞,50)
}
{
 eq(Object.keys(traits).length,30);eq(new Set(Object.values(traits).map(x=>x.join())).size,30)
 for(const [name,[a,b]] of Object.entries(traits)){
  const p={...build(155),n:name,lv:60}
  eq(a!==b,true)
  const actual=stats(p,true)
  D[p.id].s.forEach((s,i)=>{
   const raw=Math.round((s+p.iv[i]/2)*(i?110:170)/100+(i?10:70))
   eq(actual[i],Math.round(raw*(i===a?1.2:i===b?.9:1))+(i?50:100))
  })
 }
 for(const id of Object.keys(D))eq(new Set(build(+id).m).size,4)
 init();let p=front(0);p.n='聪明';const old=stats(p);p.n='保守';eq(stats(p).join(),old.join())
 p.m[0]='遁地';const bank=G.s[0].team[1]
 resolve([{k:'遁地',n:0,j:1},{k:'抓挠',n:0}]);eq(front(0),bank);eq(p.en,7);eq(p.hp<stats(p)[0],true);eq(bank.hp,stats(bank)[0])
 init();front(0).lock=3;resolve([{k:'遁地',j:1},{k:'聚能'}]);eq(G.s[0].pos,0);eq(G.log.some(x=>x.msg.includes('未脱离 · 禁足')),true)
 init();p=front(0);p.m=['疾风涡轮','乘风','飞羽','抓挠'];eq(available(p,'疾风涡轮'),false)
 cast(0,{k:'疾风涡轮',n:0},{k:'聚能'},false,[false,false]);eq(G.log.some(x=>x.skill==='疾风涡轮'),false)
 for(let j=0;j<3;j++)cast(0,{k:'乘风',n:1},{k:'聚能'},false,[false,false])
 eq(p.windUses,0);eq(G.log.filter(x=>x.skill==='疾风涡轮'&&x.automatic).length,1)
 init();let q=front(1);q.res=.6;q.magic=-.3;q.permanentStats.def=-.2;q.poison=2;q.burn=1;q.speed=-40;q.tax=[{n:2,end:3}]
 const n=minusLayers(q);doubleDebuffs(q);eq(minusLayers(q),2*n);eq(q.res,.6);eq(q.burn,2);eq(q.poison,4)
 init();const team=G.s[0].team
 team[0].m=['抓挠','主轴','啃咬','飞羽'];team[1].m=['锁芯','聚盐','风墙','乘风'];team[0].morphs[3]='飞箭';team[0].draws[2]='取念'
 const last=team.at(-1).m[3];coaster(0)
 eq(team[0].m.join(),[last,'主轴','抓挠','啃咬'].join());eq(team[1].m.join(),'锁芯,飞羽,聚盐,风墙');eq(team[1].morphs[1],'飞箭');eq(team[0].draws[3],'取念')
 console.log('V13 natures, first-turn dig, debuffs, automatic casts and cross-team slots OK')
}
{
 init()
 let p=front(0),q=front(1),sub=G.s[0].team[1]
 p.guard=.5
 const expected=damage(1,'连续爪击')*strikes(q,'连续爪击'),hp=p.hp,subHP=sub.hp
 p.guard=0
 resolve([{k:'遁地',j:1},{k:'连续爪击'}])
 eq(p.hp,hp-expected);eq(sub.hp,subHP);eq(front(0),sub)
 eq(G.log.findLastIndex(x=>x.fx==='hit')<G.log.findLastIndex(x=>x.fx==='swap'),true)
 init();p=front(0);p.hp=1;resolve([{k:'遁地',j:1},{k:'抓挠'}]);eq(front(0),p);eq(p.hp,0);eq(G.s[0].mana,3)
 init();p=front(0);resolve([{k:'遁地',j:1},{k:'石锁'}]);eq(front(0),p)
 init();p=front(0);p.m=['疾风涡轮','乘风','啃咬','抓挠'];p.windUses=2;enter(0,1);enter(0,0);eq(p.windUses,2)
 const fire=(k,b=0)=>{front(0).en=10;cast(0,{k,b,n:0},{k:'聚能'},false,[false,false])}
 fire('乘风');eq(G.log.filter(x=>x.skill==='疾风涡轮').length,1)
 init();p=front(0);q=G.s[0].team[1];q.hp=0;p.m=['抓挠','飞羽','主轴','啃咬'];q.m=['锁芯','藤绞','风墙','聚盐'];coaster(0)
 eq(q.m.join(),'锁芯,啃咬,藤绞,风墙');eq(p.m[2],'主轴');eq(G.s[0].team[2].m[0],'聚盐')
 init();p=front(0);q=front(1);fire('毒孢子');eq(p.poisonGiven,1);eq(power(p,'投毒'),90)
 fire('毒针');eq(p.poisonGiven,2);eq(power(p,'投毒'),115);q.poison=0;eq(power(p,'投毒'),90)
 init();p=front(0);q=front(1);fire('连续毒针');eq(p.poisonGiven,2);eq(q.poison,2)
 init();p=front(0);q=front(1);fire('严霜');eq(p.freezeGiven,1);fire('冷冻');eq(q.surcharge,0);fire('霜降');fire('冷冻');eq(q.surcharge,1)
 init();p=front(0);q=front(1);fire('打喷嚏');eq(p.freezeGiven,3);eq(q.freeze,3)
 init();p=front(0);q=front(1);fire('咆哮');eq(p.debuffGiven,2);eq(power(p,'恋恋不舍'),110);fire('毒孢子');eq(power(p,'恋恋不舍'),140);fire('咆哮');enter(0,1);enter(0,0);eq(power(p,'恋恋不舍'),140)
 init();p=front(0);q=front(1);q.magic=.4;q.speed=30;q.combo=2;q.def=-.2;q.grass=true;fire('毒雾');eq(q.poison,9);eq(q.magic,0);eq(q.def,-.2);eq(q.grass,true);eq(p.poisonGiven,1)
 init();q=front(1);q.atk=.4;mark(G.s[1],'攻击',2);negative(G.s[0],'中毒');fire('吹散',1);eq(q.atk,.4);eq(G.s[1].layers,1);eq(G.s[0].bad,'');fire('吹散');eq(q.atk,0);eq(G.s[1].layers,1)
 console.log('V14 delayed dig, KO, wind carry, fainted slots, status applications, conversions and dispel OK')
}
{
 init();const p=front(0),q=front(1);G.weather='暴风雪';roundExtras(1,q);eq(q.freeze,2);eq(p.freezeGiven,undefined)
 G.weather='雷鸣';roundExtras(1,q);eq(p.debuffGiven,undefined)
 const id=Object.keys(D).find(id=>D[id].t.includes(12));q.id=+id;inflict(q,'poison',5,p);eq(p.poisonGiven,undefined);eq(q.poison,0)
 init();front(0).m=['投毒','冷冻','恋恋不舍','毒雾'];const seed=G.seed
 for(const k of front(0).m)if(attack(k))forecast(0,k)
 eq(G.seed,seed);eq(front(0).debuffGiven,undefined)
 console.log('V14 immunity, weather attribution and preview purity OK')
}
{
 const fire=k=>cast(0,{k,n:0},{k:'聚能'},false,[false,false])
 init();let p=front(0),q=front(1)
 p.m=['欺诈契约','抓挠','水炮','炎打'];p.permanentStats.def=-.4;p.permW=40;p.burn=5;p.lock=3;p.atk=-.3;p.grass=true
 q.permanentStats.magic=.7;q.poison=4;q.freeze=3;q.permSaving=2;q.speed=60;q.tax=[{n:2,end:4}]
 mark(G.s[0],'萌芽',3);mark(G.s[1],'光合',2);negative(G.s[1],'暗涌');negative(G.s[0],'降灵')
 const marks=()=>JSON.stringify(G.s.map(s=>[s.mark,s.layers,s.bad,s.badCount])),before=marks()
 fire('欺诈契约');eq(marks(),before);eq(p.grass,true);eq(q.grass,false);eq(p.en,7);eq(q.en,10)
 eq(p.poison,4);eq(p.freeze,3);eq(p.lock,0);eq(p.burn,0);eq(q.burn,5);eq(q.lock,3);eq(q.poison,0);eq(q.freeze,0)
 eq(q.atk,-.3);eq(p.speed,60);eq(p.permSaving,2);eq(q.permW,40);eq(p.tax[0].n,2);eq(q.tax.length,0)
 enter(0,1);enter(1,1);eq(p.speed,0);eq(p.poison,0);eq(p.permanentStats.magic,.7);eq(q.permanentStats.def,-.4);eq(q.permW,40)
 function cleanse(seed){
  init();G.seed=seed;const x=front(1);x.atk=.6;x.magic=.4;x.speed=-30;x.grass=true;x.burn=4
  fire('消毒法');eq(removableLayers(x),5);eq(x.speed,-30);eq(x.grass,true);eq(x.burn,4)
  return [x.atk,x.magic,G.seed].join()
 }
 eq(cleanse(8),cleanse(8));eq(new Set(Array.from({length:40},(_,i)=>cleanse(i).split(',').slice(0,2).join())).size>1,true)
 init();q=front(1);q.heat=4;q.chain=true;q.flat=20;randomDispel(q,5);eq(removableLayers(q),0);eq(q.heat,0);const seed=G.seed;randomDispel(q,5);eq(G.seed,seed)
 function reflect(seed){
  init();G.seed=seed;p=front(0);p.m=['漫反射','炎打','花火','水炮'];fire('漫反射');fire('漫反射')
  eq(power(p,'水炮'),180);eq(power(p,'花火')+power(p,'炎打'),235)
  return JSON.stringify(p.reflected)
 }
 eq(reflect(5),reflect(5));eq(reflect(5)!==reflect(12345),true)
 init();p=front(0);p.m=['漫反射','炎打','炎打','火焰护盾'];mark(G.s[0],'萌芽',2);fire('漫反射')
 const values=()=>p.m.map((k,n)=>atSlot(p,n,()=>reflectedPower(p,k)))
 const old=values();eq(old[1]+old[2],55);eq(old[3],0);changeSlots(p,orderedSlots(p,[0,2,1,3]),0,'测试');eq(values()[1],old[2]);eq(values()[2],old[1])
 enter(0,1);eq(Object.keys(p.reflected).length,0)
 console.log('V15 contract, persistent stages, marks, seeded layer removal, per-type stacking and duplicate slots OK')
}
{
 const fire=(k,ok=false,b=0)=>{front(0).en=10;cast(0,{k,n:0,j:1,b},{k:ok?'风墙':'聚能'},ok,[false,false])}
 init();let p=front(0),q=front(1)
 eq(counter('重组','风墙'),true);fire('重组');fire('重组');eq(phantomRate(p),1);fire('重组',true);fire('重组',true);eq(phantomRate(p),4)
 q.hp=20000;q.guard=.5;const k='连续爪击',n=strikes(p,k),base=damage(0,k),bonus=extraPhantom(0,k),pred=forecast(0,k)
 eq(n,2);eq(pred,base*2+bonus);eq(phantomRate(p),4);fire(k);eq(20000-q.hp,pred);eq(phantomRate(p),0);eq(G.log.filter(e=>e.msg.includes('追加一段')).length,1)
 init();p=front(0);q=front(1);fire('热身');fire('热身');fire('热身',true);eq(p.heat,2);eq(p.heatHigh,1);fire('重组');eq(p.heatHigh,1);fire('抓挠');eq(p.heatHigh,0);eq(phantomRate(p),0)
 init();p=front(0);q=front(1);fire('重组');giveStars(0,3);q.hp=20000;let expect=forecast(0,'连续爪击');fire('连续爪击');eq(q.hp,20000-expect);eq(stars(G.s[1]),0)
 init();let s=G.s[0],o=G.s[1];mark(o,'光合',2);negative(s,'暗涌');const seed=G.seed;fire('薄纱环',false,1);const first=s.mark;G.seed=seed;fire('薄纱环',false,1);eq(s.mark,first);eq(s.layers,2);eq(s.bad,'暗涌');eq(o.layers,2)
 const good=new Set(),bad=new Set();for(let n=0;n<300;n++){veilMark(0,true);veilMark(0,false);good.add(s.mark);bad.add(o.bad)}eq(good.size,8);eq(bad.size,6);eq(o.mark,'光合');eq(s.bad,'暗涌')
 init();fire('观测者效应');p=front(0);eq(p.mask,'月陨星');eq(title(p),'月陨星');cast(0,{k:'聚能'},{k:'地刺'},false,[true,false]);eq(p.mask,'月陨星');fire('聚能');eq(p.mask,'')
 init();const withTrait=t=>+Object.keys(D).find(id=>D[id].p===t);front(0).id=withTrait('木桶戏法');enter(0,1);eq(front(0).mask,'木桶');G.s[1].team[1].id=withTrait('博物');enter(1,1);eq(front(0).mask,'')
 console.log('V16 marks, stacked single phantom, star forecast, disguises and reveal OK')
}
{
 const fire=k=>cast(0,{k,n:front(0).m.indexOf(k)},{k:'聚能'},false,[false,false])
 init();let p=front(0);p.heat=2;p.heatHigh=1;eq(heatFactor(p),5);const d=damage(0,'抓挠');p.heat=0;p.heatHigh=0;eq(Math.abs(5*damage(0,'抓挠')-d)<=3,true)
 init();p=front(0);p.id=81;p.m=['雷暴','踏雷','超导','电弧'];front(1).hp=20000
 eq(power(p,'雷暴'),95);eq(cost(p,'雷暴'),1);forecast(0,'雷暴');eq(G.s[0].bursts.length,0)
 fire('雷暴');eq(G.s[0].bursts.join(),'p40');eq(G.s[1].bursts.length,0)
 enter(0,1);enter(0,0);eq(power(p,'雷暴'),145);eq(cost(p,'雷暴'),2);fire('雷暴');eq(G.s[0].bursts.length,1)
 const log=G.log.filter(e=>e.skill==='雷暴');eq(log[0].burst.join(),'p40');eq(log[1].burst.join(),'p40,p40');eq(log[1].paid,2)
 enter(0,1);front(0).m[0]='引雷';fire('引雷');eq(G.s[0].bursts.join(),'p40,p20');enter(0,0);eq(power(p,'雷暴'),175)
 const entries=p.entries;resolve([{k:'踏雷'},{k:'风墙'}]);eq(p.entries,entries+1);eq(p.thunderEffects.join(),'p40,p20');eq(burstPlan(p,'电弧').power,140)
 resolve([{k:'聚能'},{k:'聚能'}]);eq(burstPlan(p,'电弧').power,0)
 init();p=front(0);G.s[0].bursts=['p40','cheap'];p.m=['踏雷','炎打','抓挠','电弧'];resolve([{k:'踏雷'},{k:'聚能'}]);eq(p.thunderEffects.length,1);eq(p.entries,2)
 init();p=front(0);p.m=['疾风连袭','翼击','羽化加速','飞羽'];front(1).hp=20000
 fire('羽化加速');fire('羽化加速');fire('翼击');eq(p.swiftHistory.join(),'羽化加速,翼击');eq(cost(p,'疾风连袭'),2)
 enter(0,1);enter(0,0);p.en=2;let start=G.log.length;fire('疾风连袭');eq(p.en,0);eq(cost(p,'疾风连袭'),3);eq(p.flat,20);eq(p.swiftHistory.length,2)
 let events=G.log.slice(start).filter(e=>e.skill);eq(events.map(e=>e.skill).join(),'疾风连袭,羽化加速,翼击');eq(events.map(e=>e.paid).join(),'2,0,0')
 init();p=front(0);p.id=152;p.m=['疾风连袭','抓挠','翼击','龙卷风'];let ally=G.s[0].team[1];ally.id=152;ally.m[0]='抓挠';eq(isSwift(p,'抓挠'),true);fire('抓挠');eq(p.swiftHistory[0],'抓挠')
 init();p=front(0);p.m=['雷暴','踏雷','翼击','疾风连袭'];p.id=81;cast(0,{k:'雷暴'},{k:'聚能'},false,[true,false]);eq(G.s[0].bursts.length,0)
 console.log('V17 heat, lion history, team isolation, step return, swift history and cost OK')
}
{
 init();const p=front(0);p.id=81;p.m=['雷暴','踏雷','抓挠','电弧'];front(1).hp=10000
 for(let n=0;n<3;n++)resolve([{k:'雷暴',n:0},{k:'聚能'}])
 const shots=G.log.filter(e=>e.skill==='雷暴')
 eq(shots.map(e=>e.burstPower).join(),'40,90,90');eq(shots.map(e=>e.paid).join(),'1,2,2');eq(p.entries,1);eq(G.s[0].bursts.join(),'p40')
 init();const a=front(0);a.m=['翼击','疾风连袭','风墙','羽化加速'];a.swiftHistory=['翼击','羽化加速'];a.en=1
 cast(0,{k:'疾风连袭',n:1},{k:'聚能'},false,[false,false]);eq(a.en,1);eq(a.flurryUses,0)
 init();const b=front(0);b.m=['双联脉冲','雷暴','抓挠','超导'];front(1).hp=10000
 resolve([{k:'双联脉冲',n:0},{k:'聚能'}]);eq(G.s[0].bursts.join(),'repeat');b.en=10
 resolve([{k:'雷暴',n:1},{k:'聚能'}]);eq(G.log.filter(e=>e.skill==='雷暴').length,2)
 console.log('V17 consecutive turns, repeat and insufficient energy OK')
}
{
 for(const [x,y] of [[-1,60],[0,60],[1,80],[30,80],[31,100],[60,100],[61,120],[90,120],[91,140],[120,140],[121,150],[150,150],[151,160],[180,160],[181,170],[210,170],[211,180],[240,180],[241,190],[270,190],[271,200],[999,200]])eq(gapPower(x),y)
 const fire=k=>cast(0,{k,n:0},{k:'聚能'},false,[false,false])
 for(const [en,v] of [45,70,90,110,135,155,165,180,190,200,210,210].entries()){
  init();const p=front(0),q=front(1);p.m[0]='魔能爆';p.en=en;q.hp=5000;eq(cost(p,'魔能爆'),en);eq(power(p,'魔能爆'),v);const predicted=forecast(0,'魔能爆');fire('魔能爆');eq(q.hp,5000-predicted);eq(p.en,0)
 }
 init();let p=front(0),q=front(1);p.m=['折射','电弧','齿轮扭矩','水炮'];fire('折射');eq(p.def,.3);eq(p.res,0);eq(p.speed,20);eq(p.wet,1)
 p.m=['折射','花火','炎打','毒针'];fire('折射');eq(q.burn,4);eq(q.poison,2)
 eq(Object.keys(weightRanges).length,540);for(const id in D)eq(petWeight(build(+id))>0,true)
 p.weights={[p.id]:1};for(const [diff,w] of [[0,20],[3.99,20],[4,40],[14,60],[30,80],[60,100],[120,120]]){q.weights={[q.id]:diff+1};eq(basePower18(p,'砂糖弹球'),w)}
 const setup=(id,ball,seed=7)=>{const a=preset.slice(0,2).map(t=>t.map(build));a[0][0]={...build(id),ball};fresh(a,seed);p=front(0);q=front(1)}
 for(const [n,b] of ballNames.entries()){
  setup(319,b);eq(p.ballEffect.includes(b),true)
  if(n<3){eq(p.atk,(n+1)/20);eq(p.speed,Math.round(stats({...p,speed:0},true)[5]*(n+1)/20))}
  if(n===3){eq(p.flat,20);eq(q.magic,-.3)}
  if(n===4){eq(p.atk,.4);eq(q.res,-.4)}
  if(n===5)eq(p.magic,.4)
  if(n===6){eq(p.combo,1);eq(p.wet,1)}
  if(n===7){eq(p.drain,.3);eq(q.en,9)}
  if(n===8){eq(q.burn,4);eq(q.freeze,1)}
  if(n===9){eq(p.speed,50);eq(q.poison,1)}
  if(n===10){eq(q.combo,-2);eq(q.def,-.4);eq(q.speed,-40)}
  if(n===11){eq(p.res,.3);eq(p.def,.3);eq(stars(G.s[1]),1)}
  if(n===12)eq(softPool.length,18)
 }
 for(const id of [491,492]){const faces=new Set();for(let j=1;j<130;j++){setup(id,null,j*1049);faces.add(diceFace(p))}eq(faces.size,id===491?6:20)}
 for(let n=1;n<=20;n++){
  setup(492);p.roll=0;p.en=q.en=6;p.hp=q.hp=180;const sp=stats(q)[5];p.roll=n
  if(n===2)eq(power(q,'抓挠'),55)
  if(n===4)eq(cost(q,'水炮'),4)
  if(n===5)eq(strikes(q,'连续爪击'),1)
  if(n===8)eq(strikes(q,'连续爪击'),4)
  if(n===9)eq(attackBoost(q,true),-.5)
  if(n===12||n===13)eq(attackBoost(q,n===13),.5)
  if(n===14||n===15)eq(defenseBoost(q,n===15),-.8)
  if(n===16)eq(stats(q)[5],sp+50)
  if(n===17){p.m[0]='抓挠';fire('抓挠');eq(p.hp>180,true)}
  if(n===18)eq(defenseBoost(q,false),.5)
  diceAfter(0);diceEnd()
  if(n===1){eq(p.en,4);eq(q.en,7);eq(p.hp<180&&q.hp>180,true)}
  if(n===3)eq(q.burn,6)
  if(n===6)eq(q.freeze,2)
  if(n===7)eq(q.poison,2)
  if(n===10)eq(q.en,4)
  if(n===11)eq(q.hp>180,true)
  if(n===19){eq(stars(G.s[0]),2);eq(stars(G.s[1]),2)}
  if(n===20){eq(p.en,8);eq(q.en,5);eq(p.hp>180&&q.hp<180,true)}
  enter(0,1);eq(diceCount(n,q),0)
 }
 console.log('V18 thresholds, all energies, refraction, weight, 13 balls and all dice outcomes OK')
}
{
 const id=k=>+Object.keys(D).find(i=>D[i].p===k),pet=k=>build(id(k))
 function setup(a,b='野性感官',reserve=[]){
  const first=[pet(a),...reserve.map(pet),...preset[0].map(build)].slice(0,6)
  fresh([first,[pet(b),...preset[1].slice(1).map(build)]],42,[0,1]);return [front(0),front(1)]
 }
 const use=(k,ok=false)=>{const p=front(0);p.m[0]=k;p.en=10;cast(0,{k,n:0},{k:ok?'聚能':'换位'},ok,[false,false])}
 let [p,q]=setup('野性感官','野性感官',['慢热型','结晶水','散热','淬炼火','盘根木']);let team=G.s[0].team
 eq(team.slice(1,4).map(x=>x.en).join(),'0,0,0');eq(team[5].hp,Math.round(stats(team[5])[0]*.1))
 use('地刺',true);use('炎打');use('霜降');use('光合作用');eq(team.slice(1,4).map(x=>x.en).join(),'5,3,3');eq(team[4].atk,.1);eq(team[4].speed,10);eq(team[5].hp>stats(team[5])[0]*.3,true)
 enter(0,3);enter(0,0);use('炎打');eq(team[3].en,3)
 for(const [a,t] of [['茶多酚','parasite'],['美拉德反应','burn'],['吉利丁片','freeze']]){
  setup(a);team=G.s[0].team;team[1].hp=30;enter(0,1);const x=front(0);eq(x.immunity,t);if(t==='parasite'){parasite(x,3);eq(x.hp>30,true)}else inflict(x,t,4);eq(x[t],0);enter(0,2);eq(x.immunity,'')
 }
 ;[p,q]=setup('冰封');eq(cost(q,'水炮'),6);enter(0,1);eq(cost(q,'水炮'),5)
 ;[p,q]=setup('毒牙');use('毒孢子');eq(q.speed,-40);eq(q.atk,-.4)
 ;[p,q]=setup('加个雪球');use('霜降');eq(q.freeze,6)
 ;[p,q]=setup('捉迷藏');use('霜降');eq(q.surcharge,1)
 ;[p,q]=setup('高吹雪');use('严霜');use('霜降');eq(G.duration,5);G.duration=2;use('霜降');eq(G.duration,2)
 ;[p,q]=setup('大雪球');use('霜降');use('霜降');eq(q.freeze,8);use('严霜');eq(q.freeze,20);eq(p.nextPair.length,0)
 ;[p,q]=setup('大火球');q.hp=5000;use('炎打');use('花火');eq(p.skipCharge,true)
 ;[p,q]=setup('野性感官','扎手');use('连续爪击');eq(G.s[0].badCount,1);eq(G.s[0].bad,'棘刺')
 ;[p,q]=setup('野性感官','坚韧铠甲');use('连续爪击');eq(G.log.filter(x=>x.msg.startsWith('奉献')).length,2)
 ;[p,q]=setup('石头大餐');p.en=0;const hp=p.hp;eq(available(p,'水炮'),true);cast(0,{k:'水炮'},{k:'聚能'},false,[false,false]);eq(hp-p.hp,Math.round(hp*.25))
 ;[p,q]=setup('营养液泡');gain(p,'atk',.2);eq(p.atk,.4);gain(p,'speed',20);eq(p.speed,40)
 ;[p,q]=setup('整点报时');p.spent=12;p.hp=1;end19(0,p);eq(p.hp,stats(p)[0]);p.hp=1;end19(0,p);eq(p.hp,1)
 ;[p,q]=setup('戏耍');const old=q.hp;p.hp=1;recover(p,20);eq(p.hp,1);eq(q.hp,old-20)
 ;[p,q]=setup('沙滩节拍');use('水弹');eq(cost(p,'藤绞'),1);use('聚能');eq(cost(p,'藤绞'),4)
 ;[p,q]=setup('付给恶魔的赎价');q.hp=1;use('抓挠');eq(G.s[1].mana,2)
 for(const [a,passes] of [['陨落',0],['双向光速',2],['复方汤剂',2]]){
  ;[p,q]=setup(a);q.poison=2;q.lock=3;q.cd=2;const before=q.hp;resolve([{k:'聚能'},{k:'聚能'}]);eq(before-q.hp,Math.round(before*.06)*passes);eq(q.lock,2);eq(q.cd,1)
 }
 for(const key of Object.keys(wishElements)){
  ;[p,q]=setup('最好的伙伴');p.route=Object.keys(forms).find(k=>forms[k].p===key);applyItem(0);eq(skillType(p.m[0]),wishElements[key]);eq(cost(p,p.m[0]),2)
 }
 ;[p,q]=setup('野性感官');p.formKey=Object.keys(forms).find(k=>forms[k].p==='烈冰钻');q.m=['月蚀','水炮','彼岸之手','离岸流'];eq(Number.isFinite(stats(p)[5]),true)
 console.log('V19 reserve, immunities, debuffs, counters, multi-hit, healing, timing and leader forms OK')
}
{
 const pet=a=>build(typeof a==='number'?a:+Object.keys(D).find(i=>D[i].p===a))
 function setup(a,b='野性感官',reserve=[]){
  fresh([[pet(a),...reserve.map(pet)],[pet(b)]],19,[0,1])
  for(const p of [front(0),front(1)])p.m=['水炮','水弹','防御','地刺']
  return [front(0),front(1)]
 }
 const duel=(a='聚能',b='聚能')=>resolve([{k:a},{k:b}])
 let [p,q]=setup('对流');p.wet=2;eq(cost(p,'水炮'),7);p.surcharge=3;eq(cost(p,'水弹'),0)
 ;[p,q]=setup('倾轧');p.wet=1;eq(cost(p,'水炮'),3);p.surcharge=3;eq(cost(p,'水炮'),9)
 ;[p,q]=setup('基因编辑');duel('水炮','地刺');eq(cost(p,'水弹'),8);duel();eq(cost(p,'水炮'),0)
 ;[p,q]=setup('石天平');duel('水炮','水弹');eq(q.en,5)
 ;[p,q]=setup('上锁');duel('聚能','水弹');eq(available(q,'水弹'),false);duel();eq(available(q,'水弹'),true)
 ;[p,q]=setup('威慑');duel('地刺');eq(p.atk,.3);eq(p.magic,.3);eq(q.until.聚能,undefined);eq(available(q,'聚能'),true)
 ;[p,q]=setup('威慑');q.m[0]='提气';duel('地刺','提气');eq(q.until.提气,4);eq(available(q,'提气'),false)
 const queen=build(192),cat21=build(164)
 queen.m=['提气','一拳','矿物置换','陨石'];cat21.m=['地刺','截拳','防御','加固']
 fresh([[queen,build(1)],[cat21,build(1)]],42,[0,0])
 duel('提气');duel('一拳','防御');duel('矿物置换');duel('聚能','地刺')
 eq(front(0).en,0);eq(front(0).lock,2);eq(available(front(0),'聚能'),true);duel();eq(front(0).en,5)
 ;[p,q]=setup('野性感官','逐魂鸟');eq(forecast(0,'水弹'),0);eq(forecast(0,'水炮')>0,true)
 ;[p,q]=setup('野性感官','惊吓');p.en=5;eq(forecast(0,'水炮'),0);let hp=q.hp;cast(0,{k:'水炮'},{k:'聚能'},false,[false,false]);eq(q.hp,hp)
 ;[p,q]=setup('野性感官','野性感官',['盗魂铃']);duel();duel();duel();enter(0,1);p=front(0);eq(p.en,15);energy(p,-2);eq(p.en,13);energy(p,-10);energy(p,5);eq(p.en,4)
 ;[p,q]=setup('起飞加速');eq(isSwift(p,'水炮'),true);p.formKey='233-2';eq(priority(p,'水炮','水弹'),1);duel('水炮');eq(isSwift(p,'水炮'),false)
 ;[p,q]=setup('嫉妒');p.charging='水炮';p.chargeSlot=0;eq(available(p,'水弹'),true);eq(available(p,'聚能'),false);p.formKey='204-2';eq(defenseBoost(p,true),1);eq(defenseBoost(p,false),1)
 ;[p,q]=setup(34);hurt(0,9999,q);eq(p.stageId,33);hurt(0,9999,q);eq(p.stageId,32);hurt(0,9999,q);eq(p.hp,0)
 ;[p,q]=setup(79);for(let j=0;j<5;j++)devolve(p);eq(p.moeCount,5);restoreStage(p);eq(p.moeCount,4)
 ;[p,q]=setup(361);devolve(p);eq(p.moeCount,1);devolve(p);eq(p.moeCount,0)
 ;[p,q]=setup('迎宾','野性感官',[34]);enter(0,1);eq(front(0).moeCount,1)
 ;[p,q]=setup('换牙');cleanMinus(p);eq(p.permanentStats.atk,0);for(let j=0;j<2;j++){p.poison=3;cleanMinus(p)}eq(p.permanentStats.atk,.5)
 ;[p,q]=setup('嫁祸');p.hp=Math.floor(p.hp/2);eq(strikes(p,'水炮'),5)
 for(const [a,k] of [['腾挪','地刺'],['好象坏象','摇篮曲'],['保卫','防御']]){
  ;[p,q]=setup(a);p.hp=30;p.en=1;chess20(p,k,true)
  if(a==='保卫'){eq(trait(p),a);chess20(p,k,true)}
  eq(p.id,192);eq(p.hp,stats(p)[0]);eq(p.en,10);eq(trait(p),'渗透')
 }
 ;[p,q]=setup('变形活画');let sp=stats(p)[5];q.atk=.4;eq(stats(p)[5],sp+20);eq(traitPower19(p,5),.4)
 ;[p,q]=setup('绒粉星光');q.line=20;eq(traitPower19(p,5),1);q.route='1-2';eq(traitPower19(p,5),0)
 ;[p,q]=setup('风速仪');p.m=[Object.keys(gear).find(k=>gear[k]===1),'水炮','水弹','地刺'];p.driveTotal=7;changeSlots(p,newOrder(p),0,'测试');eq(G.s[0].mark,'风起')
 ;[p,q]=setup('焰色反应');q.burn=5;duel();eq(q.poison,3);eq(q.burn,2)
 ;[p,q]=setup('煤渣草');q.burn=4;duel();eq(q.burn,6)
 ;[p,q]=setup('蚀刻');q.poison=5;duel();eq(q.poison,1);eq(G.s[1].badCount,2)
 ;[p,q]=setup('野性感官','野性感官',['星地善良']);p.en=5;duel('水炮');eq(trait(front(0)),'星地善良')
 ;[p,q]=setup('得寸进尺');G.weather='雨天';eq(attackBoost(p,true),1)
 ;[p,q]=setup('张弛有度');G.weekend=true;eq(attackBoost(p,true),.4);G.weekend=false;eq(defenseBoost(p,false),.4)
 ;[p,q]=setup('预警');p.hp=1;G.r++;let speed=stats(p)[5];warnings20();warnings20();eq(stats(p)[5],speed+50)
 p.route='122-2';applyItem(0);eq(p.atk,.5);eq(p.magic,.5)
 ;[p,q]=setup('野性感官','野性感官',['猫精灵的礼物'])
 attributeMove(0,p,q,'马步');p.branch=1;attributeMove(0,p,q,'补觉');eq(G.s[0].history19.pairs||0,0)
 attributeMove(0,p,q,'马步');enter(0,1);eq(front(0).atk,.4)
 for(const a of ['惊吓','逐魂鸟']){
  ;[p,q]=setup('野性感官',a);p.en=a==='惊吓'?5:10;p.phantom=1;giveStars(1,4)
  const k=a==='惊吓'?'水炮':'水弹',before=q.hp
  eq(forecast(0,k),0);cast(0,{k},{k:'聚能'},false,[false,false]);eq(q.hp,before);eq(stars(G.s[1]),0)
 }
 for(const boss of [false,true]){
  ;[p,q]=setup('嫉妒');if(boss)p.formKey='204-2'
  p.m=['龙吟','水弹','龙之利爪','防御'];p.charging='龙吟';p.chargeSlot=0
  eq(requiresCharge(p,'龙之利爪'),true);eq(cost(p,'龙吟'),0)
  cast(0,{k:'水弹',n:1},{k:'聚能'},false,[false,false]);eq(p.charging,null);eq(p.chargeSlot,null);eq(defenseBoost(p,false),0)
 }
 ;[p,q]=setup('煤渣草');q.burn=5;duel();eq(q.burn,8)
 ;[p,q]=setup('野性感官');p.en=0;p.until.聚能=3;p.m.fill('水炮');eq(ai(0).k,'等待');duel('等待');eq(p.en,0)
 for(const [id,d] of Object.entries(D)){
  if(!traits20.has(d.p))continue
  fresh([[build(+id),build(34)],[build(1),build(155)]],+id,[0,1])
  for(let r=0;r<5&&front(0).hp&&front(1).hp&&!G.end;r++){
   resolve([ai(0),ai(1)])
   for(const x of [front(0),front(1)])eq(Number.isFinite(x.hp+x.en),true)
  }
 }
 console.log('V20',traits20.size,leaders20.length,'traits OK')
}
{
 const pet=a=>build(typeof a==='number'?a:+Object.keys(D).find(i=>D[i].p===a))
 function setup(a,b='野性感官',extras=[1,34]){
  fresh([[pet(a),...extras.map(pet)],[pet(b),pet(1)]],27,[0,1])
  return [front(0),front(1)]
 }
 function use(k,b=0,j=1,other='聚能'){
  const p=front(0);p.m[0]=k;resolve([{k,n:0,b,j},{k:other}])
 }
 let [p,q]=setup('防过载保护');use('聚能',0,2);eq(G.s[0].pos,2)
 ;[p,q]=setup('警惕');p.en=5;use('水炮');eq(G.s[0].pos,1)
 ;[p,q]=setup('奔波命');use('防御',0,2,'水炮');eq(G.s[0].pos,2);eq(front(0).hp,stats(front(0))[0])
 ;[p,q]=setup('哨兵');p.hp=1;q.m[0]='水炮';G.r++;warnings20();eq(p.warnedAt,G.r);use('聚能');eq(G.s[0].pos,1)
 ;[p,q]=setup('防过载保护');p.lock=3;use('聚能');eq(G.s[0].pos,0)
 ;[p,q]=setup('盲从');p.m=['复写','复写','取念','取念'];eq(legalSlots21(p),true);p.m=['水炮','水炮','防御','复写'];eq(legalSlots21(p),false);eq(cost(p,'水炮'),3)
 ;[p,q]=setup('留学生');eq(cost(p,'水炮'),7)
 ;[p,q]=setup('野性感官','魔术帽');use('水炮');eq(p.morphs[0],'水炮');eq(skillType(p.m[0]),5);morph(0,p,q,p.m[0],false);eq(p.m[0],'水炮')
 ;[p,q]=setup(120);p.formKey='120-3';p.m[0]='虫击';morph(0,p,q,'虫击',false);eq(p.m[0],'虫鸣');eq(power(p,'虫鸣'),M.虫鸣[1]+20)
 ;[p,q]=setup('系统发育');const reserves=G.s[0].team.slice(1)
 for(const x of reserves){x.en=0;x.hp=1}
 p.en=8;energy(p,5);eq(reserves.reduce((n,x)=>n+x.en,0),2);p.hp-=14;recover(p,26);eq(reserves.reduce((n,x)=>n+x.hp,0),16)
 ;[p,q]=setup('展翅');p.m[0]='抓挠';eq(skillType('抓挠',p),15);eq(skillType('抓挠',q),2);let dmg=damageMods(q,p,'水炮',true);q.firstStrike=true;eq(damageMods(q,p,'水炮',true),1.25*dmg)
 ;[p,q]=setup('光度换算');let old=p.hp;use('火焰箭',1);eq(p.hp,old-Math.round(old*.15));eq(p.lightPower,30);enter(0,1);enter(0,0);eq(power(p,'光球'),M.光球[1]+30)
 for(let b=0;b<4;b++){
  ;[p,q]=setup('异类');p.hp=25;p.m[0]='试飞';eq(choices21(p,'试飞').length,4)
  use('试飞',b);eq(p.en,b>=2?7:8);eq(p.hp>25,b>=2);eq(p.powerUp.试飞||0,b%2?0:10);eq(p.moreHits.试飞||0,b%2?1:0)
 }
 ;[p,q]=setup('衡量');q.atk=.3;q.magic=-.2;enter(0,1);enter(0,0);eq(p.atk,.3);eq(p.magic,0)
 q.m[0]='提气';let prev=q.atk;use('聚能',0,1,'提气');eq(p.atk,.3+(q.atk-prev));eq(p.flat,40)
 ;[p,q]=setup('王子的诺言');gain(p,'atk',.2);gain(p,'magic',.3);eq(p.wet,1);inflict(p,'poison',2);inflict(p,'burn',2);eq(p.surcharge,1)
 G.r++;gain(p,'atk',.2);eq(p.wet,2)
 ;[p,q]=setup('长久保存制法');p.en=0;q.en=2;cast(0,{k:'聚能',b:1},{k:'换位'},false,[false,false]);eq(p.en,2);eq(q.en,0)
 for(const [a,b] of [['洁癖','野性感官'],['野性感官','孤傲']]){
  ;[p,q]=setup(a,b);p.permanentStats.atk=.3;p.poison=4;p.lock=2;p.def=-.4;mark(G.s[0],'萌芽',2);enter(0,1);const x=front(0)
  eq(x.permanentStats.atk,.3);eq(x.poison,4);eq(x.lock,2);eq(x.def,-.4);eq(G.s[0].layers,2);eq(p.permanentStats.atk,0)
 }
 ;[p,q]=setup('瞳中倒影');p.hp=1;enter(0,1);eq(p.hp,stats(p)[0]);eq(front(0).hp<=2,true)
 ;[p,q]=setup('瞳中倒影');p.hp=0;enter(0,1);eq(p.hp,0);eq(front(0).hp,stats(front(0))[0])
 ;[p,q]=setup('灰色肖像');q.burn=1;q.poison=2;q.freeze=1;q.speed=-20;p.m[0]='连续爪击'
 cast(0,{k:'连续爪击'},{k:'聚能'},false,[false,false]);eq(q.burn,4);eq(q.poison,5);eq(q.freeze,4);eq(q.speed,-50)
 ;[p,q]=setup('扫拖一体');let side=G.s[1];mark(side,'萌芽',1);negative(side,'中毒');sweep21(0,p);eq(side.layers+side.badCount,1);sweep21(0,p);eq(side.layers+side.badCount,0)
 for(const id of [416,417]){
  ;[p,q]=setup(id);q.m[0]='防御';p.m[0]='驱赶';q.guard=.7
  p.branch=0;const first=damage(0,'驱赶');p.branch=id===416?1:0;const second=damage(0,'驱赶')
  p.branch=0;q.guard=0;const hp=q.hp;use('驱赶',0,1,'防御');eq(hp-q.hp,first+second)
  eq(p.en,4);eq(available(p,'驱赶'),false);eq(G.log.filter(e=>e.skill==='驱赶').map(e=>e.branch).join(),id===416?'0,1':'0,0')
  ;[p,q]=setup(id,'威慑');q.m[0]='地刺';use('马步',0,1,'地刺')
  eq(p.en,7);eq(G.log.filter(e=>e.skill==='马步').map(e=>e.branch).join(),id===416?'1':'0');eq(p.until.马步,4)
  ;[p,q]=setup(id);p.en=3;use('驱赶');eq(p.en,0);eq(G.log.filter(e=>e.skill==='驱赶').length,1)
 }
 ;[p,q]=setup('换碟')
 for(const [k,v] of Object.entries(discPower21)){
  p.m[0]=k;eq(power(p,k),M[k][1]+v);morph(0,p,q,k,false);eq(skillType(p.m[0]),skillType(k));eq(morphSource(p,p.m[0]),k);morph(0,p,q,p.m[0],false);eq(p.m[0],k)
 }
 gearRules.night=true;gearRules.environment=3
 ;[p,q]=setup('安眠');eq(cost(p,'水炮'),7);p.hp=1;p.en=0;end20(0,p);eq(p.en,1);eq(p.hp,1+Math.round(stats(p)[0]*.05))
 ;[p,q]=setup('秋收');eq(traitPower19(p,19),.5)
 gearRules.environment=5;gearRules.night=false
 ;[p,q]=setup('得寸进尺');eq(attackBoost(p,false),1);gearRules.environment=0
 for(const [id,d] of Object.entries(D)){
  if(!traits21.has(d.p))continue
  fresh([[build(+id),build(1)],[build(164),build(34)]],+id,[0,1])
  for(let r=0;r<6&&front(0).hp&&front(1).hp&&!G.end;r++){
   resolve([ai(0),ai(1)])
   for(const x of [front(0),front(1)])eq(Number.isFinite(x.hp+x.en),true)
  }
 }
 console.log('V21 trait checks',traits21.size,leaders21.length)
}
{
 const base=id=>({...build(id),m:['抓挠','防御','水炮','提气']})
 const setup22=(id,line=0)=>{fresh([[{...base(id),line},base(1)],[base(1),base(2)]],22,[0,1]);return [front(0),front(1)]}
 const expected={2:'flat 40',4:'qburn 6',5:'wet 2',6:'magic 0.8',8:'qspeed -60 qcombo -3',9:'qfreeze 2',10:'qres -0.8',11:'speed 100',12:'qpoison 2',13:'qdef -0.8',14:'atk 0.8',15:'combo 3',16:'qatk -0.6 qmagic -0.6',17:'qen 8',18:'drain 0.5',19:'def 0.6 res 0.6'}
 for(const t of bloods[59]){
  const [p,q]=setup22(59,t)
  if(t===20){eq(stars(G.s[1]),2);continue}
  if(t===3){p.hp=1;enter(0,1);enter(0,0);eq(p.hp,1+Math.round(stats(p)[0]*.2));continue}
  const fields=expected[t].split(' ')
  for(let n=0;n<fields.length;n+=2){const key=fields[n];eq(key.startsWith('q')?q[key.slice(1)]:p[key],+fields[n+1])}
 }
 let [p,q]=setup22(341);q.line=-1;eq(traitPower19(p,4),1);eq(ready(1),'需系别血脉上场');q.line=-2;eq(traitPower19(p,4),0)
 ;[p,q]=setup22(219);let [s,o]=G.s
 mark(s,'光合',1);mark(s,'湿润',2);mark(s,'萌芽',1);mark(s,'光合',2)
 eq(s.layers,6);eq(cost(p,'水炮'),3);eq(count22(s,'光合'),3);gain(p,'atk',.1);eq(p.atk,.2)
 negative(o,'减速',2);giveStars(0,2);negative(o,'中毒',3);eq(stars(o),2);eq(o.badCount,7)
 const plan=starPlan(0,'抓挠',1);detonate(0,plan);eq(stars(o),0);eq(o.badCount,5);eq(count22(o,'减速'),2)
 p.en=0;resolve([{k:'聚能'},{k:'聚能'}]);eq(p.en,8)
 eq(markText22(s).includes('光合 ×3'),true);cleanseMarks(s);eq(markText22(s),'')
 console.log('V22 bloodlines and simultaneous marks OK')
}
{
 const make=(id,m)=>({...build(id),...(m?{m}:{})})
 const turn=()=>resolve([{k:'聚能'},{k:'聚能'}])
 for(let seed=1;seed<=35;seed++){
  const c={...make(117),route:'117-2'}
  fresh([[c],[make(1)]],seed,[0,1])
  const a=previewItem(0,()=>front(0).m.slice(4));eq(front(0).m.length,4)
  applyItem(0);eq(front(0).m.slice(4).join(),a.join());eq(new Set(a.map(k=>M[k][2])).size,3)
  eq(a.some(k=>c.m.some(x=>M[x][2]===M[k][2])),false)
  eq(new Set(front(0).m).size,7);eq(a.some(k=>!!D[117].blood[k]),false)
  eq(traitPower19(front(0),5),.25);eq(traitPower19(front(0),6),0)
 }
 fresh([[make(1),make(460,['空槽','防御','空槽','空槽'])],[make(1,['水炮','抓挠','火焰冲锋','提气'])]])
 for(const k of ['抓挠','水炮','聚能','抓挠','火焰冲锋']){front(1).en=10;front(0).hp=stats(front(0))[0];cast(1,{k},{k:'聚能'},false,[false,false])}
 enter(0,1);let p=front(0);eq(p.m.join(),'火焰冲锋,防御,抓挠,水炮');eq(cost(p,'水炮'),3)
 enter(0,0);front(1).en=10;cast(1,{k:'提气'},{k:'聚能'},false,[false,false]);enter(0,1);eq(p.m.join(),'提气,防御,火焰冲锋,抓挠')
 fresh([[make(219),make(1)],[make(1)]])
 let [s,o]=G.s;mark(s,'湿润',2);negative(o,'中毒',2);enter(0,1)
 mark(s,'湿润',1);mark(s,'攻击',1);negative(o,'暗涌');negative(o,'棘刺')
 eq(count22(s,'湿润'),2);eq(count22(s,'攻击'),1);eq(count22(o,'中毒'),2);eq(count22(o,'暗涌'),0);eq(markText22(s).includes('♪湿润'),true)
 const worm=make(454,['虫击','抓挠','防御','提气'])
 fresh([[worm,make(1),make(34)],[make(1)]])
 hurt(0,9999);enter(0,1);hurt(0,9999);enter(0,2);turn();eq(G.s[0].team[1].id,1);turn()
 p=G.s[0].team[1];eq(p.id,454);eq(p.m.join(),worm.m.join());eq(p.hp,stats(p)[0]);eq(p.en,10)
 enter(0,1);hurt(0,9999);enter(0,2);turn();turn();eq(G.s[0].team[1].hp,stats(p)[0])
 fresh([[make(445,['抓挠','火焰箭','提气','防御']),make(1)],[make(289),make(5),make(1)]])
 p=front(0);let hp=p.hp
 for(const j of [1,2]){
  front(1).hp=1;cast(0,{k:'抓挠'},{k:'聚能'},false,[false,false]);enter(1,j)
 }
 eq(p.memory22.join(),'不朽,助燃');eq(hp-p.hp,2*Math.round(hp*.05))
 enter(0,1);enter(0,0);hurt(0,9999);enter(0,1);for(let n=0;n<5;n++)turn()
 eq(p.memory22.join(),'不朽,助燃');eq(p.hp,hp);enter(0,0);cast(0,{k:'火焰箭'},{k:'聚能'},false,[false,false]);eq(p.atk,.2)
 fresh([[make(350),make(1),make(34)],[make(1)]],42)
 const guests=G.s[0].team.slice(3);eq(guests.length,3);enter(0,3);eq(bench(0).join(),'0');enter(0,0);enter(0,1);eq(G.s[0].team.length,3)
 enter(0,0);eq(G.s[0].team[3],guests[0]);enter(0,3);hurt(0,9999);eq(G.s[0].mana,3);eq(bench(0).join(),'0,1,2')
 enter(0,1);guests[0].revive=G.r+4;G.r+=5;enter(0,0)
 eq(guests[0].hp,stats(guests[0])[0]);eq(guests[0].en,10);eq(guests[0].revive,undefined)
 fresh([[make(445,['抓挠','火焰箭','提气','防御']),make(1)],[make(5),make(5),make(1)]])
 p=front(0)
 for(const j of [1,2]){front(1).hp=1;cast(0,{k:'抓挠'},{k:'聚能'},false,[false,false]);enter(1,j)}
 eq(copies22(p,'助燃'),2);p.en=10;cast(0,{k:'火焰箭'},{k:'聚能'},false,[false,false]);eq(p.atk,.4)
 fresh([[make(1),make(460,['空槽','防御','抓挠','提气'])],[make(1)]])
 const wish=setupWish(front(1),1)
 cast(1,{k:wish},{k:'聚能'},false,[false,false]);enter(0,1)
 const copy=front(0).m[0];eq(copy.includes('愿力冲击'),true);eq(cost(front(0),copy),0)
 const saved=M[copy].join();front(1).line=4;setupWish(front(1),1);eq(M[copy].join(),saved)
 cast(0,{k:copy},{k:'聚能'},false,[false,false])
 const outcomes=new Set()
 for(const seed of [1,1000]){
  fresh([[make(219),make(1)],[make(1)]],seed)
  s=G.s[0];mark(s,'湿润',1);enter(0,1);mark(s,'湿润',1);G.seed=seed;mark(s,'湿润',-1)
  eq(count22(s,'湿润'),1);outcomes.add(markText22(s).includes('♪'))
 }
 eq(outcomes.size,2)
 fresh([[make(219),make(1)],[make(1)]])
 s=G.s[0];mark(s,'湿润',2);enter(0,1);mark(s,'湿润',2);G.seed=1;mark(s,'攻击',1)
 eq(s.songGood.湿润,2);eq(count22(s,'湿润'),2)
 fresh([[make(445),make(1)],[make(1)]])
 p=front(0);p.memory22=['小偷小摸','小偷小摸'];p.en=0
 eq(front(1).en,10);enter(0,1);enter(0,0);eq(p.en,4);eq(front(1).en,6)
 console.log('V22 dazzle, copied slots, separate marks, repeated specimens, memories and guests OK')
}
