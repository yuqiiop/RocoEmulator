M.聚能=[0,0,2,'状态']; M.换位=[0,0,2,'换位'];
const preset=[[155,62,29,298,370,493],[298,155,370,68,378,493],[26,68,378,370,298,493],[372,286,334,230,145,493]];
const names=['地武队','光合轮转','双雷压制','传动演练'],traits={"胆小": [5, 1], "开朗": [5, 2], "急躁": [5, 3], "天真": [5, 4], "浮躁": [5, 0], "固执": [1, 2], "调皮": [1, 4], "孤僻": [1, 3], "坦率": [1, 0], "勇敢": [1, 5], "保守": [2, 1], "稳重": [2, 3], "马虎": [2, 4], "认真": [2, 0], "冷静": [2, 5], "大胆": [3, 1], "淘气": [3, 2], "懒散": [3, 4], "害羞": [3, 0], "悠闲": [3, 5], "沉着": [4, 1], "慎重": [4, 2], "温顺": [4, 3], "实干": [4, 0], "狂妄": [4, 5], "沉默": [0, 1], "平和": [0, 2], "理智": [0, 3], "忧郁": [0, 4], "紧张": [0, 5]};
const natureName=n=>n==="聪明"?"保守":n;
function build(id){let d=D[id];return {id,line:0,route:id===493?'493-2':null,n:natureName(d.n),m:[...new Set(d.m)].slice(0,4),iv:[60,...(d.s[1]>=d.s[2]?[60,0]:[0,60]),0,0,60]}}
function stats(p,previewBase=false){
 let [a,b]=traits[natureName(p.n)];return basePet(p).s.map((s,i)=>Math.round(Math.round(((s+p.iv[i]/2)*(50+p.lv*(i?1:2)))/100+10+(i?0:p.lv))*(i===a?1.2:i===b?.9:1))+(i?50:100)+(i===5?(p.speed||0)+(previewBase?0:5*portraitLayers(p))+(previewBase?0:50*diceCount(16,p))+(p.permSpeed||0)+(p.permanentStats?.speed||0)-(previewBase?0:slowPenalty(p))+(!previewBase&&G&&has22(p,'烈冰钻')&&G.s[teamIndex(p)].team.includes(p)&&totalFee(front(1-teamIndex(p)))>15?75*copies22(p,'烈冰钻'):0)+(!previewBase&&has22(p,'流沙统治者')&&G?.weather==='沙暴'?50*copies22(p,'流沙统治者'):0):0))
}
let G;
const front=i=>G.s[i].team[G.s[i].pos], title=p=>p.mask||basePet(p).name, who=i=>i?'橙方':'青方';
function say(msg,i=-1,fx=''){G.log.push({r:G.r,msg,i,fx})}
function battlePet22(c){
 let p={...structuredClone(c),lv:has22(c,'恶龙的奢望')?99:60,...normal(),swiftHistory:[],flurryUses:0,starsGiven:0,nova:0,morphs:{},choiceCount:0,permanentStats:{atk:0,magic:0,def:0,res:0,speed:0},until:{},gifts:{},moreHits:{},seenTypes:[],moeCount:0,recovered:0,permSpeed:0,permSaving:0,waterUses:0,spent:0,focusCount:0,resisted:0,charges:0,exits:0,surcharge:0,permW:0,all:0,perma:0,aura:0,freeze:0,powerUp:{},discount:{},bearing:0,valve:0,wet:0,sync:0,magic:0,speed:0,en:has22(c,'地脉')?0:10,entries:0,cd:0,atk:0,sun:0,win:0,burn:0,lock:0};p.hp=stats(p)[0];return initial19(p)
}
function fresh(config,seed=1,items=loadouts){
 G={night:!!gearRules.night,environment:Number(gearRules.environment)||0,weekend:[0,6].includes(new Date().getDay()),fees20:[],feeSum20:0,used:[],previous:[],r:1,duration:0,weather:'',end:'',log:[],seed,s:config.map((team,i)=>({item:items[i],history19:{types:{},counters:0,focus:0,states:0,defenses:0,swaps:0},bursts:[],water:0,left:items[i]===1?2:1,ready:1,mana:4,pos:0,mark:'',layers:0,bad:'',badCount:0,count:0,team:team.map(battlePet22)}))};
 for(const s of G.s)prepareTeam22(s)

 for(let i of [0,1])enter(i,0);warnings20();return G
}
function rand(){G.seed=(1664525*G.seed+1013904223)>>>0;return G.seed/4294967296}
function energy(p,x){
 if(has22(p,'盗魂铃')&&p.entries&&front(teamIndex(p))===p&&x>0)x=Math.max(0,x-4)
 if(x>0&&p.sleep===G.r)x=Math.max(0,x-5);let a=p.en;p.en=Math.min(traitsOf22(p).some(name=>['地脉馈赠','多人宿舍'].includes(name))?Infinity:has22(p,'盗魂铃')?(!p.entries?Infinity:Math.max(10,a)):10,Math.max(0,p.en+x));share21(p,'en',p.en-a);if(has22(p,'草木苏醒时')&&p.en>a)gain(p,'perma',.2*(p.en-a)*copies22(p,'草木苏醒时'));if(has22(p,'腐植循环')&&p.en>a)heal(p,(p.en-a)*.05*copies22(p,'腐植循环'))}
