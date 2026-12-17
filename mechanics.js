// 星陨、离场和巧变。使用公开计算器的分段取整顺序，普通无星陨攻击沿用原设置。
const starMoves='超维投射 多维击打 冥想 心灵洞悉 星轨裂变 二律背反 超新星馈赠 空间压迫 引力偏转 星链 错乱 量子涨落 奇点 蓝移'.split(' ')
const pullMoves='吓退 风隐 无风 羽刃 泡沫幻影 掩护 击鼓传花'.split(' ')
const morphRules={
 叠加态:k=>M[k][2]===20&&attack(k),
 毒肽:k=>M[k][2]===12&&cat(k)==='状态',
 同频:k=>cat(k)==='魔法',
 清洗:k=>M[k][2]===5&&attack(k),
 飞箭:k=>M[k][2]===15&&cat(k)==='防御',
 假冒:k=>M[k][2]===18&&attack(k),
 寒潮:k=>info[k][4].includes('冻结'),
 守护咒:k=>M[k][2]===10&&cat(k)==='状态',
 焚尽:k=>M[k][2]===4&&attack(k),
 杂耍:k=>info[k][4].includes('吸血')
}
const v7Moves=[...starMoves,...pullMoves,...Object.keys(morphRules).filter(k=>k!=="叠加态")]
const starTraits='观星 吸积盘 月牙雪糕 守望星 与星星同行 乌龟塔理论 宇宙之眼 环天顶弧'.split(' ')
function initV7(){
 hits.push('灾厄','羽刃','错乱','寒潮');vsGuard.push('二律背反','重组','踏雷')
 for(const d of Object.values(D))if(['契约的形状','游戏的本质','木桶戏法','博物','电流刺激','生物电','超负荷','连续负荷','飓风','翼轴','暴食','快锤'].includes(d.p))d.ok=true
 exitMoves.push('观测者效应','泡沫幻影','击鼓传花')
 Object.assign(hitBases,{星链:2,飞箭:3})
 for(let k of [...v7Moves,...v8Moves,...v10Moves,...v11Moves,...v13Moves,...v14Moves,...v15Moves,...v16Moves,...v17Moves,...v18Moves]){
  M[k]=info[k].slice(0,4)
  for(let d of Object.values(D))if(d.pool.includes(k)&&!d.m.includes(k)&&!(d===D[493]&&d.blood[k]))d.m.push(k)
 }
 for(let d of Object.values(D))if(starTraits.includes(d.p))d.ok=true
}
function stars(s){return count22(s,'星陨')}
function giveStars(i,n){
 if(n<=0)return
 let s=G.s[1-i]
 negative(s,'星陨',n)
 front(i).starsGiven+=n
 say(who(1-i)+'星陨 +'+n+' · 共 '+stars(s)+' 层')
}
function starPower(x){return x>0?x*x+24*x-24:0}
function projectedStars(i){
 let p=front(i),s=G.s[1-i]
 if(p.starsPrepared)return stars(s)
 if(has22(p,'与星星同行'))return s.layers+s.badCount
 return stars(s)+(has22(p,'月牙雪糕')?front(1-i).freeze:0)
}
function beforeStrike(i){
 let p=front(i),s=G.s[1-i]
 if(has22(p,'与星星同行')&&s.layers+s.badCount>stars(s)){
  let n=s.layers+s.badCount;cleanseMarks(s);giveStars(i,n)
 }
 if(has22(p,'月牙雪糕'))giveStars(i,front(1-i).freeze)
 p.starsPrepared=true
}
function starAmount(i,k,x){
 let p=front(i),q=front(1-i),magic=k==='引力偏转'||cat(k)==='魔法'
 let a=stats(p)[magic?2:1],b=stats(q)[magic?4:3]
 let adjusted=Math.round(a*abilityRatio(p,q,magic))
 return Math.floor(Math.round(adjusted*starPower(x)*factor(20,q)*37/41)/b)
}
function starPlan(i,k,n,ok=false,sw=false){
 let q=front(1-i),direct=k==='引力偏转'
 if(k==='灾厄'&&!ok)return null
 if(!direct&&(!attack(k)||skillType(k)===20))return null
 let x=direct?stars(G.s[1-i]):projectedStars(i)
 if(!x)return null
 let hit=direct?0:damage(i,k,ok,sw,front(i),q,true)
 let burst=immune20(front(i),q,k)?0:starAmount(i,k,x),raw=n*hit+burst
 let guard=q.convert?0:q.guard||0
 return {x,hit,burst,total:Math.floor(raw*(100-Math.round(guard*100))/100),guard}
}
function forecast(i,k,ok=false){
 if(k==='灾厄'&&!ok)return -damage(i,k)*strikes(front(i),k)
 let n=strikes(front(i),k,ok)
 return (starPlan(i,k,n,ok)?.total??damage(i,k,ok)*n)+extraPhantom(i,k,ok)
}
function detonate(i,plan){
 let s=G.s[1-i],remain=has22(front(i),'守望星')?Math.floor(plan.x/2):0
 writeMarks22(s,true,{...marks22(s,true),星陨:remain},true)
 say('星陨引爆 · '+plan.x+' 层 · 威力 '+starPower(plan.x)+' · 减伤前 '+plan.burst+' HP · 剩余 '+remain+' 层',i)
}
function starEffect(i,k,n,ok){
 let p=front(i),s=G.s[1-i]
 switch(k){
 case '超维投射':giveStars(i,4);break
 case '冥想':if(ok)giveStars(i,2);break
 case '心灵洞悉':giveStars(i,s.layers+s.badCount);break
 case '星轨裂变':giveStars(i,2);break
 case '二律背反':giveStars(i,3);if(ok)giveStars(i,stars(s));break
 case '超新星馈赠':giveStars(i,2+p.nova++);break
 case '空间压迫':giveStars(i,1);break
 case '引力偏转':if(ok){
  let plan=starPlan(i,k,0)
  if(plan){detonate(i,plan);hurt(1-i,plan.total,p)}
 }break
 case '星链':giveStars(i,n);break
 case '错乱':if(ok)giveStars(i,3);break
 case '量子涨落':if(!stars(s))giveStars(i,3);break
 case '奇点':if(G.previous.includes(5))giveStars(i,4);break
 case '蓝移':if(p.starsGiven>=4)giveStars(i,1)
 }
}
function randomChoice(a){return a[Math.floor(rand()*a.length)]}
function forceOut(i,k,protection=0){
 let p=front(i),choices=bench(i)
 if(!p.hp)return false
 let reason=p.charging?'蓄力中':p.lock?'禁足':p.turn===G.r?'本回合刚入场':!choices.length?'没有替补':''
 if(reason){say(k+' · '+title(p)+'因'+reason+'未离场');return false}
 say(k+' · '+who(i)+title(p)+'强制离场')
 enter(i,randomChoice(choices))
 if(protection&&front(i).hp){front(i).guard=protection;say('掩护 · '+title(front(i))+'本回合受到的攻击伤害降低 70%')}
 return true
}
function forceBoth(k){
 // Snapshot both speeds before entry effects can change the ordering.
 let diff=stats(front(0))[5]-stats(front(1))[5]
 let first=(diff||rand()-.5)>0?0:1
 say(k+' · '+(diff?'速度较高':'同速抽签')+'，'+who(first)+'先结算离场')
 forceOut(first,k);forceOut(1-first,k)
}
function displacement(i,k,ok){
 if(k==='风隐'||k==='无风'&&ok)forceBoth(k)
 if(k==='吓退'&&ok)forceOut(1-i,k)
 if(k==='掩护'){front(i).guard=0;forceOut(i,k,ok?.7:0)}
 if(k==='羽刃'&&ok)front(1-i).ejectAt=G.r
}
function morph(i,p,q,k,ok){
 let source=morphSource(p,k)
 if(k==='清洗')cleanMinus(p)
 if(k==='假冒'&&p.hp&&q.hp)p.hp=Math.max(1,Math.round(stats(p)[0]*q.hp/stats(q)[0]))
 if(k==='寒潮')inflict(q,'freeze',ok?5:1)
 if(k==='焚尽'){
  let s=G.s[i];gain(p,'atk',.5*(s.layers+s.badCount));cleanseMarks(s)
 }
 const rule=morph21(i,p,k)||morphRules[k]
 if(!source&&!rule)return
 let index=slot(p,k)-1
 if(index<0)return
 if(source){
  p.m[index]=source;delete p.morphs[index];say('巧变结束 · 恢复'+source,i);return
 }
 let pool=Object.keys(info).filter(a=>M[a]&&!a.includes('愿力冲击')&&a!==k&&rule(a))
 if(!pool.length){say('巧变 · 当前没有符合条件的已接入技能');return}
 let next=randomChoice(pool)
 p.m[index]=next;p.morphs[index]=k
 say('巧变 · '+k+' → '+next+' · 能耗 −1，使用后还原',i)
}

// Only the selected copy gets a morph discount. Keep the index local to the call,
// including enemy previews and nested casts caused by swift skills.
function atSlot(p,n,fn){
 let prev=p.selectedSlot
 p.selectedSlot=n
 try{return fn()}finally{p.selectedSlot=prev}
}
function morphSource(p,k){
 if(k.startsWith('愿力冲击'))return
 return p.morphs?.[slot(p,k)-1]
}
function releasing(p,k){
 return p.charging===k&&(p.chargeSlot==null||p.chargeSlot===slot(p,k)-1)
}
const v10Moves=['灾厄','听桥','镜像反射']
const v8Moves=['叠加态','混合态','做好事','吃独食','纺纱']
const attrNames={atk:'物攻',magic:'魔攻',def:'物防',res:'魔防',speed:'速度'}
function rollAttributes(p,count,sign,permanent=false){
 if(!count||!p.hp)return
 let rolls={},target=permanent?p.permanentStats:p
 for(let j=0;j<count;j++){
  let field=randomChoice(stages)
  rolls[field]=(rolls[field]||0)+1
 }
 for(let [f,n] of Object.entries(rolls)){
  if(sign>0){n+=budLayers(p);rolls[f]=n}
  let delta=sign*n*(f==='speed'?10:.1)
  target[f]=Math.round((target[f]+delta)*10000)/10000
 }
 say(title(p)+(permanent?' · 永久':' · 普通')+(sign>0?'增益 ':'减益 ')+Object.entries(rolls).map(([f,n])=>attrNames[f]+(sign>0?'+':'−')+10*n+(f==='speed'?'':'%')).join(' / '))
}
function attributeMove(i,p,q,k){
 if(choices21(p,k)){
  p.choiceCount++
  const h=G.s[i].history19,b=branches[k]?(p.branch||0)%2:Number(!!p.branch)
  const counts=(h.choicePairs??={})[k]??=[0,0]
  counts[b]++
  if(counts[0]&&counts[1]){counts[0]--;counts[1]--;h.pairs=(h.pairs||0)+1}
 }
 if(k==='混合态')rollAttributes(q,10,-1)
 if(k==='叠加态')rollAttributes(p,16,1)
 if(k==='纺纱')negative(G.s[1-i],'暗涌')
 if(k==='做好事'||k==='吃独食'){
  let self=k==='做好事'
  rollAttributes(self?p:q,p.choiceCount*3,self?1:-1,true)
  p.choiceCount=0
 }
}
function permanentNote(p){
 return Object.entries(p.permanentStats||{}).filter(([f,x])=>x).map(([f,x])=>'永久'+attrNames[f]+(x>0?'+':'')+(f==='speed'?x:Math.round(x*100)+'%')).join(' · ')
}

