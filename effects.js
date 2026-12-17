const identity=p=>forms[p.formKey]||D[p.id],basePet=p=>D[p.stageId]||identity(p),types=p=>basePet(p).t
const bossTraits=new Set('圣龙的守护 地脉馈赠 宝剑王牌 三鼓作气 养分内循环 深层氧循环 浪潮 爆燃 超级电池 悼亡 御驾亲征 强制过滤 大捞一笔 草木苏醒时 “国王”的威严 全神贯注 女王蜂 虫群突袭 完全偏振 破空 噼啪噼啪！ 高浓生物碱 水翼飞升 抓到你了'.split(' '))
const extras='电弧 穿膛 背袭 坟场搏击 毒液渗透 当头棒喝 无影脚 水炮 淤泥表皮 砂石冲撞 极限撕裂 盛开 裂石 盐水浴 腐化 潮汐 等价交换 降灵 恶作剧 连续毒针 不可接触 养分回流 棘刺 拟寄生 以毒攻毒 疫病吐息 魔镜 回收 许愿池 四维降解 毒囊 过敏原 天体吸积 星痕 荒芜之噬 持续高温 暗突袭 冰雹 连续爪击 跌落 追打 鸩毒 润泽 寒风吹 丰饶 化劲 勾魂 贪婪 锐利眼神 伺机而动 热身运动 三连破 小型打劫 汲取 蓄势待发 震击 耀眼 雪球 打湿 蝙蝠 网缚 丢冰块 毒针 霜冻 增程电池 暴风雪 冬至 除厄 闪光弹 通电 龙威 惊雷 锁芯 严霜 烈焰风暴 筑梦 离魂术 花火 天洪 闪燃 怒火 抽枝 氧输送 有效预防 徒长 酶浓度调整 腐蚀酸液 毒孢子 剧毒 移花接木 应激反应 纤维化 斩断 引燃 霜降 乘风 水泡盾 落雨 冰墙 突袭 防反 蜡质膜 火焰护盾 集中 虚化 加固 水环 防御反击 报复 水刃 惊吓盒子 鼓劲 血气 钧势 地陷 沙涌 撕裂 根吸收 点亮 缓一缓 丰收 强制重启 俯冲 技巧打击 爆冲 贮藏 退化 捧杀'.split(' ')
for(const k of extras){
 M[k]=info[k].slice(0,4)
 for(const d of Object.values(D))if(d.pool.includes(k)&&!d.m.includes(k)&&!(d===D[493]&&d.blood[k]))d.m.push(k)
}
const multipliers={无影脚:2,暗突袭:2,闪燃:4,突袭:3,地陷:2,技巧打击:10,爆冲:5}
function extend(){
 hits.push('毒囊','裂石','持续高温','冰雹','连续爪击','跌落','追打','鸩毒',...Object.keys(multipliers),'天洪','抽枝','斩断','水刃','惊吓盒子','撕裂','强制重启');blocks.push('斩断');exitMoves.push('移花接木');
 for(let d of Object.values(D))if(['浸润','生物碱','多人宿舍','顺风','水翼推进','噼啪！'].includes(d.p))d.ok=true
}
function normal(){return {entryBonus:0,immunity:'',beach:false,ballEffect:'',roll:0,mask:'',phantom:0,phantomHigh:0,heatHigh:0,reflected:{},tax:[],fees:{},doubleHits:0,saving:0,delay:0,dust:0,parasite:0,skipCharge:false,charging:null,received:0,stun:0,sleep:0,refund:0,fake:0,grass:false,heat:false,reserve:0,silver:0,nextW:0,drain:0,electric:0,combo:0,def:0,res:0,poison:0,flat:0,wet:0,atk:0,magic:0,speed:0,burn:0,bonus:false,chain:false,guard:0,back:false,survive:false}}
function absorb(p,q,n){let a=Math.min(q.en,n);if(a)p.stolen=true;energy(q,-a);energy(p,a)}
function inflict(p,n,count,source=front(1-teamIndex(p))){
 if(!count||p.immunity===n)return
 if(types(p).includes({burn:4,poison:12,freeze:9}[n]))return;
 for(let repeat22=copies22(source,'加个雪球');repeat22>0;repeat22--)if(source&&n==='freeze')count+=2
 p[n]+=count;
 if(has22(p,'王子的诺言'))promise21(p,false)
 if(source&&source!==p)status19(p,n,count,source)
 if(source){
  if(n==='poison'||n==='freeze')source[n+'Given']=(source[n+'Given']||0)+1
  addDebuffUses(source,1)
 }
 if(n==='freeze'&&has22(p,'抓到你了'))return
}
function leaderEnter(i,p){
 const q=front(1-i),k=trait(p)
 if(has22(p,'贪得无厌'))p.drain=Math.max(p.drain,.5)
 for(let repeat22=copies22(p,'大捞一笔');repeat22>0;repeat22--)absorb(p,q,3)
 for(let repeat22=copies22(p,'全神贯注');repeat22>0;repeat22--)gain(p,'atk',1)
 for(let n=copies22(p,'抓到你了');n>0;n--){inflict(q,'freeze',2,p);q.surcharge++;addDebuffUses(p,1)}
 if(has22(p,'虫群突袭'))p.aura=.15*copies22(p,'虫群突袭')*G.s[i].team.filter(x=>x!==p&&types(x).includes(13)).length
}
function teamIndex(p){return G.s[0].team.includes(p)?0:1}
function effect(i,p,q,k,t,c,ok){
 let s=G.s[i],a=trait(p);
 for(let repeat22=copies22(p,'深层氧循环');repeat22>0;repeat22--)if(t===3)heal(p,.15)
 for(let repeat22=copies22(p,'爆燃');repeat22>0;repeat22--)if(t===4)gain(p,'perma',.3)
 for(let repeat22=copies22(p,'浪潮');repeat22>0;repeat22--)if(t===5)gain(p,'wet',2)
 for(let repeat22=copies22(p,'全神贯注');repeat22>0;repeat22--)p.atk=Math.max(0,p.atk-.2)
 for(let repeat22=copies22(p,'三鼓作气');repeat22>0;repeat22--)if(c===3)gain(p,'all',.2)
 if(has22(p,'草木苏醒时')&&attack(k))p.perma=0
 for(let repeat22=copies22(p,'噼啪噼啪！');repeat22>0;repeat22--)if(p.turn===G.r)energy(p,2)
 if(t===5)s.water++
 for(let repeat22=copies22(p,'生物碱');repeat22>0;repeat22--)if(t===3)inflict(q,'poison',2)
 for(let repeat22=copies22(p,'高浓生物碱');repeat22>0;repeat22--)if(t===3)inflict(q,'poison',3)
 switch(k){
 case '徒长':energy(p,10);break
 case '引燃':inflict(q,'burn',10);break
 case '霜降':inflict(q,'freeze',4);if(has22(p,'抓到你了'))q.surcharge++;break
 case '腐蚀酸液':inflict(q,'poison',2);break
 case '毒孢子':inflict(q,'poison',5);break
 case '剧毒':inflict(q,'poison',ok?8:3);break
 case '氧输送':energy(p,4);gain(p,'magic',.7);break
 case '怒火':gain(p,'atk',1.2);gain(p,'magic',1.2);p.def-=.4;p.res-=.4;break
 case '乘风':gain(p,'speed',120);break
 case '根吸收':heal(p,.15);energy(p,4);break
 case '移花接木':heal(p,.15);break
 case '应激反应':heal(p,ok?.5:.25);break
 case '加固':gain(p,'def',1.4);break
 case '鼓劲':gain(p,'res',1.7);break
 case '钧势':gain(p,'def',1.4);p.speed-=30;break
 case '地陷':gain(p,'def',ok?1.4:.7);break
 case '贮藏':{let v=.5*(1+p.m.filter((n,i)=>atSlot(p,i,()=>cost(p,n))===0).length);gain(p,'atk',v);gain(p,'magic',v);break}
 case '丰收':heal(p,.2);break
 case '缓一缓':heal(p,.1);energy(p,1);gain(p,'magic',.1);gain(p,'res',.1);gain(p,'speed',10);break
 case '落雨':case '沙涌':G.weather=k==='落雨'?'雨天':'沙暴';G.duration=8;break
 case '退化':devolve(q);break
 }
 if(!ok)return
 switch(k){
 case '捧杀':devolve(q);break
 case '集中':p.back=true;break
 case '强制重启':q.back=true;break
 case '有效预防':p.bonus=true;break
 case '抽枝':heal(p,.5);energy(p,5);break
 case '酶浓度调整':heal(p,.2);break
 case '纤维化':gain(p,'def',.7);break
 case '虚化':gain(p,'res',.7);break
 case '冰墙':inflict(q,'freeze',2);if(has22(p,'抓到你了'))q.surcharge++;break
 case '水泡盾':gain(p,'magic',.7);break
 case '防反':gain(p,'magic',.7);gain(p,'atk',.7);break
 case '水环':gain(p,'wet',2);break
 case '火焰护盾':inflict(q,'burn',6);break
 case '蜡质膜':energy(p,3);break
 case '报复':energy(q,-3);break
 case '防御反击':gain(p,'flat',40);break
 case '天洪':case '水刃':gainMove(p,k,'discount',k==='天洪'?6:3);break
 case '惊吓盒子':energy(q,-6);break
 case '血气':p.survive=true;break
 case '点亮':gain(p,'sun',.5);break
 }
}
function attackBoost(p,magic){
 let a=trait(p),s=G.s[teamIndex(p)]
 let boost=(magic?p.permanentStats.magic:p.permanentStats.atk)+(magic?p.magic:p.atk+p.sync*.1)+p.all+p.aura+p.perma
 for(let repeat22=copies22(p,'张弛有度');repeat22>0;repeat22--)if(G.weekend)boost+=.4
 for(let n=copies22(p,'得寸进尺');n>0;n--)if((G.weather==='雨天'||G.environment===5))boost++
 for(let repeat22=copies22(p,'圣龙的守护');repeat22>0;repeat22--)if(!magic)boost+=Math.max(0,p.lv-60)*.05
 for(let repeat22=copies22(p,'蓄电池');repeat22>0;repeat22--)boost+=p.entries*.3
 for(let repeat22=copies22(p,'超级电池');repeat22>0;repeat22--)boost+=p.entries*.4
 for(let repeat22=copies22(p,'悼亡');repeat22>0;repeat22--)boost+=.3*G.s.flatMap(x=>x.team).filter(x=>!x.hp).length
 for(let n=copies22(p,'壮胆');n>0;n--)if(s.team.some(x=>types(x).includes(13)))boost+=.5
 for(let repeat22=copies22(p,'专注力');repeat22>0;repeat22--)if(!magic&&p.turn===G.r)boost++
 for(let repeat22=copies22(p,'悲悯');repeat22>0;repeat22--)boost+=.3*s.team.filter(x=>!x.hp).length
 for(let repeat22=copies22(p,'和弦共振');repeat22>0;repeat22--)if(magic)boost+=.5*new Set(G.s.flatMap(x=>Object.keys({...marks22(x),...marks22(x,true)})).filter(Boolean)).size
 return boost+.5*(diceCount(magic?13:12,p)-diceCount(9,p))
}
function wishValues(p){
 let st=stats(p)
 return [1,2].map(i=>{
  let b=attackBoost(p,i===2)
  return st[i]*(1+Math.max(0,b))/(1+Math.max(0,-b))
 })
}
function wishType(p){
 let [a,b]=wishValues(p)
 return a>=b?'物理':'魔法'
}
function defenseBoost(q,magic){
 let b=trait(q)
 let def=(magic?q.permanentStats.res:q.permanentStats.def)+(magic?q.res:q.def+q.sync*.1)+q.aura+q.all+(copies22(q,'囤积')*q.en*.1)
 for(let repeat22=copies22(q,'游弋');repeat22>0;repeat22--)if(q.charging)def++
 for(let repeat22=copies22(q,'张弛有度');repeat22>0;repeat22--)if(!G.weekend)def+=.4
 for(let n=copies22(q,'护犊');n>0;n--)if(G.s[teamIndex(q)].team.some(x=>x.moe))def+=.5
 for(let repeat22=copies22(q,'宇宙之眼');repeat22>0;repeat22--)if(!magic)def+=.1*stars(G.s[1-teamIndex(q)])
 for(let n=copies22(q,'保守派');n>0;n--)if(totalFee(q)<4)def+=.8
 for(let repeat22=copies22(q,'守护之心');repeat22>0;repeat22--)if(!magic)def+=.2*Object.keys(buffLabels).filter(f=>front(0)[f]>0||front(1)[f]>0).length
 return def+.5*diceCount(18,q)-.8*diceCount(magic?15:14,q)
}
function abilityRatio(p,q,magic){
 const def=defenseBoost(q,magic),boost=attackBoost(p,magic)
 return (1+Math.max(boost,0)+Math.max(-def,0))/(1+Math.max(-boost,0)+Math.max(def,0))
 }