function level(p,x){let h=stats(p)[0];p.lv=Math.min(99,Math.max(1,p.lv+x));p.hp=Math.max(1,p.hp+stats(p)[0]-h)}
function enter(i,j,manual=false,mask=''){
 let s=G.s[i],old=front(i);if(old.entries&&old!==s.team[j]&&has22(old,'木桶戏法')&&!mask)mask='木桶'
 inherit21(i,old,s.team[j])
 old.mask='';if(old.entries&&old.hp>0){
 if(has22(old,'快充'))old.en=10;
 old.exits++;Object.assign(old,normal(),{surcharge:0})
 }
 s.pos=j;let p=front(i);attachGuests22(s,p);p.entries++;p.turn=G.r;p.first=true;p.burstExtension=0;
 p.mask=has22(front(1-i),'博物')?'':mask
 if(has22(p,'博物'))unmask(1-i,'博物')
 if(p.entries===1&&p.m.some(k=>drive(p,k)))changeSlots(p,newOrder(p),i,'首次入场传动');
 if(traitsOf22(p).some(name=>['水翼推进','水翼飞升'].includes(name)))p.wet=s.water;
 if(old!==p&&old.entries&&(has22(old,'迎宾')||has22(front(1-i),'迎宾')&&front(1-i).hp))devolve(p)
 if(has22(p,'翻垃圾桶'))salvage22(i,p)
 entry19(i,p,old);entry18(i,p);onEntry(i,p,old);if(p.formKey||p.memory22?.length)leaderEnter(i,p);
 say(who(i)+'派出'+title(p)+(p.mask?' · 行动后显形':' · Lv.'+p.lv),i,'swap');G.log.at(-1).mask=p.mask
 if(old.entries&&old.hp&&(old!==p||p.entries>1)){
 if(count22(s,'降灵'))energy(p,-count22(s,'降灵'))
 if(count22(s,'暗涌'))rollAttributes(p,5*count22(s,'暗涌'),-1)
 if(count22(s,'棘刺'))hurt(i,Math.round(stats(p)[0]*.06*count22(s,'棘刺')))
 }
 refreshDraws(i,p)
 if(manual)swift(i)
}
// Keep legacy totals for effects counting all marks. Single marks also accept
// battle fixtures and old saves that only supply the original two fields.
function marks22(s,bad=false){
 if(!s)return {}
 const label=bad?s.bad:s.mark,n=bad?s.badCount:s.layers
 return n?{...(bad?s.negativeMarks:s.positiveMarks)||{[label]:n}}:{}
}
function count22(s,key){return marks22(s,badMarks.includes(key))[key]||0}
function writeMarks22(s,bad,map,removeRandom=false){
 const entries=Object.entries(map).filter(([,n])=>n>0)
 const song=bad?s.songBad:s.songGood
 if(song)for(const k of Object.keys(song)){
  // Draw without replacement from ordinary and independent layers.
  const left=map[k]||0
  if(!left)song[k]=0
  else if(removeRandom)for(let total=marks22(s,bad)[k]||0;total>left&&song[k]>0;total--){
   if(song[k]===total||rand()<song[k]/total)song[k]--
  }
  if(song[k]<=0)delete song[k]
 }
 s[bad?'bad':'mark']=entries.at(-1)?.[0]||''
 s[bad?'badCount':'layers']=entries.reduce((sum,[,n])=>sum+n,0)
 const field=bad?'negativeMarks':'positiveMarks'
 if(entries.length>1)s[field]=Object.fromEntries(entries)
 else delete s[field]
}
function markText22(s){
 return [false,true].flatMap(b=>Object.entries(marks22(s,b)).flatMap(([k,n])=>{
  const sung=(b?s.songBad:s.songGood)?.[k]||0
  return [sung?'♪'+k+' ×'+sung:'',n>sung?k+' ×'+(n-sung):''].filter(Boolean)
 })).join(' · ')
}
function addMark22(s,key,n,bad){
 const i=G.s.indexOf(s),source=i<0?null:front(bad?1-i:i)
 const map=marks22(s,bad),v=(map[key]||0)+n
 const song=s[bad?'songBad':'songGood']??={}
 const singing=source&&has22(source,'吟游之弦')&&n>0
 if(singing)song[key]=(song[key]||0)+n
 const next=n<0||singing?map:{...song}
 next[key]=v;writeMarks22(s,bad,next,n<0)
}
function mark(s,k,n){addMark22(s,k,n,false)}
function negative(s,k,n=1){addMark22(s,k,n,true)}
function cleanseMarks(s){clear(s);writeMarks22(s,true,{})}
function clear(s){writeMarks22(s,false,{})}
function steal(a,b,n){
 const taken={}
 for(const [key,value] of Object.entries(marks22(b))){
  const m=Math.min(n,value);if(!m)break
  taken[key]=m;n-=m;mark(b,key,-m);say('转移'+m+'层'+key+'印记')
 }
 if(!Object.keys(taken).length)return
 const old=marks22(a),song=a.songGood??={},singing=has22(front(G.s.indexOf(a)),'吟游之弦'),next=singing?old:{...song}
 for(const [k,v] of Object.entries(taken)){
  next[k]=(old[k]||0)+v
  if(singing)song[k]=(song[k]||0)+v
 }
 writeMarks22(a,false,next)
}
const hits=['地刺','截拳','虫击','散手','偷袭','阻断','翅刃'],blocks=['地刺','截拳','阻断'],exitMoves=['闪击折返','遁地','加大功率','高温回火'];
const cat=k=>k==='等待'?'等待':M[k][3],attack=k=>['魔法','物理'].includes(cat(k)),cost=gearCost;
extend();secondWave();registerWave();initV7();
function counter(k,l){return cat(k)==='防御'&&attack(l)||hits.includes(k)&&cat(l)==='状态'||[...vsGuard,'盛开','盐水浴','恶作剧','剧毒','应激反应','放晴','快速移动','联动装置'].includes(k)&&cat(l)==='防御'}
function priority(p,k,l,b){return counter(k,l)||choiceCounter(k,l,b)?100:k==='马步'||k==='风隐'?-1:k==='换位'?7:-p.delay+(isSwift(p,k)?copies22(p,'相争'):0)+(['伪造账单','天旋地转'].includes(k)||k==='扬尘'&&G.weather==='沙暴'?1:0)+(p.bonus?1:0)+(k==='俯冲'||k==='先发制人'||k==='拖拉机'&&slot(p,k)===1?1:k==='后发制人'?-1:0)}
function available(p,k,automatic=false){if(k===vacant22||k==='疾风涡轮'&&!automatic||drawNames.includes(k))return false;if(releasing(p,k))return true;return !(p.charging&&!(traitsOf22(p).some(name=>['嫉妒','游弋'].includes(name))&&p.m.includes(k))&&k!=="龙血" &&k!=="龙守望")&&!(p.until[k]>G.r)&&!(p.moe&&legend.includes(k))&&(!has22(p,'宝剑王牌')||!slot(p,k)||isOdd(p,k))&&(!has22(p,'正位宝剑')||slot(p,k)<=1)&&(p.en>=cost(p,k)||canPayLife(p,k))&&!(p.cd&&cat(k)==='防御')}
function factor(t,q){let v=types(q).reduce((z,u)=>z+(E[t+'_'+u]||0),0);return [.25,.5,1,2,3][v+2]}
function damage(i,k,ok=false,sw=false,p=front(i),q=front(1-i),starMode=false,counterPower=null,phantom=0){
 if(k==='灾厄'&&!ok)q=p
 if(immune20(p,q,k))return 0
 let t=phantom?20:skillType(k,p),magic=cat(k)==='魔法',s=G.s[i],a=stats(p)[magic?2:1],b=stats(q)[magic?4:3],w=counterPower??power(p,k);
 if(ok&&k==='灾厄')w+=120
 let eff=factor(t,q);if(k==='鸩毒')w+=ok?40:q.poison*10;w*=heatFactor(p);
 if(k==='硬门')w+=90
 if(ok&&k==='驱赶')w+=140
 if(ok&&k==='友谊满溢')w*=2
 if(ok&&['滚雪球','炙热波动','吹炎','铁蒺藜'].includes(k))w*=2
 if(k==='龙卷风'&&ok||k==='扇风'&&p.firstStrike)w*=1.5
 if(k==='草虫冲击'&&sw){w+=90;eff=Math.max(eff,1)}
 
 if(k==='穿膛'&&q.en<=2)w*=5;
 if(k==='背袭'&&!q.en)w*=20;
 if(k==='坟场搏击')w*=Math.max(0,1-q.en*.1);
 if(k==='当头棒喝'&&sw)w+=100;
 if(ok&&k==='虫击'){w*=2;eff=Math.max(1,eff)}
 if(ok&&k==='偷袭')w*=3;
 if(sw&&k==='回旋踢')w*=2;
 let mixed=q.route||!types(q).includes(blood(q))
 let term=w*(phantom||1)*(ok?(multipliers[k]||1):1)*damageMods(p,q,k,magic,t)*(types(p).includes(t)?1.25:1)*eff*(has22(q,'恶龙的奢望')&&q.lv<80?1.4:1)*(q.id===493&&q.lv<80?1.3:1)*(mixed&&k==='色散'?1.5:1)*(has22(q,'狂欢开始')&&eff>1?1.25:1)
 if(starMode){
  let ratio=abilityRatio(p,q,magic)
  return Math.floor(Math.round(Math.round(a*ratio)*(term/ratio)*37/41)/b)
 }
 return Math.round(.9*a/b*term*(1-(q.guard||0)))
}
function hurt(i,d,src){
 let p=front(i);if(!p.hp)return;
 if(d>=p.hp&&has22(p,'化茧')&&(p.cocoons||0)<2){
  p.cocoons=(p.cocoons||0)+1;devolve(p);passiveLog(p,'免疫致命伤害 '+p.cocoons+'/2');return
 }
 if(d>=p.hp&&p.survive&&src)d=p.hp-1;
 if(d>=p.hp&&has22(p,'不死鸟')&&!p.used&&src){p.used=true;d=p.hp-1;if(!types(src).includes(4))inflict(src,'burn',15,p);say('不死鸟触发 · 保留 1 点生命')}
 for(let repeat22=copies22(p,'坚韧铠甲');repeat22>0;repeat22--)if(src&&d>0)offer(G.s[i])
 p.hp=Math.max(0,p.hp-d);say(title(p)+' －'+d+' HP',i,'hit');
 if(!p.hp){if(src&&src!==p&&front(1-i)===src)remember22(src,p);unmask(i,'力竭');p.charging=null;p.chargeSlot=null;p.grass=false;let loss=has22(p,'御驾亲征')?4:has22(p,'诈死')?0:1;if(src&&traitsOf22(p).some(name=>['飓风','付给恶魔的赎价'].includes(name)))loss++;
 if(src&&has22(src,'付给恶魔的赎价'))loss++
 if(src&&has22(src,'振奋虫心'))for(let j=0;j<5;j++)offer(G.s[1-i])
 for(let repeat22=copies22(p,'虚假宝箱');repeat22>0;repeat22--)changeStats19(front(1-i),.2)
 if(has22(p,'不朽'))p.revive=G.r+4;if(src&&has22(src,'恶魔的晚宴'))gain(src,'perma',.5);if(p.guestOf!=null)loss=1
 else if(G.s[i].specimen22&&G.s[i].specimen22.index!==G.s[i].pos)p.transformAt=G.r+1
 G.s[i].mana=Math.max(0,G.s[i].mana-loss);say(who(i)+title(p)+'力竭 · 魔力 −'+loss,i,'ko')}
}
const bench=i=>G.s[i].team.map((p,j)=>j!==G.s[i].pos&&p.hp&&canSwitch22(i,j)?j:-1).filter(j=>j>=0);
function cast(i,action,other,ok,stop){
 let p=front(i),q=front(1-i)
 const start=G.log.length,mask=p.mask,interrupted=stop[1-i]
 atSlot(p,action.n,()=>atSlot(q,other.n,()=>castChoice21(i,action,other,ok,stop)))
 if(!interrupted&&stop[1-i]&&has22(p,'威慑')){
  changeStats19(p,.3,['atk','magic'])
  if(other.k!=='聚能')q.until[other.k]=Math.max(G.r+3,q.until[other.k]||0)
 }
 if(mask&&front(i)===p&&p.mask&&G.log.slice(start).some(e=>e.i===i&&e.skill))unmask(i,'行动结束')
}
function castSelected(i,action,other,ok,stop){
 let s=G.s[i],o=G.s[1-i],p=front(i),q=front(1-i),k=action.k,l=other.k;
 if(!p.hp||stop[i]||k==='疾风涡轮'&&!action.automatic)return;
 if(k==='等待'){say(title(p)+'本回合无法行动',i);return}
 if(k==='换位'){if(!p.charging&&bench(i).includes(action.j))enter(i,action.j,true);return}
 if(p.stun===G.r){say(title(p)+'眩晕，无法行动');return}
 p.branch=action.b||0;let times=(p.chain||p.repeatAt===G.r||p.first&&traitsOf22(p).some(name=>['噼啪！','噼啪噼啪！'].includes(name)))&&k!=='聚能'?2:1;if(k==="感电")times+=p.exits;times+=burstPlan(p,k).repeat;if(action.automatic)times=1;else{p.chain=false;p.bonus=false}
 for(let z=0;z<times;z++){
 if(!q.hp||!p.hp||front(i)!==p||stop[i])break;
 if(k.startsWith('愿力冲击·'))setupWish(p,i);
 if(k.includes('系愿力冲击·')&&wishElements[trait(p)]){refreshLeaderWish(p);k=leaderWish(p)}
 if(!action.flurry&&!available(p,k,action.automatic)){say(title(p)+'无法再次施放');break}
 if(changesCharge20(p,k)){
  passiveLog(p,'改用'+k+'，取消'+p.charging+'的蓄力')
  uncoverCharge(p);p.charging=null;p.chargeSlot=null;p.received=0
 }
 const watched=watch21()
 const burst=burstPlan(p,k),quick=!action.flurry&&isSwift(p,k)
 let fee=action.flurry?0:cost(p,k),c=Math.min(p.en,fee),t=skillType(k,p);
 if(fee>c)hurt(i,Math.round(stats(p)[0]*.05*(fee-c)))
 energy(p,-c);p.spent+=c;p.paying={k,c:fee,burst,energyAfter:p.en};p.saving=0;p.switchedTarget=l==='换位'&&!other.swift;
 recordRecent22(s,k)
 used20(i,p,q,k,fee)
 p.last=[t,attack(k)?'攻击':cat(k),c];
 say(who(i)+' · '+title(p)+' 使用'+k+(choices21(p,k)?'（'+choices21(p,k)[p.branch]+'）':'')+(k.startsWith('愿力冲击·')?'（'+cat(k)+'）':'')+(ok?'（应对成功）':'')+(c?' －'+c+' 能量':''),i,attack(k)?'strike':'shield');
 Object.assign(G.log[G.log.length-1],{skill:k,caster:title(p),automatic:!!action.automatic,flurry:action.flurry||0,burst:[...burst.effects],burstPower:burst.power,slot:action.n,branch:p.branch,paid:c,fee,type:t,category:cat(k)})
 if(quick&&!p.swiftHistory.includes(k))p.swiftHistory.push(k)
 if(p.first&&has22(p,'连续负荷'))p.burstExtension=G.r+1
 if(c===3){s.count++;let x=s.team.find(x=>x.id===493&&!x.entries);if(x)level(x,2)}
 if(requiresCharge(p,k)){
 for(let repeat22=copies22(p,'洄游');repeat22>0;repeat22--)gain(p,'permSaving',2)
 p.charging=k;p.chargeSlot=slot(p,k)-1;p.charges++;p.received=0;p.first=false;p.paying=null;say(title(p)+'开始蓄力 · 下回合释放'+k);break
 }
 if(releasing(p,k)){uncoverCharge(p);p.charging=null;p.chargeSlot=null;say(title(p)+'释放'+k+' · 蓄力保护结束')}
 if(k!=='龙血')p.skipCharge=false
 if(t===8)for(let x of s.team.filter(x=>has22(x,'地脉')&&!x.entries)){energy(x,3);say('地脉 · 后台'+title(x)+'能量 '+x.en)}
 if(ok&&has22(p,'野性感官')){p.win++;p.bonus=true}
 if(ok&&blocks.includes(k)){stop[1-i]=true;say(l+'被打断');if(k==='截拳')energy(p,cost(q,l))}
 if(cat(k)==='防御'){
 p.guard=k==='不可接触'?Math.min(1,.5+q.poison*.1):(Number(info[k][4].match(/减伤(\d+)%/)?.[1])/100&&k!=='相位移动'?Number(info[k][4].match(/减伤(\d+)%/)[1])/100:0)||({相位移动:isOdd(p,k)?.9:.5,能量守恒:.8,壁垒:.9,不动如山:.9,遁地:.5,风墙:.5})[k]||.7;p.cd=k==='壁垒'?1:2;
 if(ok&&k==='雪替身')energy(p,2*cost(q,l));
 if(ok&&k==='电磁偏转')p.chain=true;
 if(ok&&k==='不动如山')gain(p,'atk',.5)
 }
 if(ok&&k==='听桥')bridgeCounter(i,p,q,l,other)
 if(ok&&k==='镜像反射')copyAttack(i,p,l)
 const selfHit=k==='灾厄'&&!ok
 const prior=debuffSnapshot(q)
 if(attack(k)&&!selfHit){portrait21(p,q);beforeStrike(i)}
 const hpBefore=q.hp
 let n=strikes(p,k,ok)
 if(selfHit){
  say('灾厄 · 未应对状态，攻击自身',i)
  for(let h=0;h<n&&p.hp;h++)hurt(i,damage(i,k))
 }else if(attack(k)){
 if(immune20(p,q,k))passiveLog(q,'免疫本次攻击伤害')
 if(has22(q,'诅咒'))negative(s,'暗涌',copies22(q,'诅咒'))
 if(has22(q,'扎手'))negative(s,'棘刺',copies22(q,'扎手'))
 if(q.charging)q.received=power(p,k)
 if(factor(t,q)<1){q.resisted++;grow(q,'微型斥候',20);cheaper(q,'绞轮',1)}
 
 const extra=extraPhantom(i,k,ok,p.switchedTarget)
 let plan=starPlan(i,k,n,ok,p.switchedTarget)
 if(plan)detonate(i,plan)
 for(let h=0;h<n&&p.hp&&q.hp;h++){
 let was=q.hp
 if(plan){
 // Apply shield rounding once to the total. Distribute across hits without repeating the burst.
 let slice=j=>Math.floor(j*plan.hit*(100-Math.round(plan.guard*100))/100)
 let amount=(h===n-1?plan.total:slice(h+1))-slice(h)
 if(q.convert)recover(q,amount);else hurt(1-i,amount,p)
 }else if(q.convert){q.guard=0;recover(q,damage(i,k,ok,p.switchedTarget));q.guard=1}
 else hurt(1-i,damage(i,k,ok,p.switchedTarget),p)
 for(let repeat22=copies22(q,'乌龟塔理论');repeat22>0;repeat22--)if(was>q.hp)giveStars(1-i,3)
 if(q.pain&&was>q.hp){gain(q,'atk',.4);gain(q,'magic',.4)}
 if(k==='易燃物质')inflict(q,'burn',2)
 let absorbRate=(wingDrain21(p,k)||k==='撕裂'&&ok||['汲取','蝙蝠'].includes(k)||has22(p,'滴眼液')&&G.weather==='雨天'&&t===5)?1:k==='暗突袭'||k==='龙之利爪'||k==='困兽'&&low(p)?.5:p.drain;
 recover(p,Math.round((was-q.hp)*((has22(p,'盛宴')&&low(p)?1:absorbRate)+.5*diceCount(17,p)+(p.gifts[k]?.吸血||0)*.1)));
 if(k==='连续毒针')inflict(q,'poison',1);
 if(has22(q,'刺肤'))hurt(i,Math.round(.9*50*stats(q)[1]*(1+q.atk)/stats(p)[3]*(1-(p.guard||0))),q)
 }
 if(extra&&p.hp&&q.hp){
  say('重组 · 追加一段幻系伤害 · '+phantomRate(p)*100+'%',i)
  if(q.convert)recover(q,extra);else hurt(1-i,extra,p)
 }
 }
 if(attack(k)&&!selfHit&&p.hp&&q.hp<hpBefore&&factor(t,q)>1&&(has22(p,'最好的伙伴')||wishElements[trait(p)])){
  changeStats19(p,.2);gain(p,'speed',Math.round(stats({...p,speed:0},true)[5]*.2));energy(p,2);passiveLog(p,'攻防速 +20%，回复 2 能量')
 }
 if(l==='换位'&&k==='回收')energy(q,-4)
 if(l==='换位'&&k==='砂石冲撞')gain(p,'def',1)
 if(k==='折射')refract(i,p,q)
 commitBurst(i,p,q,k,burst)
 p.first=false;gearEffect(p,q,k,ok,i,action);onUse(p,q,t);effect(i,p,q,k,t,c,ok);moreEffects(i,p,q,k,c,t,ok);skillEffects(i,p,q,k,t,c,ok,l,stop,n);p.switchedTarget=false;p.received=p.charging?p.received:0;
 switch(k){
 case '聚能':focus21(p,q);break;
 case '光合作用':mark(s,'光合',1);break;
 case '主场优势':mark(s,'攻击',1);break;
 case '放晴':gain(p,'sun',ok?1:.5);break;
 case '晒太阳':strip(q);break;
 case '石锁':if(!q.lock)q.lock=4;break;
 case '藤绞':energy(p,5);break;
 case '抓挠':energy(p,1);break;
 case '吞噬':if(!q.hp)energy(p,6);break;
 case '针刺射击':if(l==='换位')energy(p,7);break;
 case '圣龙狂斩':if(p.hp)level(p,-5);break;
 case '富养化':bench(i).forEach(j=>energy(s.team[j],3));break;
 case '翅刃':if(ok)steal(s,o,o.layers);else clear(o);break;
 case '食腐':heal(p,.1*o.layers);clear(o);break;
 case '焚烧烙印':if(!types(q).includes(4))inflict(q,'burn',(s.layers+o.layers+s.badCount+o.badCount)*5,p);cleanseMarks(o);cleanseMarks(s);break;
 case '倾泻':if(!q.guard){cleanseMarks(s);cleanseMarks(o)}break;
 }
 if(has22(p,'安可')&&t===6)p.back=true;
 p.starsPrepared=false;starEffect(i,k,n,ok);p.paying=null;attributeMove(i,p,q,k);choiceAfter21(i,p,k,t)
 if(z===times-1||!q.hp||!available(p,k))morph(i,p,q,k,ok)
 skill19(i,p,q,k,t,c,ok)
 chess20(p,k,ok)
 move14(i,p,q,k,prior)
 move15(i,p,q,k)
 if(attack(k)&&p.hp&&has22(p,'铭记于月亮'))hurt(i,Math.round(stats(p)[0]*.05))
 settle21(watched)
 displacement(i,k,ok)
 if(exitMoves.includes(k)&&(k!=='泡沫幻影'||ok)&&p.hp&&front(i)===p){
 const blocked=exitReason(p,k,i)
 if(blocked||!bench(i).includes(action.j))say(k+' · 未脱离 · '+(blocked||'所选替补不可用'),i)
 else if(k==='遁地'){
  if(G.dig)G.dig[i]={p,j:action.j,entry:p.entries}
  else finishDig(i,{p,j:action.j,entry:p.entries})
 }else{
 const mask=k==='观测者效应'?'月陨星':has22(p,'木桶戏法')?'木桶':''
 say(k+' · '+title(p)+'脱离，换入'+(mask||title(s.team[action.j])),i)
 let inherit=k==='击鼓传花'?positive.map(f=>[f,Math.max(0,p[f])]):[]
 enter(i,action.j,false,mask)
 for(let [f,val] of inherit)front(i)[f]+=val
 if(k==='加大功率')energy(front(i),8)
 }
 }
 move11(i,p,q,k,ok,other)
 if(k==='踏雷')prepareThunder(i,p,ok)
 if(k==='疾风连袭')replaySwift(i,p,q,other,stop)
 move13(i,p,q,k,t,other,stop,action)
 if(front(1-i)!==q)break
 }
}
function resolve(actions){
 for(let i of [0,1])if(actions[i].item)applyItem(i);
 let A=[0,1],ps=A.map(front)
 // A stunned combatant cannot present an attack or trigger a counter.
 let intent=A.map(i=>ps[i].stun===G.r&&actions[i].k!=='换位'?'换位':actions[i].k)
 let ok=A.map(i=>counter(intent[i],intent[1-i])||choiceCounter(intent[i],intent[1-i],actions[i].b))
 let pr=A.map(i=>atSlot(ps[i],actions[i].n,()=>priority(ps[i],actions[i].k,intent[1-i],actions[i].b)));
 ps.forEach(p=>p.last=null);
 let diff=pr[0]-pr[1]||(G.weather==='霞光梦境'?-1:1)*(stats(ps[0])[5]-stats(ps[1])[5]);if(!diff)say('同速 · 随机决定先后');
 let first=(diff||rand()-.5)>0?0:1,stop=[false,false];
 say('先行动 · '+who(first)+'（'+(ok[first]?'应对成功':pr[0]!==pr[1]?'先手 '+pr[first]:diff?ps[first].mask?'速度优先':'速度 '+stats(ps[first])[5]:'同速抽签')+'）');
 G.skillChanges=[];G.dig=[]
 for(let i of [first,1-first]){if(front(i)!==ps[i])continue;ps[i].firstStrike=i===first;if(!G.s[1-i].mana||!G.s[i].mana)break;const start=G.log.length
 cast(i,actions[i],actions[1-i],ok[i],stop)
 if(G.log.slice(start).some(e=>e.i===i&&e.skill)){
  if(front(i)===ps[i]&&actions[i].k!=='换位')afterAction21(i,ps[i],actions[i])
  if(front(i).roll)diceAfter(i)
  if(i===first&&front(i)===ps[i]&&ps[i].hp&&trait(ps[i])==='咔咔冲刺')gain(ps[i],'combo',1)
 }
 }
 for(const i of [first,1-first])if(G.dig[i])finishDig(i,G.dig[i])
 delete G.dig
 ps.forEach(p=>{p.branch=0;p.firstStrike=false;undoWish(p)})
 applySkillChanges()
 const fieldTraits=A.filter(i=>front(i).hp).flatMap(i=>traitsOf22(front(i)))
 const endPasses=fieldTraits.includes('陨落')?0:fieldTraits.includes('双向光速')?2:1
 if(!endPasses)say('陨落 · 本回合跳过回合末效果')
 for(let pass=0;pass<endPasses;pass++){
 if(pass)say('双向光速 · 再次结算回合末效果')
 const endWatch=watch21()
 harmony(ps);
 for(const i of A)end20(i,front(i))
 for(let i of A){
 let p=front(i);if(!p.hp)continue;
 if(p.ejectAt===G.r&&forceOut(i,'羽刃'))continue
 if(p.thunderReturn===G.r){if(!p.charging&&!p.lock)enter(i,G.s[i].pos);else say('踏雷 · 返场受阻',i)}
 else if((p.back||p.reboot===G.r)&&!p.charging){p.back=false;if(p.turn!==G.r&&!p.lock)enter(i,G.s[i].pos)}
 for(let repeat22=copies22(p,'特殊清洁场景');repeat22>0;repeat22--)steal(G.s[i],G.s[1-i],1)
 }
 diceEnd()
 for(let i of A){
 let s=G.s[i],p=front(i);if(p.hp&&has22(p,'养分重吸收'))energy(p,3*copies22(p,'养分重吸收'));
 for(let n=copies22(p,'毒蘑菇');n>0&&p.hp&&front(1-i).en>0;n--){energy(front(1-i),-1);energy(p,1)}
 for(let repeat22=copies22(p,'养分内循环');repeat22>0;repeat22--)if(p.hp)energy(p,6);
 end19(i,p);skillEnd(i,p);roundExtras(i,p);if(p.hp&&count22(s,'中毒')&&!types(p).includes(12))poisonHit19(i,count22(s,'中毒'));if(p.hp&&p.poison)poisonHit19(i,p.poison);
 if(p.hp&&p.hp<stats(p)[0]*p.freeze*.05)hurt(i,p.hp);
 grassHeal(i,"回合末");
 if(p.hp&&count22(s,'光合'))energy(p,count22(s,'光合'));
 if(p.hp&&p.burn){let bh=p.hp;hurt(i,Math.round(stats(p)[0]*.02*p.burn));if(has22(front(1-i),'仁心'))heal(front(1-i),(bh-p.hp)/stats(front(1-i))[0]);burnDecay20(p)}
 }
 settle21(endWatch)
 }
 for(const i of A)if(endPasses){
  if(front(i)===ps[i])endExit21(i,ps[i],actions[i])
  relief20(i)
 }
 G.prevFee20=G.feeSum20;G.feeSum20=0;G.fees20=[]
 for(const s of G.s){
 for(const [j,x] of s.team.entries()){if(x.transformAt===G.r&&!x.hp){transform22(s,j);continue}x.back=false;reviveDue22(x);x.guard=0;x.pain=x.convert=false;x.tax=x.tax.filter(a=>a.end>G.r+1);x.survive=false;if(x.cd)x.cd--;if(x.lock)x.lock--}
 }
 let lost=A.filter(i=>!G.s[i].mana);if(lost.length)G.end=lost.length===2?'平局':who(1-lost[0])+'胜利';
 if(!G.end&&G.r>=150)G.end='150 回合上限 · 平局';
 say(G.s.map((s,i)=>who(i)+' '+title(front(i))+(front(i).mask?'':' '+front(i).hp+' HP / '+front(i).en+' EN')+(s.layers||s.badCount?' '+markText22(s):'')).join('　'));
 if(G.duration&&!--G.duration)G.weather='';if(G.end)say(G.end);else {for(let pass=0;pass<endPasses;pass++)startGears(pass);G.previous=G.used;G.used=[];G.r++;for(const i of A){refreshDraws(i,front(i));refreshLeaderWish(front(i))}warnings20()}
}
function best(i){let q=front(1-i);if(q.mask)return bench(i).sort((a,b)=>G.s[i].team[b].hp-G.s[i].team[a].hp)[0];return bench(i).sort((a,b)=>score(b)-score(a))[0];
 function score(j){let p=G.s[i].team[j];return p.hp/stats(p)[0]*90+p.en*2+Math.max(0,...p.m.filter(attack).map(k=>factor(M[k][2],q)*35))-(p.id===493&&!p.entries&&p.lv<80?110:0)}
}
function ai(i){
 if(front(1-i).mask){
  const p=front(i),j=bench(i)[0]
  if(!p.hp)return {k:'换位',j}
  const options=p.m.flatMap((k,n)=>atSlot(p,n,()=>available(p,k)&&(!exitMoves.includes(k)||j!=null)?[{k,n,j,b:autoBranch(p,k)}]:[]))
  return options.find(a=>releasing(p,a.k))||randomChoice(options.length?options:[{k:available(p,'聚能')?'聚能':'等待'}])
 }
 let p=front(i),q=front(1-i),o=G.s[1-i],s=G.s[i],j=best(i);
 if(!p.hp)return {k:'换位',j}
 let threat=q.m.filter((k,n)=>attack(k)&&atSlot(q,n,()=>available(q,k))),poor=q.en<3,options=[];
 ;[...p.m,'聚能'].forEach((k,n)=>atSlot(p,n,()=>{
 if(!available(p,k))return;
 let c=cost(p,k),v=attack(k)?forecast(i,k,poor&&counter(k,'聚能')):0;
 if(releasing(p,k))v+=300;else if(requiresCharge(p,k))v*=.5;
 if(k==='灾厄'&&!q.m.some(x=>cat(x)==='状态')&&q.en>=3)v=-Infinity
 if(v>=q.hp)v+=180;
 if(['星轨裂变','超维投射','二律背反','超新星馈赠','星链'].includes(k)&&stars(o)<4)v=138
 if(k==='踏雷'&&s.bursts.length&&!p.lock)v=110;
 if(k==='疾风连袭')v=p.swiftHistory.length?60*p.swiftHistory.length:-100;
 if(k==='风隐'&&(q.atk+q.magic>1||q.chain)&&!q.charging)v=155
 if(k==='甜心续航'&&canDevolve(p)&&canDevolve(q)&&low(p))v=165
 if(k==='加油'&&(!s.layers||s.mark==='萌芽'&&s.layers<3))v=115
 if(k==='反弹'&&p.moe&&canDevolve(q))v=130
 if(k==='光合作用'&&!s.layers&&q.id!==298)v=235;
 if(k==='主场优势'&&!s.layers)v=145;
 if(k==='休息回复'&&p.hp<stats(p)[0]*.4)v=140;
 if(k==='聚能')v=p.en<=2?145:p.en<4?60:-100;
 if(k==='富养化')v=bench(i).filter(n=>s.team[n].en<=7).length*60;
 if(k==='加大功率'&&j!=null&&s.team[j].en<=3)v=170;
 if(k==='重组'&&!p.phantom&&p.m.some(attack))v=105;
 if(k==='薄纱环'&&!s.layers&&!o.badCount)v=90;
 if(k==='观测者效应'&&j!=null&&!p.lock&&low(p))v=125;
 if(k==='漫反射'&&reflectionGroups(p).size&&p.hp>stats(p)[0]*.6&&!Object.keys(p.reflected).length)v=100;
 if(k==='消毒法')v+=12*Math.min(5,removableLayers(q));
 if(k==='欺诈契约')v=18*Math.max(0,removableLayers(q)+minusLayers(p)-removableLayers(p)-minusLayers(q));
 if(k==='毒雾'&&!types(q).includes(12))v=Math.min(240,removableLayers(q)*25);
 if(k==='晒太阳'&&q.atk)v=175;
 if(k==='藤绞'&&p.en<=6)v+=80;
 if(o.layers&&['翅刃','倾泻','焚烧烙印','食腐'].includes(k))v+=190;
 if(k==='圣龙狂斩'&&p.m.includes('龙炮')&&damage(i,'龙炮')>=q.hp)v-=400;
 if(cat(k)==='防御'&&threat.length)v=(k==='雪替身'&&p.en<7||k==='电磁偏转'&&p.en>=9)?185:55;
 if(p.chain&&c*2<=p.en&&attack(k))v*=2;
 if(k==='补觉'&&(p.en<4||low(p)))v=140;options.push({k,n,j,b:autoBranch(p,k),v:v*(.79+.42*rand())+rand()*26})
 }))
 if(j!=null&&!p.charging&&!p.lock&&p.turn!==G.r)options.push({k:'换位',j,v:p.en<=2&&s.team[j].en>4?165:25});
 return options.sort((a,b)=>b.v-a.v)[0]||{k:'等待'}
}