// A defensive response uses the incoming slot's power, not its attack stat,
// hit count or damage. Its selected branch may not have acted yet.
function bridgeCounter(i,p,q,incoming,other){
 const saved=q.branch
 let w
 try{
  q.branch=other.b??0
  w=power(q,incoming)
 }finally{q.branch=saved}
 const amount=damage(i,'听桥',false,false,p,q,false,w)
 say('听桥 · 应对'+incoming+' · 武系物理威力 '+w,i,'strike')
 if(q.convert)recover(q,amount)
 else hurt(1-i,amount,p)
}
function copyAttack(i,p,incoming){
 const index=slot(p,'镜像反射')-1
 if(index<0||p.morphs[index])return
 let next=incoming
 if(incoming.startsWith('愿力冲击·')){
  // Keep the observed type and category independent of later item previews.
  next='镜像·愿力冲击·'+T[skillType(incoming)]+cat(incoming)
  M[next]=M[incoming].slice()
  info[next]=[...M[next],'镜像反射复制的愿力冲击。']
 }
 p.m[index]=next
 say('镜像反射 · 第 '+(index+1)+' 槽变为'+next,i)
}


// V11: keep a move's origin separate from its currently displayed name.
const drawNames=['借用','复写','取念']
const v11Moves=['加油','委屈','蹦跶','反弹','甜心续航','间歇泉','透镜实验','隐藏条款',...drawNames]
branches.蹦跶=['获得一阶萌化','解除一阶萌化']
branches.透镜实验=['敌方携带光系技能时威力 +50','应对状态时将对应槽改为透射']

function minusLayers(p){
 // Attribute debuffs use 10 percentage points, speed uses 10 points.
 const attributes=stats=>stages.reduce((sum,k)=>sum+Math.round(Math.max(0,-(stats?.[k]||0))*(k==='speed'?.1:10)),0)
 const conditions=['poison','burn','freeze','electric','parasite','surcharge','delay']
 return attributes(p)+attributes(p.permanentStats)+conditions.reduce((n,k)=>n+(p[k]||0),0)
  +Math.max(0,-p.combo)+Math.max(0,-p.flat)/10+p.tax.reduce((n,a)=>n+Math.max(0,a.n),0)
}
function drawDiscount(p,k){
 if(k.startsWith('愿力冲击')||drawNames.includes(k)||k===vacant22)return 0
 if(p.salvaged?.[slot(p,k)-1])return 2
 const origin=p.draws?.[slot(p,k)-1]
 return origin==='取念'||origin==='复写'?2:0
}
function carried(p){
 return p.m.map((k,n)=>p.draws?.[n]||p.morphs?.[n]||k)
}
function drawPool(i,p,origin){
 const eligible=(x,k)=>M[k]&&info[k]&&!D[x.id].blood[k]&&k!==origin&&!k.includes('愿力冲击')
 if(origin==='复写'){
  const held=carried(p)
  return D[p.id].m.filter(k=>eligible(p,k)&&!held.includes(k))
 }
 const team=G.s[origin==='借用'?i:1-i].team
 return team.filter(x=>x.hp&&x!==p).flatMap(x=>carried(x).filter(k=>eligible(x,k)))
}
function refreshDraws(i,p){
 if(!p.hp||p.drawTurn===G.r)return
 p.drawTurn=G.r
 p.draws??={}
 p.m.forEach((k,n)=>{
  const origin=p.draws[n]||k
  if(!drawNames.includes(origin)||p.charging&&p.chargeSlot===n)return
  p.draws[n]=origin
  delete p.morphs[n]
  const pool=drawPool(i,p,origin)
  p.m[n]=pool.length?randomChoice(pool):origin
  if(!p.mask)say(who(i)+' · 第 '+(n+1)+' 槽 '+origin+' → '+(pool.length?p.m[n]:'无可用候选'),i)
 })
}
function move11(i,p,q,k,ok,other){
 switch(k){
 case '加油':case '委屈':
  if(k==='加油'||ok){
   mark(G.s[i],'萌芽',1)
   say(who(i)+' · 萌芽印记 ×'+count22(G.s[i],'萌芽'))
  }
  break
 case '蹦跶':
  if(p.branch)restoreStage(p)
  else devolve(p)
  break
 case '反弹':{
  const count=p.moeCount
  for(let n=0;n<count;n++){
   if(!restoreStage(p))break
   if(canDevolve(q))devolve(q)
   else say('反弹 · 对方无法再退阶，超出的一层消失')
  }
  break
 }
 case '甜心续航':{
  const a=p.moeCount,b=q.moeCount
  devolve(p);devolve(q)
  if(p.moeCount>a&&q.moeCount>b)heal(p,.4)
  else say('甜心续航 · 双方未同时退阶，不回复生命')
  break
 }
 case '透镜实验':
  if(p.branch&&ok&&other.k!=='聚能'){
   const n=other.n??q.m.indexOf(other.k)
   if(n>=0&&n<q.m.length)queueChange({k,q,n})
  }
  break
 case '隐藏条款':queueChange({k,p,q});break
 }
}
// Let both committed actions run with their original slot and cost. Apply edits
// before end-of-turn transmission, after temporary wish slots are restored.
function queueChange(change){
 if(G.skillChanges)G.skillChanges.push(change)
 else applyChange(change)
}
function applyChange({k,p,q,n,i}){
 if(k==='过山车')return coaster(i)
 if(k==='透镜实验'){
  q.m[n]='透射'
  delete q.morphs[n];delete q.reflected[n];if(q.salvaged)delete q.salvaged[n]
  if(q.draws)delete q.draws[n]
  say('透镜实验 · '+title(q)+' 第 '+(n+1)+' 槽变为透射')
 }else{
  for(const x of [p,q])uncoverCharge(x)
  for(const key of ['m','morphs','draws','reflected','salvaged'])[p[key],q[key]]=[q[key],p[key]]
  for(const x of [p,q])coverCharge(x)
  say('隐藏条款 · '+title(p)+' 与 '+title(q)+' 交换携带技能')
 }
}
function applySkillChanges(){
 const changes=G.skillChanges
 delete G.skillChanges
 for(const change of changes)applyChange(change)
}

// One application per gain, never per layer. Random rolls are grouped by stat
// in rollAttributes, so repeated results in the same roll share a trigger.
function budLayers(p){
 const s=G.s[teamIndex(p)]
 return count22(s,'萌芽')+(2*copies22(p,'营养液泡'))
}
const gainUnit={atk:.1,magic:.1,def:.1,res:.1,all:.1,perma:.1,sun:.1,drain:.1,
 speed:10,permSpeed:10,flat:10,permW:10,nextW:10,combo:1,wet:1,permSaving:1,saving:1}
function gain(p,key,value){
 const layers=value>0?budLayers(p):0
 p[key]+=value+layers*gainUnit[key]
 if(value>0&&has22(p,'王子的诺言'))promise21(p,true)
}

// A queued release stays playable even after its original four slots changed.
function coverCharge(p){
 const n=p.chargeSlot
 if(!p.charging||n==null)return
 p.underCharge={k:p.m[n],origin:p.draws?.[n],source:p.morphs[n]}
 p.m[n]=p.charging
 delete p.morphs[n]
 if(p.draws)delete p.draws[n]
}
function uncoverCharge(p){
 const n=p.chargeSlot,held=p.underCharge
 if(!held)return
 p.m[n]=held.k
 if(held.source)p.morphs[n]=held.source
 if(held.origin)(p.draws??={})[n]=held.origin
 delete p.underCharge
}

const v13Moves=['落井下毒','疾风涡轮','过山车']
morphRules.过山车=k=>M[k][2]===19
function exitReason(p,k,i){
 if(p.charging)return '蓄力中'
 if(p.lock)return '禁足'
 if(!bench(i).length)return '没有存活替补'
 return ''
}
function doubleDebuffs(p){
 const before=minusLayers(p)
 for(const obj of [p,p.permanentStats]){
  for(const f of stages)if(obj[f]<0)obj[f]*=2
 }
 for(const f of ['flat','combo'])if(p[f]<0)p[f]*=2
 for(const f of ['poison','burn','freeze','electric','parasite','surcharge','delay'])p[f]*=2
 for(const fee of p.tax)if(fee.n>0)fee.n*=2
 say('落井下毒 · '+title(p)+'减益 '+before+' → '+minusLayers(p)+' 层')
}
// Move the skill and its temporary origin together. Read all donors before writing.
function coaster(i){
 const team=G.s[i].team,ring=[]
 for(const x of team){
  uncoverCharge(x)
  x.m.forEach((k,n)=>{
   if(k!=='主轴'&&k!=='锁芯')ring.push({x,n,k,morph:x.morphs[n],draw:x.draws?.[n],boost:x.reflected[n],salvage:x.salvaged?.[n]})
  })
 }
 ring.forEach(({x,n},j)=>{
  const source=ring[(j+ring.length-1)%ring.length]
  x.m[n]=source.k
  if(source.salvage)(x.salvaged??={})[n]=true;else if(x.salvaged)delete x.salvaged[n]
  if(source.boost)x.reflected[n]=source.boost;else delete x.reflected[n]
  delete x.morphs[n]
  if(x.draws)delete x.draws[n]
  if(source.morph)x.morphs[n]=source.morph
  if(source.draw)(x.draws??={})[n]=source.draw
  if(source.k==='齿轮扭矩'&&x.torqueRound!==G.r){x.torqueRound=G.r;gainMove(x,source.k,'powerUp',15)}
  if(has22(x,'机械变式'))gainMove(x,source.k,'discount',1)
 })
 for(const x of team)coverCharge(x)
 say('过山车 · '+who(i)+'全队技能向下移动一位'+(front(i).mask?'':' · 在场配招 '+front(i).m.join(' / ')),i)
}
function move13(i,p,q,k,t,other,stop,action){
 if(k==='过山车')queueChange({k,i})
 if(t!==15||k==='疾风涡轮'||!p.m.includes('疾风涡轮'))return
 p.windUses=(p.windUses||0)+1
 if(p.windUses<3)return
 p.windUses=0
 if(!p.hp||!q.hp||front(i)!==p||front(1-i)!==q)return
 const n=p.m.indexOf('疾风涡轮')
 const saved=p.branch
 try{
  say('翼系技能累计 3 次 · 自动触发疾风涡轮',i)
  cast(i,{k:'疾风涡轮',n,automatic:true},other,false,stop)
 }finally{p.branch=saved}
}
const v14Moves=['投毒','冷冻','恋恋不舍','毒雾','吹散']
branches.吹散=['驱散敌方所有增益','驱散双方各一层印记']
function finishDig(i,{p,j,entry}){
 if(front(i)!==p||entry!==p.entries||!p.hp||G.s.some(s=>!s.mana))return
 const reason=exitReason(p,'遁地',i)
 if(reason||!bench(i).includes(j))return say('遁地 · 未脱离 · '+(reason||'所选替补不可用'),i)
 say('遁地 · '+title(p)+'脱离，换入'+(has22(p,'木桶戏法')?'木桶':title(G.s[i].team[j])),i)
 enter(i,j)
}
function addDebuffUses(p,n){
 if(!n)return
 const before=p.debuffGiven||0
 p.debuffGiven=before+n
 if(!p.mask&&before<3&&p.debuffGiven>=3&&p.m.includes('恋恋不舍'))say(title(p)+' · 恋恋不舍永久威力 +30')
}
// Count applications separately from stack totals. inflict records each successful status hit.
function debuffSnapshot(q){
 return [...stages.map(f=>q[f]),...stages.map(f=>q.permanentStats[f]),q.combo,q.flat,-q.surcharge,-q.delay,-q.parasite,-q.tax.length]
}
function removableLayers(q){
 return Object.keys(buffLabels).reduce((sum,key)=>sum+buffCount(q,key),0)
}
function trimMarks(s){
 for(const bad of [false,true])for(const k of Object.keys(marks22(s,bad)))addMark22(s,k,-1,bad)
}
function move14(i,p,q,k,prior){
 if(k==='落井下毒'){
  for(const f of ['poison','freeze','burn','electric'])if(q[f]>0){
   if(f==='poison'||f==='freeze')p[f+'Given']=(p[f+'Given']||0)+1
   addDebuffUses(p,1)
  }
  addDebuffUses(p,q.tax.filter(x=>x.n>0).length)
  doubleDebuffs(q)
 }
 if(k==='冷冻'&&p.freezeGiven>=2){q.surcharge++;say('冷冻 · '+title(q)+'全技能能耗 +1',i)}
 if(k==='毒雾'){
  const n=removableLayers(q),before=q.poison
  strip(q);inflict(q,'poison',n,p)
  say('毒雾 · 驱散 '+n+' 层增益 · 中毒 +'+(q.poison-before),i)
 }
 if(k==='吹散'){
  if(p.branch)G.s.forEach(trimMarks)
  else strip(q)
 }
 if(front(1-i)===q){
  const now=debuffSnapshot(q)
  addDebuffUses(p,now.reduce((n,v,j)=>n+Number(v<prior[j]),0))
 }
}