function damageMods(p,q,k,magic,t=skillType(k,p)){
 let a=trait(p),b=trait(q),s=G.s[teamIndex(p)]
 let stage=abilityRatio(p,q,magic)
 let ratio=q.m.some(m=>M[m]?.[2]===t)?(.6**copies22(q,'偏振')*.5**copies22(q,'完全偏振')):1
 let buff=traitPower19(p,t)+extraBuff(p,k)+.1*count22(s,'攻击')+(t===6?p.sun:0)
 for(let repeat22=copies22(q,'展翅');repeat22>0;repeat22--)if(p.firstStrike)ratio*=1.25
 for(let repeat22=copies22(p,'观星');repeat22>0;repeat22--)if(t===8)buff+=.2*stars(G.s[teamIndex(q)])
 if(p.firstStrike)buff+=.2*count22(s,'风起')
 for(let n=copies22(p,'涂鸦');n>0;n--)if(!types(p).includes(t))buff+=.5
 for(let repeat22=copies22(p,'月光审判');repeat22>0;repeat22--)if(q.route)buff++
 for(let n=copies22(q,'绝对秩序');n>0;n--)if(!types(p).includes(t))ratio*=.5
 for(let repeat22=copies22(p,'冰雪魂魄');repeat22>0;repeat22--)if(G.weather==='暴风雪'&&t===9)buff++
 for(let n=copies22(p,'不移');n>0;n--)if(/^对敌方精灵造成(物理|魔法)伤害。$/.test(info[k][4]))buff+=.3
 buff+=.3*count22(s,'蓄势')
 for(let n=copies22(p,'水翼飞升');n>0;n--)if(cost(p,k)===0)buff+=.3
 for(let n=copies22(p,'“国王”的威严');n>0;n--)if(cost(p,k)===1)buff+=.5
 for(let repeat22=copies22(p,'顺风');repeat22>0;repeat22--)if(p.firstStrike)buff+=.5
 for(let repeat22=copies22(p,'破空');repeat22>0;repeat22--)if(p.firstStrike)buff+=.75
 return stage*ratio*(1+buff)*(t===5&&G.weather==='雨天'?1.75:1)
}
function secondWave(){
 const names='下黑手 恶龙的奢望 地脉 仁心 恶魔的晚宴 斗技 指挥家 生长 涂鸦 绝对秩序 无差别过滤 不朽 侵蚀 图书守卫者 构装契约者 月光审判 血型吸引 流沙统治者 电子音乐 冰雪魂魄 友谊之果 莫比乌斯 滴眼液 守望者 银头寸 储备金 护犊 剪影 诈死 小偷小摸 做噩梦 渴求 不移 专注力 铃兰晚钟'.split(' ')
 for(let d of Object.values(D))if(names.includes(d.p))d.ok=true
 exitMoves.push('闪光弹','离魂术')
}
function cleanMinus(p){
 const before=minusLayers(p)+p.lock
 for(let k of ['atk','magic','def','res','speed','combo'])p[k]=Math.max(0,p[k])
 p.tax=[];p.flat=Math.max(p.flat,0);p.delay=0;p.poison=p.burn=p.lock=p.surcharge=p.electric=0
 if(has22(p,'换牙')&&!p.tooth&&minusLayers(p)+p.lock<before){
  p.tooth=true;p.permanentStats.atk+=.5;passiveLog(p,'永久物攻 +50%')
 }
}
function electric(i,source=null){
 let p=front(i);if(!p.hp||types(p).includes(11))return
 if(source)addDebuffUses(source,1)
 if(++p.electric>=2){p.electric-=2;hurt(i,Math.round(stats(p)[0]*.25))}
}
function moreEffects(i,p,q,k,c,t,ok){
 let s=G.s[i]
 for(let repeat22=copies22(p,'斗技');repeat22>0;repeat22--)if(ok)gain(p,'permW',30)
 for(let repeat22=copies22(p,'指挥家');repeat22>0;repeat22--)if(ok)gain(p,'perma',.3)
 for(let n=copies22(p,'守望者');n>0;n--)if(ok&&cat(k)==='防御')devolve(q)
 if(attack(k)){p.nextW=0;p.heat=false;p.heatHigh=p.phantom=p.phantomHigh=0}
 for(let repeat22=copies22(p,'电子音乐');repeat22>0;repeat22--)if(G.weather==='雷鸣'&&t===11)electric(1-i,p)
 if(count22(s,'龙噬')&&c===3)changeStats19(p,count22(s,'龙噬')*.4,['atk','magic'])
 for(let repeat22=copies22(p,'银头寸');repeat22>0;repeat22--)p.silver+=c
 for(let repeat22=copies22(p,'储备金');repeat22>0;repeat22--)if(k==='聚能')p.reserve+=.5
 switch(k){
 case '持续高温':if(ok)p.heat=true;break
 case '冰雹':if(ok)q.surcharge+=3;break
 case '跌落':gain(p,'atk',ok?.5:-.5);break
 case '荒芜之噬':if(!q.hp&&p.hp)level(p,20);break
 case '水炮':gainMove(p,k,'discount',1);break
 case '淤泥表皮':if(ok)q.combo-=3;break
 case '极限撕裂':if(p.hp>stats(p)[0]/2){p.atk-=.5;p.magic-=.5}break
 case '盛开':gain(p,'flat',ok?60:30);break
 case '裂石':if(ok)q.def-=.8;break
 case '盐水浴':gain(p,'wet',ok?3:2);break
 case '腐化':q.magic-=q.poison*.3;q.atk-=q.poison*.3;break
 case '潮汐':if(ok)mark(s,'湿润',1);break
 case '等价交换':if(ok)gain(p,'drain',.5);break
 case '降灵':negative(G.s[1-i],'降灵');break
 case '恶作剧':energy(q,ok?-6:-3);break
 case '养分回流':bench(i).forEach(j=>energy(s.team[j],1));break
 case '棘刺':negative(G.s[1-i],'棘刺');break
 case '拟寄生':steal(s,G.s[1-i],1);break
 case '以毒攻毒':gain(p,'magic',.3*q.poison);break
 case '疫病吐息':negative(G.s[1-i],'中毒');break
 case '魔镜':q.res-=.5;energy(q,-3);break
 case '毒囊':inflict(q,'poison',ok?6:2);break
 case '毒液渗透':inflict(q,'poison',1);break
 case '许愿池':for(const team of G.s)for(const bad of [false,true])writeMarks22(team,bad,Object.fromEntries(Object.entries(marks22(team,bad)).map(([k,n])=>[k,n+1])));break
 case '润泽':gain(p,'magic',1.9);break
 case '寒风吹':q.res-=.5;break
 case '丰饶':gain(p,'atk',1.4);gain(p,'magic',1.4);break
 case '化劲':gain(p,'flat',40);break
 case '勾魂':absorb(p,q,3);break
 case '贪婪':p.drain=1;break
 case '锐利眼神':q.def-=1.2;q.res-=1.2;break
 case '伺机而动':gain(p,'nextW',70);break
 case '热身运动':gain(p,'combo',3);break
 case '三连破':gain(p,'atk',.3*Math.max(1,3+p.combo));break
 case '小型打劫':G.s[1-i].team.forEach(x=>energy(x,-1));break
 case '蓄势待发':mark(s,'蓄势',1);break
 case '震击':q.combo-=3;break
 case '耀眼':q.combo-=4;break
 case '雪球':q.speed-=90;break
 case '打湿':mark(s,'湿润',1);break
 case '网缚':q.def-=.3;break
 case '丢冰块':q.speed-=30;break
 case '毒针':inflict(q,'poison',1);break
 case '霜冻':q.res-=1;break
 case '增程电池':mark(s,'蓄电',1);break
 case '暴风雪':inflict(q,'freeze',1);break
 case '除厄':cleanMinus(p);break
 case '通电':electric(1-i,p);break
 case '龙威':mark(s,'龙噬',1);break
 case '严霜':inflict(q,'freeze',8);break
 case '烈焰风暴':inflict(q,'burn',6);break
 case '花火':inflict(q,'burn',4);break
 case '离魂术':absorb(p,q,2);break
 case '冬至':case '惊雷':case '筑梦':G.weather=({冬至:'暴风雪',惊雷:'雷鸣',筑梦:'霞光梦境'})[k];G.duration=8;break
 }
}
function roundExtras(i,p){
 if(!p.hp)return
 for(let repeat22=copies22(p,'恶龙的奢望');repeat22>0;repeat22--)level(p,-10)
 for(let repeat22=copies22(p,'吸积盘');repeat22>0;repeat22--)giveStars(i,2)
 if(G.weather==='暴风雪'){
 if(has22(front(1-i),'环天顶弧'))giveStars(1-i,3*copies22(front(1-i),'环天顶弧'))
 else inflict(p,'freeze',2,null)
 }
 if(G.weather==='雷鸣')electric(i)
 gain(p,'magic',p.silver*.1);gain(p,'atk',p.reserve);p.silver=p.reserve=0
 for(let repeat22=copies22(p,'生长');repeat22>0;repeat22--)heal(p,.12)
 for(let repeat22=copies22(p,'友谊之果');repeat22>0;repeat22--)for(let s of G.s)for(let x of s.team)if(x.hp)energy(x,1)
 if(has22(p,'莫比乌斯')&&!p.en)energy(p,10)
}
function onEntry(i,p,old){
 let q=front(1-i)
 if(has22(p,'铃兰晚钟')&&p.entries===1)p.hp=Math.ceil(p.hp/2)
 for(let repeat22=copies22(p,'图书守卫者');repeat22>0;repeat22--)if(G.s[i].mana===1){gain(p,'atk',1);gain(p,'magic',1)}
 for(let repeat22=copies22(p,'构装契约者');repeat22>0;repeat22--)if(G.s[1-i].mana===1){gain(p,'def',1);gain(p,'res',1)}
 for(let repeat22=copies22(p,'小偷小摸');repeat22>0;repeat22--)absorb(p,q,2)
 if(has22(p,'渴求'))p.drain=.5*copies22(p,'渴求')
 if(old.entries&&old.hp&&(G.r!==1||old!==p)){
 for(let repeat22=copies22(q,'下黑手');repeat22>0;repeat22--)inflict(p,'poison',5)
 for(let repeat22=copies22(q,'剪影');repeat22>0;repeat22--)gain(q,'flat',20)
 for(let repeat22=copies22(q,'做噩梦');repeat22>0;repeat22--)energy(p,-3)
 }
}