const v15Moves=['欺诈契约','消毒法','漫反射']
// Swap effects as a single transaction. Team marks, equipment, HP, EN,
// intrinsic traits, move progression and action history belong to their owners.
const contractFields=[...positive,'heatHigh','phantom','phantomHigh','bonus','heat','chain','skipCharge','doubleHits',
 'permanentStats','permW','permSpeed','permSaving','perma','all','sync',
 'poison','burn','freeze','lock','electric','parasite','surcharge','delay','tax',
 'sleep','stun','fake','dust','survive','refund','fees']
function exchangeEffects(p,q){
 for(const key of contractFields)[p[key],q[key]]=[q[key],p[key]]
}
const buffLabels={...attrNames,heatHigh:'热身强化',phantom:'重组',phantomHigh:'重组强化',flat:'威力',combo:'连击',drain:'吸血',nextW:'下次威力',wet:'减费',sun:'光系威力',saving:'下次减费',bonus:'先手',heat:'攻击倍率',chain:'双发',skipCharge:'免蓄力',doubleHits:'连击倍率'}
function buffCount(p,key){
 if(key==='heat')return +!!p.heat
 return Math.round(Math.max(0,p[key]||0)/(gainUnit[key]||1))
}
function randomDispel(p,limit){
 const removed={}
 for(let n=0;n<limit;n++){
  const total=removableLayers(p)
  if(!total)break
  let ticket=Math.floor(rand()*total)
  for(const key of Object.keys(buffLabels)){
   const count=buffCount(p,key)
   if(ticket>=count){ticket-=count;continue}
   p[key]=count===1?0:Math.round((p[key]-(gainUnit[key]||1))*10000)/10000
   removed[key]=(removed[key]||0)+1
   break
  }
 }
 return removed
}
function reflectionGroups(p){
 const groups=new Map()
 p.m.forEach((k,n)=>{
  if(!attack(k))return
  const type=skillType(k,p)
  if(!groups.has(type))groups.set(type,[])
  groups.get(type).push(n)
 })
 return groups
}
function reflectedPower(p,k){
 const record=p.reflected?.[slot(p,k)-1]
 return record?.k===k?record.value:0
}
function move15(i,p,q,k){
 if(k==='欺诈契约'){
  exchangeEffects(p,q)
  say('欺诈契约 · '+title(p)+' 与 '+title(q)+' 交换增益和减益，印记不变',i)
 }else if(k==='消毒法'){
  const removed=randomDispel(q,5)
  say('消毒法 · '+(Object.entries(removed).map(([f,n])=>buffLabels[f]+' −'+n+' 层').join(' / ')||'无可驱散增益'),i)
 }else if(k==='漫反射'){
  const changes=[],amount=35+10*budLayers(p)
  for(const slots of reflectionGroups(p).values()){
   const n=slots.length===1?slots[0]:randomChoice(slots),name=p.m[n],prev=p.reflected[n]
   p.reflected[n]={k:name,value:(prev?.k===name?prev.value:0)+amount}
   changes.push((n+1)+' 槽 '+name+' +'+amount+'（累计 +'+p.reflected[n].value+'）')
  }
  say('漫反射 · '+(changes.join(' / ')||'没有攻击技能'),i)
 }
}
const v16Moves=['薄纱环','重组','观测者效应']
branches.薄纱环=['敌方获得随机负面印记','自己获得随机正面印记']
const goodMarks=['光合','攻击','湿润','风起','蓄势','龙噬','蓄电','萌芽']
const badMarks=['降灵','暗涌','棘刺','中毒','减速','星陨']
function veilMark(i,self){
 const k=randomChoice(self?goodMarks:badMarks),s=G.s[self?i:1-i]
 if(self)mark(s,k,1)
 else if(k==='星陨')return giveStars(i,1)
 else negative(s,k)
 say('薄纱环 · '+who(self?i:1-i)+k+'印记 +1 · 共 '+count22(s,k)+' 层',i)
}
function phantomRate(p){return (p.phantom||0)+3*(p.phantomHigh||0)}
function extraPhantom(i,k,ok=false,sw=false){
 const p=front(i),q=front(1-i),rate=phantomRate(p)
 if(!rate||!attack(k)||k==='灾厄'&&!ok)return 0
 return damage(i,k,ok,sw,p,q.convert?{...q,guard:0}:q,false,null,rate)
}
function unmask(i,why){
 const p=front(i)
 if(!p.mask)return
 const mask=p.mask;p.mask=''
 say(why+' · '+mask+'解除，'+title(p)+'显形',i,'reveal')
}

const v17Moves=['雷暴','踏雷','疾风连袭']
const burstNames={p40:'威力 +40',p30:'威力 +30',p20:'威力 +20',cheap:'能耗 −2',repeat:'使用次数 +1',tax:'敌方能耗 +1'}
const innateBurst={电弧:'p40',天旋地转:'p30',引雷:'p20',超导:'cheap',双联脉冲:'repeat'}
function heatFactor(p){return 1+(p.heat===4?3:p.heat?1:0)+(p.heatHigh?3:0)}
function burstText(keys){return keys.map(key=>burstNames[key]).join(' / ')||'暂无'}
// Evaluate before payment. Only actual casts commit effects to the shared history.
function burstPlan(p,k){
 if(p.paying?.k===k&&p.paying.burst)return p.paying.burst
 const plan={effects:[],power:0,fee:0,repeat:0,tax:0,inherited:0}
 if(!G||!attack(k)||!G.s[teamIndex(p)].team.includes(p))return plan
 // 雷暴 reads the history before each cast, including consecutive turns.
 const s=G.s[teamIndex(p)],active=k==='雷暴'||p.first||p.burstExtension===G.r
 if(active){
  if(innateBurst[k])plan.effects.push(innateBurst[k])
  for(let n=copies22(p,'电流刺激');n>0;n--)plan.effects.push('p40')
  if(skillType(k)===11)for(let n=copies22(p,'生物电');n>0;n--)plan.effects.push('cheap')
  for(let n=copies22(p,'超负荷');n>0;n--)plan.effects.push('tax')
  if(k==='雷暴'){
   plan.inherited=s.bursts.length
   plan.effects.push(...s.bursts)
   plan.power+=10*plan.inherited;plan.fee+=plan.inherited
  }
 }
 if(p.thunderAt===G.r&&p.m.includes(k))plan.effects.push(...p.thunderEffects)
 for(const key of plan.effects){
  if(key==='cheap')plan.fee-=2
  else if(key==='tax')plan.tax++
  else if(key==='repeat')plan.repeat++
  else plan.power+=Number(key.slice(1))
 }
 return plan
}
function commitBurst(i,p,q,k,plan){
 const history=G.s[i].bursts
 for(const key of plan.effects)if(!history.includes(key))history.push(key)
 if(plan.tax){q.surcharge+=plan.tax;if(plan.tax>1)addDebuffUses(p,plan.tax-1)}
 if(plan.effects.length)say(k+' · 迸发 '+burstText(plan.effects)+(plan.inherited?' · 继承 '+plan.inherited+' 种，威力 +'+10*plan.inherited+'，能耗 +'+plan.inherited:''),i)
}
function prepareThunder(i,p,ok){
 const history=G.s[i].bursts
 p.thunderReturn=G.r;p.thunderAt=G.r+1
 p.thunderEffects=ok||history.length<2?[...history]:[randomChoice(history)]
 say('踏雷 · 下回合攻击附加 '+burstText(p.thunderEffects),i)
}
function isSwift(p,k){
 if(!p.m.includes(k)||k==='疾风连袭'||k==='疾风涡轮'||drawNames.includes(k))return false
 if(swiftMoves.includes(k)||k==='月影交错'&&G.previous.includes(20))return true
 return traitsOf22(p).some(name=>{switch(name){
 case '起飞加速':case '相争':return !p.usedSkill
 case '翼轴':return slot(p,k)===1
 case '快锤':return cost(p,k)<3
 case '暴食':return skillType(k)===10
 case '飓风':return G.s[teamIndex(p)].team.some(x=>x!==p&&types(x).includes(15)&&x.m.includes(k))
 default:return false
 }})
}
function swiftFee(p){
 const sum=(p.swiftHistory||[]).reduce((n,k)=>n+atSlot(p,p.m.indexOf(k),()=>cost(p,k)),0)
 return Math.floor(sum/2)+(p.flurryUses||0)
}
function replaySwift(i,p,q,other,stop){
 const list=[...p.swiftHistory],saved=p.branch
 p.flurryUses++
 if(!list.length)say('疾风连袭 · 尚未使用迅捷技能',i)
 try{
  for(const [j,k] of list.entries()){
   if(!p.hp||!q.hp||front(i)!==p||front(1-i)!==q||stop[i])break
   cast(i,{k,n:p.m.indexOf(k),automatic:true,flurry:j+1},other,false,stop)
  }
 }finally{p.branch=saved}
}
const weightRanges={"1":[5.5,7.0],"2":[3.62,4.6],"3":[14.2,15.6],"4":[105.0,125.0],"5":[7.6,8.5],"6":[21.0,30.7],"7":[90.5,110.0],"8":[2.85,4.21],"9":[29.5,34.0],"10":[77.0,85.5],"11":[14.6,17.6],"12":[7.5,10.5],"13":[19.5,24.5],"14":[83.5,94.5],"15":[13.3,16.5],"16":[29.0,36.0],"17":[76.9,98.0],"18":[2.77,4.5],"19":[8.92,12.7],"20":[27.08,32.7],"21":[5.4,7.1],"22":[13.2,16.5],"23":[39.4,48.4],"24":[21.0,34.0],"25":[59.5,70.5],"26":[78.5,98.5],"27":[18.5,32.5],"28":[97.5,115.0],"29":[287.0,315.0],"30":[3.6,5.2],"31":[25.0,34.0],"32":[3.0,4.5],"33":[5.5,8.4],"34":[15.6,17.8],"35":[29.5,37.5],"36":[6.7,7.5],"37":[28.6,31.5],"38":[76.5,90.0],"39":[5.8,10.53],"40":[59.1,71.05],"41":[4.1,5.7],"42":[24.0,31.0],"43":[42.0,58.0],"44":[4.3,6.1],"45":[18.5,21.6],"46":[29.0,35.85],"47":[13.6,17.5],"48":[39.5,51.5],"49":[3.5,6.0],"50":[21.05,27.08],"51":[47.5,68.4],"52":[48.5,56.0],"53":[67.9,89.2],"54":[0.1,0.55],"55":[0.12,1.16],"56":[1.5,2.86],"57":[0.6,1.87],"58":[1.25,3.1],"59":[4.25,6.5],"60":[12.4,15.8],"61":[21.6,35.84],"62":[87.3,105.0],"63":[4.3,5.6],"64":[34.3,42.9],"65":[75.0,86.0],"66":[7.17,9.1],"67":[15.3,18.6],"68":[48.6,58.0],"69":[0.1,0.6],"70":[0.3,1.35],"71":[3.3,4.2],"72":[9.3,12.5],"73":[19.5,23.5],"74":[46.5,63.5],"75":[124.5,136.5],"76":[7.4,8.6],"77":[22.5,29.8],"78":[98.6,115.0],"79":[4.2,5.8],"80":[27.5,36.2],"81":[49.5,58.1],"82":[4.0,5.5],"83":[31.7,39.21],"84":[61.5,78.4],"85":[4.5,7.6],"86":[17.6,22.5],"87":[46.2,57.5],"88":[4.2,5.5],"89":[14.08,18.1],"90":[19.05,25.04],"91":[20.5,28.06],"92":[51.3,65.8],"93":[9.3,10.3],"94":[29.0,34.0],"95":[90.2,112.0],"96":[2.62,3.9],"97":[13.8,18.5],"98":[27.5,33.72],"99":[2.1,3.4],"100":[7.2,8.6],"101":[19.6,23.4],"102":[3.6,4.8],"103":[8.85,13.8],"104":[19.8,24.5],"105":[38.5,49.2],"106":[94.2,143.0],"107":[290.0,305.0],"108":[13.07,16.8],"109":[34.82,48.6],"110":[80.5,96.5],"111":[61.0,75.0],"112":[205.0,240.0],"113":[19.05,35.05],"114":[72.0,87.5],"115":[198.05,253.07],"116":[41.5,55.6],"117":[94.5,105.0],"118":[0.1,0.85],"119":[0.65,1.68],"120":[1.45,3.43],"121":[3.1,4.5],"122":[8.1,9.5],"123":[8.3,9.8],"124":[23.5,37.5],"125":[14.6,18.6],"126":[28.5,34.6],"127":[43.5,58.6],"128":[1.8,3.2],"129":[8.72,15.6],"130":[22.5,28.6],"131":[74.0,92.0],"132":[3.82,5.39],"133":[14.6,26.9],"134":[9.5,12.5],"135":[59.0,76.0],"136":[156.0,187.0],"137":[6.8,8.9],"138":[52.8,67.4],"139":[6.8,8.16],"140":[24.5,31.6],"141":[56.4,68.4],"142":[8.39,10.7],"143":[19.05,26.8],"144":[31.8,36.6],"145":[28.5,35.7],"146":[98.0,108.0],"147":[7.4,8.9],"148":[13.08,21.05],"149":[69.5,78.5],"150":[4.8,5.9],"151":[11.5,14.2],"152":[195.0,296.0],"153":[6.25,7.85],"154":[19.09,28.06],"155":[56.8,69.02],"156":[8.5,12.05],"157":[46.02,67.05],"158":[94.7,118.05],"159":[2.25,4.1],"160":[18.07,27.05],"161":[71.05,86.05],"162":[2.5,3.94],"163":[19.6,22.5],"164":[64.5,78.5],"165":[11.5,17.5],"166":[49.5,56.8],"167":[125.0,170.5],"168":[3.5,5.0],"169":[7.75,9.6],"170":[31.75,43.6],"171":[4.85,5.65],"172":[46.5,69.9],"173":[86.8,113.0],"174":[1.1,2.76],"175":[5.4,6.8],"176":[42.0,58.0],"177":[4.79,6.17],"178":[15.9,23.8],"179":[4.9,6.57],"180":[35.8,48.06],"181":[69.5,87.6],"182":[145.0,165.0],"183":[3.9,5.25],"184":[10.9,15.8],"185":[7.5,9.4],"186":[11.05,19.04],"187":[21.4,25.6],"188":[10.7,14.5],"189":[43.06,60.09],"190":[58.01,70.05],"191":[38.07,47.05],"192":[30.01,41.02],"193":[3.71,6.4],"194":[59.6,74.3],"195":[4.5,5.8],"196":[7.4,9.1],"197":[15.5,21.6],"198":[0.45,1.53],"199":[0.95,2.15],"200":[12.04,19.04],"201":[2.9,4.0],"202":[19.8,36.5],"203":[27.2,34.0],"204":[168.0,195.0],"205":[7.7,8.6],"206":[19.5,23.5],"207":[2.4,3.1],"208":[10.16,16.74],"209":[29.5,34.3],"210":[4.45,6.81],"211":[18.02,24.4],"212":[6.9,7.8],"213":[65.0,78.0],"214":[3.3,4.2],"215":[42.5,62.0],"216":[18.5,21.2],"217":[48.5,58.6],"218":[76.5,87.5],"219":[38.6,49.5],"220":[3.51,6.82],"221":[5.7,7.1],"222":[115.8,175.02],"223":[265.0,295.0],"224":[25.1,36.5],"225":[240.0,265.0],"226":[29.8,36.8],"227":[68.0,77.5],"228":[135.0,185.06],"229":[38.2,45.2],"230":[71.5,78.5],"231":[1.4,2.2],"232":[6.75,8.9],"233":[18.0,24.91],"234":[1.8,3.8],"235":[5.15,7.8],"236":[16.5,22.75],"237":[2.7,4.0],"238":[137.5,182.4],"239":[1.2,3.4],"240":[14.5,16.8],"241":[39.5,44.5],"242":[17.5,26.85],"243":[68.9,76.5],"244":[31.5,36.8],"245":[48.0,53.0],"246":[7.5,12.5],"247":[14.07,18.02],"248":[49.5,58.6],"249":[21.0,31.5],"250":[46.5,63.5],"251":[124.5,136.5],"252":[2.4,4.6],"253":[12.8,15.6],"254":[49.5,58.6],"255":[12.03,14.42],"256":[22.4,28.6],"257":[32.5,36.8],"258":[4.6,6.1],"259":[27.9,39.1],"260":[48.8,63.29],"261":[2.08,4.35],"262":[48.7,60.1],"263":[8.0,11.0],"264":[23.77,34.6],"265":[106.5,139.07],"266":[4.6,7.4],"267":[12.03,18.06],"268":[46.8,58.2],"269":[46.8,58.2],"270":[3.03,4.1],"271":[13.5,19.6],"272":[89.5,127.5],"273":[645.0,700.0],"274":[3.5,5.4],"275":[6.5,7.8],"276":[12.5,16.5],"277":[1.8,2.85],"278":[3.4,4.8],"279":[6.4,7.5],"280":[3.25,5.02],"281":[36.9,48.2],"282":[45.6,60.1],"283":[6.5,8.4],"284":[83.0,96.0],"285":[115.7,173.6],"286":[481.0,658.0],"287":[9.5,12.5],"288":[21.5,32.5],"289":[18.6,33.5],"290":[85.7,105.0],"291":[8.73,14.92],"292":[33.75,41.6],"293":[9.4,13.6],"294":[46.5,61.5],"295":[96.5,115.0],"296":[0.95,2.0],"297":[2.35,4.19],"298":[2.65,5.15],"299":[0.99,2.21],"300":[5.85,6.9],"301":[46.05,58.1],"302":[75.7,88.02],"303":[2.28,3.86],"304":[9.8,14.8],"305":[98.8,135.5],"306":[119.5,180.5],"307":[1.0,2.5],"308":[7.6,9.2],"309":[37.5,42.8],"310":[9.6,11.5],"311":[31.5,37.8],"312":[112.9,165.0],"313":[4.35,5.6],"314":[6.21,7.9],"315":[6.21,7.9],"316":[6.21,7.9],"317":[0.45,1.4],"318":[1.25,2.25],"319":[5.6,6.8],"320":[14.9,17.8],"321":[26.8,31.5],"322":[76.5,92.5],"323":[1.46,3.05],"324":[7.05,9.62],"325":[14.5,18.6],"326":[72.5,87.5],"327":[5.6,8.7],"328":[27.6,34.3],"329":[58.6,66.5],"330":[2.1,3.0],"331":[6.4,8.12],"332":[24.5,34.6],"333":[87.6,97.5],"334":[248.0,286.0],"335":[9.8,12.8],"336":[16.82,23.81],"337":[16.82,23.81],"338":[0.45,1.65],"339":[5.8,8.1],"340":[17.5,30.5],"341":[49.5,71.2],"342":[2.1,3.6],"343":[6.8,8.5],"344":[18.5,33.5],"345":[0.6,1.65],"346":[3.0,4.5],"347":[7.5,10.5],"348":[9.7,14.8],"349":[31.5,57.6],"350":[128.0,237.0],"351":[3.08,6.0],"352":[13.04,20.5],"353":[46.35,68.27],"354":[43.3,87.5],"355":[120.0,187.4],"356":[21.0,38.5],"357":[47.5,69.5],"358":[8.4,17.6],"359":[23.1,40.8],"360":[2.9,4.15],"361":[6.75,11.7],"362":[4.85,6.35],"363":[11.75,14.75],"364":[38.5,47.6],"365":[5.05,6.32],"366":[10.5,22.5],"367":[2.18,5.76],"368":[7.68,14.3],"369":[26.0,37.1],"370":[66.8,89.3],"371":[5.16,8.3],"372":[35.6,59.1],"373":[5.97,8.7],"374":[15.1,21.2],"375":[4.82,5.5],"376":[4.7,5.8],"377":[15.5,21.6],"378":[79.6,87.5],"379":[0.3,0.9],"380":[1.15,1.9],"381":[9.32,14.5],"382":[15.5,25.5],"383":[33.0,45.0],"384":[16.0,27.7],"385":[71.0,100.0],"386":[160.7,200.0],"387":[6.68,10.8],"388":[27.9,57.1],"389":[77.0,91.3],"390":[5.0,6.9],"391":[9.8,19.1],"392":[61.3,84.3],"393":[7.5,11.0],"394":[41.0,67.7],"395":[110.0,159.0],"396":[2.97,4.19],"397":[7.65,11.08],"398":[2.8,4.8],"399":[28.0,48.0],"400":[3.99,5.5],"401":[13.4,19.1],"402":[49.0,56.0],"403":[6.63,9.37],"404":[16.9,24.7],"405":[49.3,71.3],"406":[2.95,3.4],"407":[20.5,28.6],"408":[66.5,89.0],"409":[58.5,80.0],"410":[2.91,3.89],"411":[10.3,17.1],"412":[1.53,3.04],"413":[4.07,7.6],"414":[5.8,6.4],"415":[8.6,10.2],"416":[19.2,21.5],"417":[19.2,21.5],"418":[18.7,27.3],"419":[41.5,65.0],"420":[3.1,5.13],"421":[36.7,59.3],"422":[4.0,6.13],"423":[27.5,40.0],"424":[40.5,67.3],"425":[8.9,13.0],"426":[48.0,71.0],"427":[0.35,0.95],"428":[1.8,3.13],"429":[6.0,9.05],"430":[2.6,3.77],"431":[4.9,5.7],"432":[12.07,18.3],"433":[58.6,74.9],"434":[0.21,0.89],"435":[1.06,2.09],"436":[18.1,39.6],"437":[63.9,85.0],"438":[5.75,7.6],"439":[19.01,28.3],"440":[41.0,55.0],"441":[3.39,4.75],"442":[36.7,67.9],"443":[8.5,13.3],"444":[30.5,47.0],"445":[77.0,115.0],"446":[3.7,5.0],"447":[6.83,9.7],"448":[41.0,75.8],"449":[4.9,6.5],"450":[9.65,17.6],"451":[90.0,130.0],"452":[1.5,3.15],"453":[6.0,9.9],"454":[1.2,2.91],"455":[12.7,21.5],"456":[43.0,81.6],"457":[1.9,3.65],"458":[9.9,17.0],"459":[1.8,3.6],"460":[4.5,10.5],"461":[0.95,2.0],"462":[4.73,8.9],"463":[285.0,450.0],"464":[1.0,2.9],"465":[3.3,6.7],"466":[110.0,143.0],"467":[14.0,28.0],"468":[59.0,101.0],"469":[31.0,66.0],"470":[243.0,440.0],"471":[1.5,3.3],"472":[65.0,105.0],"473":[340.0,770.0],"474":[3.5,6.0],"475":[97.0,164.0],"476":[830.0,2000.0],"477":[1.0,2.2],"478":[9.0,15.0],"479":[1.27,2.68],"480":[70.0,117.0],"481":[0.6,1.4],"482":[67.0,120.0],"483":[2.0,3.7],"484":[80.0,140.0],"485":[0.8,1.66],"486":[97.3,175.0],"487":[0.6,1.5],"488":[2.8,5.7],"489":[0.27,0.9],"490":[1.2,2.3],"491":[1.5,3.0],"492":[4.0,8.0],"493":[4.3,6.2],"494":[1.9,3.83],"495":[21.0,35.8],"496":[50.0,70.0],"1-2":[13.5,17.8],"1-3":[13.5,17.8],"1-4":[13.5,17.8],"1-5":[13.5,17.8],"4-2":[246.0,315.0],"4-3":[65.0,97.0],"7-2":[183.0,267.0],"10-2":[137.0,172.0],"11-7":[93.7,140.0],"20-5":[59.0,71.09],"29-2":[668.5,870.4],"31-2":[40.0,60.0],"35-2":[55.7,72.7],"40-7":[84.4,110.2],"43-2":[72.4,105.0],"48-2":[61.03,79.06],"65-5":[167.0,191.0],"78-3":[192.5,252.0],"84-2":[98.5,137.0],"107-2":[320.0,610.0],"110-2":[107.6,165.5],"115-2":[468.0,694.0],"117-2":[160.5,211.08],"120-3":[5.0,9.0],"122-2":[11.07,15.06],"131-2":[168.0,227.5],"144-2":[58.06,76.02],"189-3":[122.05,175.2],"190-3":[122.05,175.2],"191-3":[122.05,175.2],"192-3":[122.05,175.2],"200-2":[38.7,55.0],"204-2":[228.0,342.0],"206-2":[32.0,50.0],"218-2":[135.0,220.0],"228-2":[210.5,300.0],"233-2":[35.0,50.0],"238-3":[330.0,500.0],"245-2":[133.0,215.0],"254-2":[172.0,270.0],"286-2":[865.0,1100.0],"288-2":[64.3,93.0],"329-2":[96.6,150.0],"493-2":[13.3,39.9]}
const v18Moves=['闪击','鸣沙陷阱','魔能爆','折射','砂糖弹球']
const manaTable=[45,70,90,110,135,155,165,180,190,200,210]
const gapTable=[60,80,100,120,140,150,160,170,180,190,200]
function gapPower(n){return gapTable[Math.max(0,Math.min(10,Math.ceil(n/30)))]}
function weightKey(p){return p.stageId||p.formKey||p.id}
function petWeight(p){
 const key=weightKey(p),[lo,hi]=weightRanges[key]||weightRanges[p.id]
 return p.weights?.[key]??Number(((lo+hi)/2).toFixed(4))
}
function defenseValue(p){const boost=defenseBoost(p,false);return Math.round(stats(p)[3]*(1+Math.max(0,boost))/(1+Math.max(0,-boost)))}
function moveGap(p,k){
 const q=front(1-teamIndex(p))
 if(k==='砂糖弹球')return +Math.abs(petWeight(p)-petWeight(q)).toFixed(4)
 return k==='闪击'?stats(p)[5]-stats(q)[5]:defenseValue(p)-defenseValue(q)
}
function gapNote(p,k){return (k==='闪击'?'速度差 ':k==='鸣沙陷阱'?'物防差 ':'体重差 ')+moveGap(p,k)+(k==='砂糖弹球'?' kg':'')}
function basePower18(p,k){
 if(k==='魔能爆')return manaTable[Math.min(10,Math.floor(p.paying?.k===k?p.paying.c:p.en))]
 if(G&&G.s[teamIndex(p)].team.includes(p)){
  if(k==='闪击'||k==='鸣沙陷阱')return gapPower(moveGap(p,k))
  if(k==='砂糖弹球'){const gap=moveGap(p,k);return 20+20*[4,14,30,60,120].filter(x=>gap>=x).length}
 }
 return M[k][1]
}
const refractionText={2:'威力 +10',3:'回复 15%',4:'对手灼烧 4 层',5:'全技能能耗 −1',6:'魔攻 +30%',8:'对手速度 −40、连击 −2',9:'对手冻结 2 层',10:'对手魔防 −40%',11:'速度 +20',12:'对手中毒 2 层',13:'对手物防 −40%',14:'物攻 +30%',15:'连击 +1',16:'对手双攻 −30%',17:'对手能量 −2',18:'吸血 +30%',19:'物防 +30%',20:'对手星陨 +1'}
function refractionTypes(p){return [...new Set(p.m.filter(k=>k!=='折射').map(k=>skillType(k,p)))]}
function refract(i,p,q){
 for(const t of refractionTypes(p)){
  switch(t){
  case 2:gain(p,'flat',10);break
  case 3:heal(p,.15);break
  case 4:inflict(q,'burn',4,p);break
  case 5:gain(p,'wet',1);break
  case 6:gain(p,'magic',.3);break
  case 8:q.speed-=40;q.combo-=2;break
  case 9:inflict(q,'freeze',2,p);break
  case 10:q.res-=.4;break
  case 11:gain(p,'speed',20);break
  case 12:inflict(q,'poison',2,p);break
  case 13:q.def-=.4;break
  case 14:gain(p,'atk',.3);break
  case 15:gain(p,'combo',1);break
  case 16:q.atk-=.3;q.magic-=.3;break
  case 17:energy(q,-2);break
  case 18:gain(p,'drain',.3);break
  case 19:gain(p,'def',.3);break
  case 20:giveStars(i,1);break
  }
  say('折射 · '+T[t]+'系 · '+refractionText[t],i)
 }
}
const ballNames='普通咕噜球 高级咕噜球 国王球 美妙球 好战球 光合球 网兜球 暗星球 调温球 绝缘球 淘沙球 变幻球 柔软咕噜球'.split(' ')
const ballEffects=[['五维 +5%'],['五维 +10%'],['五维 +15%'],['威力 +20','对手双攻 −30%'],['物攻 +40%','对手魔防 −40%'],['回复 10%','魔攻 +40%'],['连击 +1','全技能能耗 −1'],['对手能量 −1','吸血 +30%'],['对手冻结 1 层','对手灼烧 4 层'],['对手中毒 1 层','速度 +50'],['对手速度 −40、连击 −2','对手物防 −40%'],['双防 +30%','对手星陨 +1'],['随机一种单项效果']]
const softPool=ballEffects.slice(3,12).flat()
function ballEntry(i,p){
 const q=front(1-i),n=ballNames.indexOf(p.ball||ballNames[0]),effects=n===12?[randomChoice(softPool)]:ballEffects[n]
 const before=debuffSnapshot(q)
 for(const e of effects)switch(e){
 case '五维 +5%':case '五维 +10%':case '五维 +15%':{
  const rate=(n+1)/20
  for(const f of ['atk','magic','def','res'])gain(p,f,rate)
  gain(p,'speed',Math.round(stats({...p,speed:0},true)[5]*rate));break}
 case '威力 +20':gain(p,'flat',20);break
 case '对手双攻 −30%':q.atk-=.3;q.magic-=.3;break
 case '物攻 +40%':gain(p,'atk',.4);break
 case '对手魔防 −40%':q.res-=.4;break
 case '回复 10%':heal(p,.1);break
 case '魔攻 +40%':gain(p,'magic',.4);break
 case '连击 +1':gain(p,'combo',1);break
 case '全技能能耗 −1':gain(p,'wet',1);break
 case '对手能量 −1':energy(q,-1);break
 case '吸血 +30%':gain(p,'drain',.3);break
 case '对手冻结 1 层':inflict(q,'freeze',1,p);break
 case '对手灼烧 4 层':inflict(q,'burn',4,p);break
 case '对手中毒 1 层':inflict(q,'poison',1,p);break
 case '速度 +50':gain(p,'speed',50);break
 case '对手速度 −40、连击 −2':q.speed-=40;q.combo-=2;break
 case '对手物防 −40%':q.def-=.4;break
 case '双防 +30%':gain(p,'def',.3);gain(p,'res',.3);break
 case '对手星陨 +1':giveStars(i,1);break
 }
 addDebuffUses(p,debuffSnapshot(q).filter((v,j)=>v<before[j]).length)
 p.ballEffect=ballNames[n]+' · '+effects.join('、');if(!p.mask)say(title(p)+' · '+p.ballEffect,i)
}
const diceText=['','大失败 · 回合末自身 −20% HP、−2 EN，对手 +10% HP、+1 EN','普通 · 威力 +20','火 · 行动后灼烧 6 层','水 · 能耗 −1','地 · 连击 −2','冰 · 回合末冻结 2 层','毒 · 行动后中毒 2 层','翼 · 连击 +2','萌 · 双攻 −50%','幽 · 回合末能量 −2','草 · 回合末回复 10%','武 · 物攻 +50%','光 · 魔攻 +50%','虫 · 物防 −80%','龙 · 魔防 −80%','电 · 速度 +50','恶 · 吸血 +50%','机械 · 双防 +50%','幻 · 回合末星陨 2 层','大成功 · 回合末自身 +20% HP、+2 EN，对手 −10% HP、−1 EN']
function entry18(i,p){
 if(has22(p,'契约的形状'))ballEntry(i,p)
 if(has22(p,'游戏的本质')){
  p.roll=p.id===491?11+Math.floor(rand()*6):1+Math.floor(rand()*20)
  if(!p.mask)say(title(p)+' · '+diceFace(p)+' 点 · '+diceText[p.roll],i)
 }
}
function diceFace(p){return p.id===491?p.roll-10:p.roll}
function diceCount(n,p){
 if(!G||(!front(0)?.roll&&!front(1)?.roll)||p!==front(0)&&p!==front(1))return 0
 return Number(!!front(0).hp&&front(0).roll===n)+Number(!!front(1).hp&&front(1).roll===n)
}
function diceAfter(i){
 const p=front(i),n=p.roll
 if(!p.hp||n!==3&&n!==7)return
 for(const x of [p,front(1-i)])if(x.hp)inflict(x,n===3?'burn':'poison',n===3?6:2,x===p?null:p)
 say('点数 '+diceFace(p)+' · '+diceText[n],i)
}
function diceEnd(){
 for(const i of [0,1]){
  const p=front(i),q=front(1-i),n=p.roll
  if(!p.hp||![1,6,10,11,19,20].includes(n))continue
  say('点数 '+diceFace(p)+' · '+diceText[n],i)
  if(n===1){hurt(i,Math.round(stats(p)[0]*.2));energy(p,-2);if(q.hp){heal(q,.1);energy(q,1)}}
  if(n===20){heal(p,.2);energy(p,2);if(q.hp){energy(q,-1);hurt(1-i,Math.round(stats(q)[0]*.1))}}
  if(n===19){giveStars(i,2);const s=G.s[i];negative(s,'星陨',2)}
  for(const x of [p,q])if(x.hp){
   if(n===6)inflict(x,'freeze',2,x===p?null:p)
   if(n===10)energy(x,-2)
   if(n===11)heal(x,.1)
  }
 }
}
// V19. Shared battle history counts successful uses, not hits or UI previews.
const traits19=new Set(('最好的伙伴 双向光速 陨落 复方汤剂 慢热型 结晶水 散热 盘根木 淬炼火 虫群鼓舞 身经百练 守护者 渗透 拨浪鼓 蒸汽膨胀 定向精炼 搜刮 旧玩具 珊瑚骨 茶多酚 吉利丁片 美拉德反应 '+
 '冰封 共鸣 冻土 消波块 悲悯 自由飘 冰钻 和弦共振 守护之心 冷光源 热成像 保守派 石头大餐 '+
 '溶解扩散 乘风连击 扩散侵蚀 灵魂灼伤 圣火骑士 思维之盾 毒腺 泛音列 鼓气 洄游 爆裂玉米 虫草多糖 大雪球 大火球 吐水 沙滩节拍 咔咔冲刺 '+
 '毒牙 捉迷藏 加个雪球 高吹雪 诅咒 扎手 坚韧铠甲 虚假宝箱 振奋虫心 付给恶魔的赎价 花精灵 幸福铃音 整点报时 耐活王 戏耍 营养液泡').split(' '))
const leaders19=['裁决','滋养','点燃','净化','溶解腐蚀','坠星','深层侵蚀','盛宴','贪得无厌','月相','烈冰钻','扫荡','蒸汽革命']
for(const name of leaders19)bossTraits.add(name)
for(const d of Object.values(D))if(traits19.has(d.p))d.ok=true
function initial19(p){
 const a=trait(p)
 p.startTypes=p.m.map(k=>M[k][2]);p.nextPair=[]
 if(['散热','结晶水','慢热型','盗魂铃'].includes(a))p.en=0
 if(a==='盘根木')p.hp=Math.round(p.hp*.1)
 return p
}
const typeCount19=(p,t)=>(p.startTypes||[]).filter(x=>x===t).length
function passiveLog(p,msg){if(!p.mask)say(title(p)+' · '+trait(p)+' · '+msg,teamIndex(p))}
function changeStats19(p,n,keys=stages.slice(0,4)){
 if(n)for(const key of keys)gain(p,key,n)
}
function history19(i,k,t,ok){
 const s=G.s[i],h=s.history19
 if(ok)h.counters++
 if(cat(k)==='防御')h.defenses++
 if(cat(k)==='状态')h.states++
 if(k==='聚能')h.focus++
 else h.types[t]=(h.types[t]||0)+1
 for(const x of s.team){
  if(x.entries||!x.hp)continue
  const a=trait(x),before=x.en
  if(a==='慢热型'&&ok)energy(x,5)
  if(a==='散热'&&t===4||a==='结晶水'&&t===9)energy(x,3)
  if(a==='盘根木'&&t===3)heal(x,.3)
  if(a==='淬炼火'&&t===4&&(h.types[4]||0)<=10){changeStats19(x,.1);gain(x,'speed',10)}
  if(x.en!==before)passiveLog(x,'后台能量 '+x.en)
 }
}
function entry19(i,p,old){
 const s=G.s[i],h=s.history19,q=front(1-i),enemy=G.s[1-i].history19
 if(old!==p&&old.entries){
  h.swaps++
  if(q.hp)for(let n=copies22(q,'珊瑚骨');n>0;n--)gain(q,'wet',3)
  for(const name of traitsOf22(old))switch(name){
  case '茶多酚':p.immunity='parasite';heal(p,.2);break
  case '吉利丁片':p.immunity='freeze';changeStats19(p,.2,['def','res']);break
  case '美拉德反应':p.immunity='burn';changeStats19(p,.2,['atk','magic']);break
  }
  if(p.immunity)say(who(i)+' · '+trait(old)+'生效，接替成员获得免疫',i)
 }
 const fire=h.types[4]||0,search=enemy.focus+enemy.swaps
 for(const name of traitsOf22(p))switch(name){
 case '衡量':mirror21(p,buffState21(q),{});break
 case '稀兽花宝':flower22(i,p,q);break
 case '猫精灵的礼物':if(h.pairs)gain(p,'atk',.4*h.pairs);break
 case '虫群鼓舞':{
  const n=s.team.filter(x=>x!==p&&types(x).includes(13)).length
  changeStats19(p,n*.1);if(n)gain(p,'speed',Math.round(stats(p,true)[5]*n*.1));break}
 case '身经百练':p.entryBonus=h.counters;break
 case '守护者':gain(p,'wet',s.team.reduce((n,x)=>n+(x===p?0:x.moeCount),0));break
 case '渗透':changeStats19(p,.05*((h.types[8]||0)+(h.types[14]||0)));break
 case '拨浪鼓':p.entryBonus=h.states;break
 case '蒸汽革命':changeStats19(p,.05*fire,['def']); // falls through
 case '蒸汽膨胀':gain(p,'flat',10*fire);break
 case '定向精炼':p.entryBonus=h.defenses;break
 case '扫荡':gain(p,'res',.1*search); // falls through
 case '搜刮':gain(p,'magic',.2*search);break
 case '旧玩具':changeStats19(p,Object.keys(h.types).length*.1,['atk','magic']);break
 }
}
function skill19(i,p,q,k,t,c,ok){
 const o=G.s[1-i],s=G.s[i]
 history19(i,k,t,ok)
 for(const a of traitsOf22(p))switch(a){
 case '溶解扩散':case '溶解腐蚀':if(t===5)inflict(q,'poison',typeCount19(p,12)*(a==='溶解腐蚀'?2:1),p);break
 case '乘风连击':if(t===15)gain(p,'combo',1);break
 case '扩散侵蚀':case '深层侵蚀':if((t===5||a==='深层侵蚀')&&count22(o,'中毒'))inflict(q,'poison',2*count22(o,'中毒'),p);break
 case '灵魂灼伤':if(t===9)inflict(q,'burn',4,p);if(t===4)inflict(q,'freeze',2,p);break
 case '圣火骑士':if(ok)p.heat=2;break
 case '思维之盾':if(ok)gain(p,'saving',5);break
 case '毒腺':if(c<=1)inflict(q,'poison',4,p);break
 case '泛音列':if(cat(k)==='状态')tax(q,'attack',k,2,3);break
 case '鼓气':if(c===3)changeStats19(p,.2);break
 case '爆裂玉米':if(t===3)inflict(q,'burn',4,p);if(t===4)parasite(q,1);break
 case '虫草多糖':if(t===3)offer(s);if(t===13)parasite(q,1);break
 case '吐水':if(k==='水弹'){changeStats19(q,.1,['atk','magic']);q.def-=.1;q.res-=.1}break
 case '沙滩节拍':p.beach=t===5;break
 case '大雪球':case '大火球':
  if(t===(a==='大雪球'?9:4)&&!p.nextPair.includes(k)){
   p.nextPair.push(k)
   if(p.nextPair.length===2){p.nextPair=[];if(t===9)inflict(q,'freeze',4,p);else p.skipCharge=true;passiveLog(p,t===9?'冻结 +4':'下次免蓄力')}
  }break
 }
}
function status19(p,n,count,source){
 const a=trait(source)
 for(let repeat22=copies22(source,'毒牙');repeat22>0;repeat22--)if(n==='poison'){p.atk-=.4;p.speed-=40}
 if(n!=='freeze')return
 for(let repeat22=copies22(source,'捉迷藏');repeat22>0;repeat22--)p.surcharge++
 if(has22(source,'高吹雪')&&!source.snowDone){
  source.snowLayers=(source.snowLayers||0)+count
  if(source.snowLayers>=10){source.snowDone=true;G.weather='暴风雪';G.duration=5;passiveLog(source,'暴风雪 5 回合')}
 }
}
function traitPower19(p,t){
 return traitsOf22(p).reduce((v,a)=>v+powerFromTrait22(p,t,a),0)
}
function powerFromTrait22(p,t,a){
 const n=p.entryBonus||0
 if(a==='夺目'&&t!==6)return .25
 if(a==='天通地明'&&front(1-teamIndex(p)).line===-1)return 1
 if(a==='秋收'&&G.environment===3&&t===19)return .5
 if(a==='变形活画')return portraitLayers(p)*.1
 if(a==='绒粉星光'){
  const q=front(1-teamIndex(p))
  if(!q.route&&q.line>=0&&!types(q).includes(blood(q)))return 1
 }
 if(a==='冻土'&&t===8)return typeCount19(p,9)*.1
 if(a==='身经百练'&&(t===5||t===14))return n*.2
 if(a==='定向精炼'&&(t===19||t===8))return n*.1
 if(a==='冷光源'&&t===9&&G.previous.includes(15)||a==='热成像'&&t===13&&G.previous.includes(4))return 1
 if(a==='坠星')return .2*stars(G.s[1-teamIndex(p)])
 if(a==='冰钻'||a==='烈冰钻')return .1*totalFee(front(1-teamIndex(p)))
 return 0
}
function end19(i,p){
 if(!p.hp)return
 for(const name of traitsOf22(p))switch(name){
 case '花精灵':offer(G.s[i]);break
 case '幸福铃音':if(G.weather==='霞光梦境')parasite(front(1-i),3);break
 case '整点报时':if(!p.chimed&&p.spent===12){p.chimed=true;heal(p,1);energy(p,10);passiveLog(p,'回满生命和能量')}break
 }
}
function poisonHit19(i,layers){
 const repeat=[0,1].some(j=>front(j).hp&&has22(front(j),'复方汤剂'))
 for(let pass=0;pass<(repeat?2:1)&&front(i).hp;pass++)poisonOnce19(i,layers)
}
function poisonOnce19(i,layers){
 const p=front(i),q=front(1-i),before=p.hp
 hurt(i,Math.round(stats(p)[0]*.03*layers))
 if(traitsOf22(q).some(name=>['耐活王','月相'].includes(name)))recover(q,before-p.hp)
}
const wishElements={裁决:6,滋养:3,点燃:4,净化:5}
function leaderWish(p){
 const t=wishElements[trait(p)],category=wishType(p),k=T[t]+'系愿力冲击·'+category
 M[k]=[2,80,t,category];info[k]=[...M[k],'按出手时较高的攻击能力计算。']
 return k
}
function refreshLeaderWish(p){
 if(!wishElements[trait(p)])return
 const n=p.m.findIndex(k=>k.includes('系愿力冲击·'))
 if(n>=0)p.m[n]=leaderWish(p)
}

const traits20=new Set('预警 猫精灵的礼物 盗魂铃 对流 倾轧 基因编辑 石天平 上锁 威慑 逐魂鸟 惊吓 起飞加速 嫉妒 化茧 无忧无虑 拉拉队长 迎宾 换牙 嫁祸 腾挪 保卫 好象坏象 变形活画 绒粉星光 风速仪 焰色反应 煤渣草 蚀刻 星地善良 得寸进尺 张弛有度'.split(' '))
const leaders20=['先知','相争','游弋']
for(const a of leaders20)bossTraits.add(a)
for(const d of Object.values(D))if(traits20.has(d.p))d.ok=true
function livingTrait(a){return [0,1].some(i=>front(i).hp&&has22(front(i),a))}
function portraitLayers(p){
 if(!G||!has22(p,'变形活画'))return 0
 const i=G.s.findIndex(s=>s.team.includes(p))
 return i<0?0:removableLayers(front(1-i))
}
function used20(i,p,q,k,fee){
 p.usedSkill=true
 G.fees20[i]=fee
 G.feeSum20+=fee
 if(has22(q,'上锁')&&q.hp&&k!=='聚能')p.until[k]=Math.max(p.until[k]||0,G.r+2)
 if(k==='聚能')for(const x of G.s[1-i].team)if(!x.entries&&x.hp&&has22(x,'盗魂铃'))energy(x,5)
}
function chess20(p,k,ok){
 if(!ok||!p.hp)return
 const a=traitsOf22(p).find(x=>['腾挪','保卫','好象坏象'].includes(x))
 if(!(a==='腾挪'&&attack(k)||a==='保卫'&&cat(k)==='防御'||a==='好象坏象'&&cat(k)==='状态'))return
 p.chessWins=(p.chessWins||0)+1
 if(a==='保卫'&&p.chessWins<2)return
 p.id=192;delete p.stageId;p.moeHistory=[];p.moeCount=0;p.moe=false
 p.hp=stats(p)[0];p.en=10
 say(a+' · 变为棋绮后，回满生命和能量',teamIndex(p))
}
function end20(i,p){
 if(!p.hp)return
 const q=front(1-i),a=trait(p),x=G.fees20[i],y=G.fees20[1-i]
 if(has22(p,'石天平')&&q.hp&&x!=null&&y!=null&&x>y)energy(q,y-x)
 for(let repeat22=copies22(p,'安眠');repeat22>0;repeat22--)if(G.night){heal(p,.05);energy(p,1)}
 for(let repeat22=copies22(p,'扫拖一体');repeat22>0;repeat22--)sweep21(i,p)
 if(has22(p,'蚀刻')&&q.hp&&q.poison>=2){
  const n=Math.floor(q.poison/2);q.poison%=2
  for(let j=0;j<n;j++)negative(G.s[1-i],'中毒')
  passiveLog(p,'转化中毒印记 ×'+n)
 }
}
function burnDecay20(p){
 const n=Math.ceil(p.burn/2)
 if(livingTrait('煤渣草'))p.burn+=n
 else{
  p.burn-=n
  if(p.hp&&livingTrait('焰色反应'))inflict(p,'poison',n,null)
 }
}
function relief20(i){
 const p=front(i)
 if(!p.hp||p.en||p.charging||p.lock)return
 const j=bench(i).find(n=>trait(G.s[i].team[n])==='星地善良')
 if(j!=null)enter(i,j)
}

function warnings20(){
 if(G.end||!front(0).hp||!front(1).hp||G.warnedRound===G.r)return
 G.warnedRound=G.r
 const threatened=[0,1].filter(i=>{
  const p=front(i),q=front(1-i)
  if(!traitsOf22(p).some(name=>['先知','预警','哨兵'].includes(name))||q.stun===G.r)return false
  return q.m.some((k,n)=>attack(k)&&atSlot(q,n,()=>{
   const saved=q.branch
   try{
    return (choices21(q,k)?.map((_,n)=>n)||[0]).some(b=>{
     q.branch=b
     return available(q,k)&&!requiresCharge(q,k)&&forecast(1-i,k)>=p.hp
    })
   }finally{q.branch=saved}
  }))
 })
 for(const i of threatened){
  const p=front(i)
  gain(p,'speed',50);p.warnedAt=G.r
  if(has22(p,'先知'))changeStats19(p,.5,['atk','magic'])
  passiveLog(p,'检测到致命攻击，速度 +50'+(has22(p,'先知')?'，双攻 +50%':''))
 }
}

function immune20(p,q,k){
 if(p===q)return false
 if(has22(q,'逐魂鸟'))return attack(k)&&cost(p,k)<=1
 if(has22(q,'惊吓'))return (p.paying?.k===k?p.paying.energyAfter:Math.max(0,p.en-cost(p,k)))===0
 return false
}
function changesCharge20(p,k){
 return p.charging&&!releasing(p,k)&&p.m.includes(k)&&traitsOf22(p).some(name=>['嫉妒','游弋'].includes(name))
}

const traits21=new Set('奔波命 防过载保护 换碟 有求必应 一意孤行 安眠 秋收 洁癖 孤傲 瞳中倒影 灰色肖像 扫拖一体 长久保存制法 衡量 王子的诺言 异类 展翅 系统发育 光度换算 警惕 哨兵 盲从 留学生 魔术帽'.split(' '))
const leaders21=['齐鸣']
for(const a of leaders21)bossTraits.add(a)
for(const d of Object.values(D))if(traits21.has(d.p))d.ok=true
const vacant22='空槽'
M[vacant22]=[0,0,0,'空槽']
function allowCopies21(p,k){return k===vacant22&&has22(p,'翻垃圾桶')|| has22(p,'盲从')&&drawNames.includes(k)}
function legalSlots21(p){
 return p.m.length===4&&p.m.every((k,n)=>(k!==vacant22&&p.m.indexOf(k)===n)||allowCopies21(p,k))
}
function morph21(i,p,k){
 if(!p.m.includes(k)||k.includes('愿力冲击')||p.draws?.[slot(p,k)-1])return null
 if(skillType(k)===13&&k!=='虫鸣'&&G.s[i].team.some(x=>x.hp&&has22(x,'齐鸣')))return a=>a==='虫鸣'
 if(livingTrait('魔术帽')||has22(p,'换碟')&&discPower21[k])return a=>skillType(a)===skillType(k,p)
 return null
}
function exitTiming21(p,k,b=0){
 const a=trait(p)
 if(has22(p,'防过载保护')||has22(p,'哨兵')&&p.warnedAt===G.r)return '行动后'
 if(has22(p,'奔波命')&&cat(k)==='防御')return '回合末'
 if(has22(p,'警惕')&&p.en<=cost(p,k,b))return '回合末若能量为零'
 return ''
}
function leave21(i,p,action){
 if(!p.hp||front(i)!==p||G.s.some(s=>!s.mana))return
 const why=exitReason(p,action.k,i)
 if(why){passiveLog(p,'未脱离 · '+why);return}
 const j=bench(i).includes(action.j)?action.j:best(i)
 if(j==null)return
 passiveLog(p,'脱离');enter(i,j)
}
function afterAction21(i,p,action){
 if(exitTiming21(p,action.k,action.b)==='行动后'&&!G.dig?.[i])leave21(i,p,action)
 if(has22(p,'奔波命')&&cat(action.k)==='防御')p.leaveRound=G.r
}
function endExit21(i,p,action){
 if(p.leaveRound===G.r||has22(p,'警惕')&&!p.en)leave21(i,p,action)
}

function wingChoice21(p,k){
 return has22(p,'异类')&&attack(k)&&skillType(k,p)===15&&p.m.includes(k)
}
function wingDrain21(p,k,b=p.branch){
 return wingChoice21(p,k)&&b>=(branches[k]?2:1)
}
function choices21(p,k){
 if(k==='聚能'&&has22(p,'长久保存制法'))return ['回复 5 能量','偷取对方 3 能量']
 if(wingChoice21(p,k)){
  const base=branches[k]||['正常使用']
  return [...base,...base.map(s=>(branches[k]?s+' · ':'')+'吸血 100%')]
 }
 if(has22(p,'光度换算')&&skillType(k)===4&&p.m.includes(k))return ['正常使用','失去 15% 生命，光系威力永久 +30']
 return branches[k]
}
function choiceAfter21(i,p,k,t){
 if(has22(p,'光度换算')&&p.branch&&t===4&&p.hp){
  p.lightPower=(p.lightPower||0)+30
  passiveLog(p,'光系威力永久 +'+p.lightPower)
  hurt(i,Math.round(stats(p)[0]*.15))
 }
}

function share21(p,key,n){
 if(n<=0||!has22(p,'系统发育')||!p.hp)return
 const i=teamIndex(p)
 if(front(i)!==p)return
 const recipients=bench(i).map(j=>G.s[i].team[j])
 const room=x=>key==='hp'?stats(x,true)[0]-x.hp:traitsOf22(x).some(name=>['地脉馈赠','多人宿舍'].includes(name))?Infinity:10-x.en
 const allocation=new Map()
 for(let j=0;j<n;j++){
  const candidates=recipients.filter(x=>room(x)>(allocation.get(x)||0))
  if(!candidates.length)break
  const x=randomChoice(candidates)
  allocation.set(x,(allocation.get(x)||0)+1)
 }
 for(const [x,amount] of allocation){
  if(key==='hp')recover(x,amount);else energy(x,amount)
  passiveLog(p,title(x)+(key==='hp'?' 生命 +':' 能量 +')+amount)
 }
}

function buffState21(p){
 const out={}
 for(const key of new Set([...Object.keys(buffLabels),...Object.keys(gainUnit),'sync']))out[key]=Math.max(0,Number(p[key])||0)
 for(const key of stages)out['permanent.'+key]=Math.max(0,p.permanentStats[key])
 return out
}
function promise21(p,good){
 const key=good?'blessingAt':'curseAt'
 if(p[key]===G.r||!p.hp||front(teamIndex(p))!==p)return
 p[key]=G.r
 if(good)p.wet+=1+budLayers(p)
 else p.surcharge++
 passiveLog(p,good?'全技能能耗 −1':'全技能能耗 +1')
}
function mirror21(p,after,before){
 for(const [key,value] of Object.entries(after)){
  const n=value-(before[key]||0)
  if(n<=0)continue
  if(key.startsWith('permanent.')){
   const field=key.slice(10)
   p.permanentStats[field]+=n+budLayers(p)*gainUnit[field]
  }else if(key in gainUnit)gain(p,key,n)
  else if(typeof p[key]==='boolean')p[key]=true
  else if(key==='heat')p.heat=value
  else p[key]=(p[key]||0)+n
 }
}
function watch21(){
 const ps=[front(0),front(1)]
 if(!ps.some(p=>traitsOf22(p).some(name=>['衡量','王子的诺言'].includes(name))))return null
 return ps.map(p=>({p,entry:p.entries,good:buffState21(p),bad:[...debuffSnapshot(p),...['poison','burn','freeze','lock','electric'].map(k=>-p[k])]}))
}
function settle21(before){
 if(!before)return
 const after=watch21()
 if(!after)return
 for(const [i,{p,entry,good,bad}] of before.entries()){
  if(!p.hp||p!==front(i)||p.entries!==entry)continue
  const x=after[i],o=after[1-i]
  if(has22(p,'衡量')&&o.p===before[1-i].p&&o.entry===before[1-i].entry)mirror21(p,o.good,before[1-i].good)
  if(has22(p,'王子的诺言')){
   if(Object.keys(good).some(k=>x.good[k]>good[k]))promise21(p,true)
   if(x.bad.some((v,j)=>v<bad[j]))promise21(p,false)
  }
 }
}

function focus21(p,q){
 if(!has22(p,'长久保存制法')||!p.branch)return energy(p,5)
 const amount=Math.min(3,q.en)
 energy(q,-amount);energy(p,amount);passiveLog(p,'偷取 '+amount+' 能量')
}
function inherit21(i,old,p){
 if(!old.entries||old===p)return
 const q=front(1-i)
 if(old.hp){
  const source=has22(old,'瞳中倒影')?old:q.hp&&has22(q,'瞳中倒影')?q:null
  if(source){
   const a=stats(source,true)[0],b=stats(p,true)[0],ratio=source.hp/a
   source.hp=Math.max(1,Math.round(a*p.hp/b));p.hp=Math.max(1,Math.round(b*ratio))
   passiveLog(source,'交换生命比例')
  }
 }
 const giver=has22(old,'洁癖')?old:q.hp&&has22(q,'孤傲')?q:null
 if(!giver)return
 const defaults=normal()
 for(const key of new Set(contractFields)){
  const v=old[key]
  if(!v)continue
  if(key==='tax')p.tax.push(...v)
  else if(key==='fees'||key==='permanentStats'){
   for(const [name,n] of Object.entries(v))p[key][name]=(p[key][name]||0)+n
  }else if(['sleep','stun','fake','refund','heat','phantom','phantomHigh','heatHigh'].includes(key))p[key]=Math.max(p[key]||0,v)
  else if(typeof v==='boolean')p[key]=true
  else p[key]=(p[key]||0)+v
  old[key]=key==='permanentStats'?Object.fromEntries(stages.map(k=>[k,0])):defaults[key]??0
 }
 passiveLog(giver,'接替成员继承增减益')
}
function sweep21(i,p){
 const s=G.s[1-i]
 if(!s.layers&&!s.badCount)return
 const keys=Object.keys({...marks22(s),...marks22(s,true)})
 const key=keys.length===1?keys[0]:randomChoice(keys)
 addMark22(s,key,-1,badMarks.includes(key))
 passiveLog(p,'驱散 '+key+' 印记 1 层');offer(G.s[i])
}
function portrait21(p,q){
 if(!has22(p,'灰色肖像')||!q.hp)return
 for(const obj of [q,q.permanentStats])for(const f of stages)if(obj[f]<0)obj[f]-=3*gainUnit[f]
 for(const f of ['flat','combo'])if(q[f]<0)q[f]-=3*gainUnit[f]
 for(const f of ['poison','burn','freeze','electric','parasite','surcharge','delay'])if(q[f]>0)q[f]+=3
 for(const fee of q.tax)if(fee.n>0)fee.n+=3
}

const discPower21={音波弹:15,音爆:20,金属噪音:20,午夜噪音:5,广播:30}
function doubleChoice21(p,k){
 return !!branches[k]&&traitsOf22(p).some(name=>['有求必应','一意孤行'].includes(name))
}
function castChoice21(i,action,other,ok,stop){
 const p=front(i),q=front(1-i),k=action.k
 if(!traitsOf22(p).some(name=>['有求必应','一意孤行'].includes(name))||['聚能','换位','等待'].includes(k))return castSelected(i,action,other,ok,stop)
 const start=G.log.length,used=()=>G.log.slice(start).some(e=>e.i===i&&e.skill===k)
 const twice=doubleChoice21(p,k)&&!action.automatic
 castSelected(i,action,other,ok,stop)
 if(twice&&(used()||stop[i])&&p.hp&&q.hp&&front(i)===p&&front(1-i)===q&&p.stun!==G.r){
  const b=(action.b||0)^(has22(p,'有求必应')?1:0)
  const blocked=stop[i],cooldown=p.until[k]
  try{
   stop[i]=false
   if(cooldown>G.r)delete p.until[k]
   p.branch=b
   if(available(p,k)){
    passiveLog(p,'再次释放 '+k+' · '+branches[k][b])
    castSelected(i,{...action,b,automatic:true},other,counter(k,other.k)||choiceCounter(k,other.k,b),stop)
   }else passiveLog(p,'无法再次释放 '+k)
  }finally{
   stop[i]=blocked
   if(cooldown)p.until[k]=Math.max(cooldown,p.until[k]||0)
  }
 }
 if(used())p.until[k]=Math.max(p.until[k]||0,G.r+2)
}

const traits22=new Set('稀兽花宝 天通地明 吟游之弦 翻垃圾桶 铭记于月亮 正模标本 狂欢开始'.split(' '))
const leaders22=['夺目']
for(const a of leaders22)bossTraits.add(a)
for(const d of Object.values(D))if(traits22.has(d.p))d.ok=true
const flowers22={2:'威力 +40',3:'回复 20% 生命',4:'对方灼烧 +6',5:'全技能能耗 −2',6:'魔攻 +80%',8:'对方速度 −60、连击 −3',9:'对方冻结 +2',10:'对方魔防 −80%',11:'速度 +100',12:'对方中毒 +2',13:'对方物防 −80%',14:'物攻 +80%',15:'连击 +3',16:'对方双攻 −60%',17:'对方能量 −2',18:'吸血 +50%',19:'双防 +60%',20:'对方星陨印记 +2'}
function flowerText22(p){return bloodName(p)+' · '+(p.route||p.line<0?'无额外效果':flowers22[blood(p)])}
function flower22(i,p,q){
 if(p.route||p.line<0)return
 passiveLog(p,flowerText22(p))
 switch(blood(p)){
 case 2:gain(p,'flat',40);break
 case 3:heal(p,.2);break
 case 4:inflict(q,'burn',6,p);break
 case 5:gain(p,'wet',2);break
 case 6:gain(p,'magic',.8);break
 case 8:q.speed-=60;q.combo-=3;break
 case 9:inflict(q,'freeze',2,p);break
 case 10:q.res-=.8;break
 case 11:gain(p,'speed',100);break
 case 12:inflict(q,'poison',2,p);break
 case 13:q.def-=.8;break
 case 14:gain(p,'atk',.8);break
 case 15:gain(p,'combo',3);break
 case 16:q.atk-=.6;q.magic-=.6;break
 case 17:energy(q,-2);break
 case 18:gain(p,'drain',.5);break
 case 19:changeStats19(p,.6,['def','res']);break
 case 20:giveStars(i,2);break
 }
}

function has22(p,name){return trait(p)===name||!!p.memory22?.includes(name)}
function salvage22(i,p){
 const history=G.s[1-i].recent22||[]
 let cursor=0
 p.salvaged??={}
 p.m.forEach((k,n)=>{
  if(k!==vacant22&&!p.salvaged[n])return
  delete p.morphs[n];delete p.reflected[n];if(p.draws)delete p.draws[n]
  p.m[n]=history[cursor++]||vacant22
  p.salvaged[n]=true
  if(p.m[n]!==vacant22)passiveLog(p,'第 '+(n+1)+' 槽 · '+p.m[n]+' 能耗 −2')
 })
}
function dazzle22(p){
 const d=D[p.id],held=carried(p),extra=[]
 const taken=new Set(p.m.map(k=>skillType(k,p)))
 let pool=[...new Set(d.m)].filter(k=>!d.blood[k]&&!held.includes(k)&&!p.m.includes(k)&&!taken.has(M[k][2]))
 while(extra.length<3&&pool.length){
  const k=randomChoice(pool)
  extra.push(k);pool=pool.filter(other=>M[other][2]!==M[k][2])
 }
 p.m.push(...extra)
 passiveLog(p,'获得 '+extra.join('、'))
}

function copies22(p,name){
 if(!p)return 0
 return Number(trait(p)===name)+(p.memory22?.filter(a=>a===name).length||0)
}
function recordRecent22(s,k){
 if(k==='聚能')return
 const recent=s.recent22??=[]
 if(k.includes('愿力冲击')){
  const captured='复制·愿力冲击·'+T[M[k][2]]+cat(k)
  M[captured]=M[k].slice()
  info[captured]=[...M[captured],'保留对方施放愿力冲击时的系别和伤害类型。']
  k=captured
 }
 const index=recent.findIndex(x=>x===k||x.includes('愿力冲击')&&k.includes('愿力冲击'))
 if(index>=0)recent.splice(index,1)
 recent.unshift(k)
}
function traitsOf22(p){return [trait(p),...(p.memory22||[])]}
function remember22(p,q){
 if(!has22(p,'铭记于月亮'))return
 const name=trait(q)
 ;(p.memory22??=[]).push(name)
 passiveLog(p,'获得特性「'+name+'」')
}

function prepareTeam22(s){
 s.baseSize=s.team.length
 s.guests22={}
 for(const [index,p] of s.team.entries()){
  if(has22(p,'正模标本'))s.specimen22={index,build:{id:454,m:p.m.slice(),iv:p.iv.slice(),n:p.n,line:p.line,route:null}}
  if(!has22(p,'狂欢开始'))continue
  const pool=Object.keys(D).map(Number).filter(id=>D[id].p!=='狂欢开始'&&!s.team.some(x=>x.id===id))
  s.guests22[index]=Array.from({length:3},()=>{
   const id=pool.splice(Math.floor(rand()*pool.length),1)[0],d=D[id]
   const choices=[...new Set(d.m.filter(k=>!d.blood[k]))],m=[]
   while(m.length<4&&choices.length)m.push(choices.splice(Math.floor(rand()*choices.length),1)[0])
   const x=battlePet22({...build(id),m,n:randomChoice(Object.keys(traits)),guestOf:index})
   x.hp=1+Math.floor(rand()*stats(x,true)[0]);x.en=Math.floor(rand()*11)
   return x
  })
 }
}
// A hidden guest can miss the exact round on which its revival falls.
function reviveDue22(x){
 if(!x.revive||x.revive>G.r)return
 delete x.revive
 if(x.hp)return
 x.hp=stats(x,true)[0];x.en=10;say(title(x)+'复活')
}
function attachGuests22(s,p){
 const owner=p.guestOf??s.pos,guests=s.guests22?.[owner]
 if(!guests&&s.team.length===s.baseSize)return
 s.team.splice(s.baseSize,s.team.length-s.baseSize,...(guests||[]))
 for(const guest of guests||[])if(guest.revive<G.r)reviveDue22(guest)
}
function canSwitch22(i,j){
 const s=G.s[i],p=front(i),next=s.team[j]
 if(!next)return false
 if(!p.hp)return next.guestOf==null
 if(p.guestOf!=null)return j===p.guestOf
 return next.guestOf==null||next.guestOf===s.pos
}
function transform22(s,j){
 const x=battlePet22(s.specimen22.build)
 x.en=10;x.hp=stats(x,true)[0]
 say(title(s.team[j])+' · 正模标本 · 满生命、满能量变为未完虫',G.s.indexOf(s))
 s.team[j]=x
}
