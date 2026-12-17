// Skills with action history, variable costs, charge and repeated hits.
const chargeMoves='升龙咆哮 龙之利爪 龙吟 怨力打击 画龙点睛 吹炎 龙之爪牙 咒火'.split(' ')
const swiftMoves='羽化加速 龙卷风 翼击 惊鸿一瞥 飞羽 风墙'.split(' ')
const vsGuard='摇篮曲 精神扰乱 泥浆铠甲 麻痹 热身 破绽 恶意逃离 暗箱操作 芳香诱引 汇流 流沙 冥暗诅咒 预备势 重金属粉尘 瞬间零度 冰点 天火 破防'.split(' ')
const vsStatus='龙卷风 极寒领域 滚雪球 炙热波动 崩拳 铁蒺藜 龙息环爆 吹炎'.split(' ')
const wave=[...new Set([...chargeMoves,...swiftMoves,...vsGuard,...vsStatus,...`
过曝 炎打 坍缩 筛管奔流 孢子 光能聚集 天光 重击 维管束重构 蓄水 吹火 山火 扇风 力量吞噬 伪造账单 洗礼 涌泉 速冻 冰天雪地 水波术 嗜痛 反击拳 羽翼庇护 咆哮 见招拆招 冲撞 提气 叠势 硬门 无畏之心 虚假破产 撕咬 聒噪 掉包 灵扰 风起 疾风刺 沉溺 嘲弄 灵光 孢子爆散 石肤术 硬化 岩土暴击 刺盾 溶解 趁火打劫 乘胜追击 彼岸之手 血契 月影交错 生日蛋糕 超级糖果 破罐破摔 激怒 操控 聚盐 彗星 触底强击 离岸流 逆袭 花炮 天旋地转 垂死反击
麦芒 流星火雨 过载回路 气势一击 蓄能轰击 易燃物质 入梦 撒娇 埋伏 地缚灵 迫近攻击 虫鸣 外附传播 远程访问 感电 电离爆破 月光合奏 双联脉冲 示弱 感染病 甜蜜陷阱 气沉丹田 转圈圈 重启 草虫冲击 耍赖 抛石 仰望夜空 暴风眼 困兽 冰捆缚 扬尘 急中生智 超导加速 冰锋横扫 雾气环绕 霜天 冰晶坠 冰蛋壳 冷凝 雪原狩猎 冰冻光线 打喷嚏 热桥 碎冰冰 赤子之心 微型斥候 充分燃烧 淬火 焚毁 燃尽 阳火增辉 叠浪 续杯 绵里藏针 架势 掠影 拆礼物 碎银 矿物置换 过充电 引雷 蛋壳 绞轮 远行 星火 焚身 暖阳 暖气 分光 排气 恶念交换 牵连 限时特惠 骗局 月蚀 龙血 深红龙击
`.trim().split(/\s+/)])]
function registerWave(){
 hits.push(...vsStatus);exitMoves.push('恶意逃离')
 for(let k of wave){
  if(!info[k])throw Error(k)
  M[k]=info[k].slice(0,4)
  for(let d of Object.values(D))if(d.pool.includes(k)&&!d.m.includes(k)&&!(d===D[493]&&d.blood[k]))d.m.push(k)
 }
}
const stages=['atk','magic','def','res','speed'],positive=[...stages,'flat','combo','drain','nextW','wet','sun','saving']
const low=p=>p.hp*2<stats(p,true)[0],lostParts=(p,n)=>Math.floor((stats(p,true)[0]-p.hp)*n/stats(p,true)[0])
const weakened=p=>[...stages,'flat','combo'].some(f=>p[f]<0)||p.surcharge>0||p.delay>0||p.tax.length>0
function strip(p,one=false){
 for(let f of [...positive,'heatHigh','phantom','phantomHigh','bonus','heat','chain','skipCharge','doubleHits'])if(p[f]>0){p[f]=0;if(one)return}
}
function doubleBuff(p){for(let f of positive)if(p[f]>0)p[f]*=2}
function skillType(k,p){
 if(p?.id&&has22(p,'展翅')&&M[k][2]===2&&p.m.includes(k)&&G&&front(teamIndex(p))===p)return 15
 return k==='天光'?({雨天:5,雷鸣:11,暴风雪:9,沙暴:8,霞光梦境:16}[G.weather]||6):M[k][2]}
function requiresCharge(p,k){return chargeMoves.includes(k)&&!p.skipCharge&&(!p.charging||changesCharge20(p,k))&&!(k==='画龙点睛'&&p.charges>=2)}
function swift(i){
 let p=front(i),n=p.m.findIndex((k,n)=>atSlot(p,n,()=>isSwift(p,k)&&available(p,k))),k=p.m[n]
 if(!k||!p.hp||!front(1-i).hp)return
 say('迅捷 · '+k,i);cast(i,{k,n},{k:'换位',swift:true},false,[false,false])
}
function feeChange(p,k,enemy,b){
 let v=-drawDiscount(p,k)-(morphSource(p,k)?1:0)+(!b&&["超声波","龙守望"].includes(k)?-1:0)-p.saving-p.permSaving+(p.fees[k]||0)
 if(wingDrain21(p,k,b))v++
 if(has22(p,'留学生')||has22(p,'安眠')&&G?.night)v+=2
 if(has22(p,'盲从')&&skillType(k)!==20)v-=2
 for(let a of p.tax)if(a.kind==='attack'?attack(k):a.kind==='except'?a.k!==k:a.k===k)v+=a.n
 switch(k){
 case '疾风连袭':v+=swiftFee(p);break
 case '间歇泉':case '清洗':v-=minusLayers(p);break
 case '蹦跶':if(minusLayers(p))v--;break
 case '沉溺':if(G.weather==='雨天')v-=2;break
 case '硬化':if(p.recent==='攻击')v-=2;break
 case '彼岸之手':v-=lostParts(p,10);break
 case '离岸流':if(p.waterUses>=2)v-=3;break
 case '碎银':if(p.spent>=10)v-=5;break
 case '深红龙击':v-=p.charges*2;break
 case '限时特惠':if(enemy)v-=enemy.team.filter(x=>!x.hp).length;break
 case '月蚀':if(enemy&&low(enemy.team[enemy.pos]))v-=3;break
 case '气沉丹田':v-=3*p.focusCount
 }
 return v
}
function variablePower(p,k,v){
 let q=G&&front(1-teamIndex(p)),c=p.paying?.k===k?p.paying.c:cost(p,k)
 switch(k){
 case '投毒':if(p.poisonGiven>=2&&q?.poison)v+=25;break
 case '恋恋不舍':if(p.debuffGiven>=3)v+=30;break
 case '透镜实验':if(!p.branch&&q?.m.some(x=>skillType(x)===6))v+=50;break
 case '下注':v+=p.branch?(low(p)?100:0):40;break
 case '驱赶':if(!p.branch)v+=20;break
 case '撒花':if(!p.branch&&p.hp>.8*stats(p)[0])v+=50;break
 case '筛管奔流':if(p.hp>stats(p)[0]*.8)v+=75;break
 case '见招拆招':if(p.statusAt===G.r-1)v+=55;break
 case '气势一击':if(p.counterAt===G.r-1)v+=180;break
 case '涌泉':case '叠浪':v+=10*Math.max(0,M[k][0]-c);break
 case '逆袭':v+=50*Math.max(0,c-1);break
 case '血契':v+=15*lostParts(p,10);break
 case '彗星':v-=10*lostParts(p,20);break
 case '触底强击':if((p.paying?p.en:p.en-c)===0)v+=120;break


 case '垂死反击':v+=5*lostParts(p,20);break
 case '甜蜜陷阱':v+=10*(p.paying?p.en:Math.max(0,p.en-c));break
 case '雪原狩猎':if(G.weather==='暴风雪')v+=50;break
 case '破罐破摔':case '急中生智':if(weakened(p))v+=k==='急中生智'?40:60;break
 case '冰锋横扫':v+=totalFee(q)*10;break
 case '极寒领域':if(q.freeze)v+=60;break
 case '碎冰冰':v+=q.freeze*20;break
 case '拆礼物':if(q.moe)v+=100;break
 case '燃尽':v-=5*lostParts(q,20);break
 case '牵连':v+=30*G.s[teamIndex(q)].team.filter(x=>!x.hp).length;break
 case '怨力打击':if(p.received)v+=p.received*3-1;break
 case '超级糖果':if(canDevolve(p))v+=60
 }
 return Math.max(0,v)
}
function canDevolve(p){return has22(p,'无忧无虑')||has22(p,'拉拉队长')&&p.moe||p.formKey&&!p.moe||prev[p.stageId??p.id]}
function totalFee(p){return p.m.reduce((a,k,n)=>a+atSlot(p,n,()=>cost(p,k)),0)}
const hitBases={反击拳:2,叠势:2,撕咬:3,灵扰:3,灵光:3,孢子爆散:2,趁火打劫:2,月影交错:2,聚盐:2,花炮:2,易燃物质:2,撒娇:3,埋伏:3,电离爆破:2,耍赖:2,冰捆缚:2,打喷嚏:3,叠浪:3,引雷:2,龙之爪牙:5}
function hitCount(p,k,base){
 let n=(hitBases[k]||base)+(p.moreHits[k]||0),s=G.s[teamIndex(p)]
 switch(k){
 case '多维击打':n+=projectedStars(teamIndex(p));break
 case '反击拳':if(p.firstStrike===false&&p.paying)n++;break
 case '疾风刺':if(p.firstStrike)n+=2;break
 case '撕咬':if(low(p))n+=2;break
 case '灵扰':if(p.stolen)n++;break
 case '埋伏':if(p.switchedTarget)n+=3;break
 case '虫鸣':n+=s.team.filter(x=>x.m.includes(k)).length;break
 case '月光合奏':for(let side of G.s)for(let x of side.team)n+=x.moeCount;break
 case '耍赖':if(weakened(p))n++
 }
 return Math.max(1,(n+p.combo+(has22(p,'嫁祸')?2*Math.floor(4*(stats(p,true)[0]-p.hp)/stats(p,true)[0]):0)+(has22(p,'自由飘')?3*p.moeCount:0)+2*(diceCount(8,p)-diceCount(5,p))+(has22(p,'侵蚀')?front(1-teamIndex(p)).poison:0))*(k==='灵光'&&p.switchedTarget?2:1)*(1+p.doubleHits))
}
function gainMove(p,k,field,n){
 const step=field==='powerUp'?10:1
 p[field][k]=(p[field][k]||0)+n+(n>0?step*budLayers(p):0)
}
function grow(p,k,n){if(p.m.includes(k))gainMove(p,k,'powerUp',n)}
function cheaper(p,k,n){if(p.m.includes(k))gainMove(p,k,'discount',n)}
function tax(p,kind,k,n,turns=Infinity){p.tax.push({kind,k,n,end:G.r+turns})}
function slow(s){negative(s,'减速');negative(s,'减速')}
function parasite(q,n){if(q.immunity!=='parasite'&&!types(q).includes(3))q.parasite+=n}
function skillEffects(i,p,q,k,t,c,ok,l,stop,n){
 let s=G.s[i],o=G.s[1-i],sw=p.switchedTarget
 choiceEffect(i,p,q,k,ok,stop)
 if(ok){p.counterAt=G.r;p.focusCount++;if(p.m.includes('叠势'))gainMove(p,'叠势','moreHits',2)}
 if(k!=='聚能'){
 G.used.push(t)
 if(t===5)p.waterUses++
 if(t!==6&&!p.seenTypes.includes(t)){grow(p,'过曝',30);p.seenTypes.push(t)}
 if(t===3&&k!=='光能聚集')grow(p,'光能聚集',60)
 if(t===2&&k!=='蓄能轰击')cheaper(p,'蓄能轰击',2)
 if(t===4){
 if(k!=='山火')grow(p,'山火',15+(p.powerUp.山火||0))
 if(k!=='暖阳')grow(p,'暖阳',60)
 }}
 if(p.firstStrike&&p.aheadAt!==G.r){grow(p,'远行',25);p.aheadAt=G.r}
 p.recent=attack(k)?'攻击':cat(k)
 if(attack(k)){
 p.attackAt=G.r
 if(p.dust&&q.hp&&(k!=='灾厄'||ok))inflict(q,'poison',p.dust)
 }else if(cat(k)==='状态')p.statusAt=G.r
 if(ok&&['摇篮曲','芳香诱引','硬门'].includes(k)){stop[1-i]=true;say(l+'被打断');if(k!=='硬门')q.stun=G.r+1}
 switch(k){
 case '聚能':if(!p.charged){p.charged=true;grow(p,'过充电',30)}break
 case '炎打':p.def-=.4;break
 case '坍缩':if(!q.hp)gain(p,'magic',.7);break
 case '孢子':parasite(q,3);break
 case '重击':cheaper(p,k,-1);break
 case '摇篮曲':case '精神扰乱':q.surcharge+=ok||k==='摇篮曲'?3:1;break
 case '维管束重构':if(p.recovered>=.4)energy(p,3);break
 case '蓄水':p.saving=0;gain(p,'saving',6);break
 case '泥浆铠甲':gain(p,'atk',.6);gain(p,'def',.6);if(ok)doubleBuff(p);break
 case '麻痹':q.delay++;if(ok){q.atk-=.7;q.magic-=.7}break
 case '羽化加速':gain(p,'flat',20);break
 case '吹火':grow(p,k,20);break
 case '热身':if(ok)p.heatHigh=1;else p.heat=2;break
 case '重组':if(ok)p.phantomHigh=1;else p.phantom=1;break
 case '薄纱环':veilMark(i,p.branch);break
 case '力量吞噬':q.flat-=20;gain(p,'flat',20);break
 case '伪造账单':q.fake=G.r;break
 case '洗礼':cleanMinus(p);gain(p,'wet',1);break
 case '速冻':slow(o);break
 case '冰天雪地':if(ok)tax(q,'one',l,3);break
 case '嗜痛':if(ok)p.pain=true;break
 case '羽翼庇护':if(ok)gain(p,'combo',2);break
 case '咆哮':q.atk-=.6;q.speed-=60;break
 case '飞羽':strip(q,true);break
 case '提气':gain(p,'flat',sw?90:40);break
 case '破绽':case '地缚灵':q.def-=.7;q.res-=.7;if(ok)gain(p,'atk',.7);if(sw&&k==='地缚灵')q.speed-=50;break
 case '硬门':if(ok)hurt(1-i,damage(i,k,true),p);break
 case '无畏之心':if(ok){p.convert=true;cheaper(p,k,-2)}break
 case '恶意逃离':if(ok)tax(q,'attack',l,4);break
 case '暗箱操作':for(let f of stages.slice(0,4))(ok?q:p)[f]-=ok?1.2:.5;break
 case '芳香诱引':gain(p,'combo',2);break
 case '聒噪':tax(q,'attack',l,2,3);break
 case '掉包':for(let f of stages)q[f]=-Math.abs(q[f]);break
 case '风起':mark(s,'风起',1);break
 case '惊鸿一瞥':gain(p,'combo',1);break
 case '嘲弄':gain(p,'magic',.9);if(sw)gain(p,'speed',70);break
 case '石肤术':gain(p,'def',1.6);p.res-=.6;break
 case '刺盾':if(ok)q.atk-=.7;break
 case '溶解':if(ok)strip(q,true);break
 case '趁火打劫':if(q.hp)break
 case '孢子爆散':case '乘胜追击':case '聚盐':
 if(k==='聚盐')for(let h=0;h<n;h++)heal(p,.08)
 gainMove(p,k,'moreHits',['趁火打劫','孢子爆散'].includes(k)?2:1);break
 case '生日蛋糕':cleanMinus(p);doubleBuff(p);break
 case '超级糖果':devolve(p);break
 case '激怒':tax(q,'except',l,3,3);break
 case '操控':tax(q,'one',l,7,3);break
 case '彗星':hurt(i,p.hp);break
 case '汇流':if(G.weather==='雨天')G.duration+=ok?8:4;break
 case '花炮':gain(p,'magic',.6*n);break
 case '流沙':q.lock=4;if(ok){q.def-=.6;q.res-=.6}break
 case '麦芒':if(G.previous.includes(16))energy(p,7);break
 case '流星火雨':if(!q.hp)grow(p,k,85);break
 case '过载回路':p.back=true;p.repeatAt=G.r+1;break
 case '入梦':q.sleep=G.r+1;p.until[k]=G.r+3;break
 case '冥暗诅咒':energy(q,-5);if(!ok)q.refund=G.r+1;break
 case '撒娇':case '示弱':case '赤子之心':
 if(canDevolve(p)){devolve(p);if(k==='撒娇')gain(p,'permW',10);else if(k==='示弱')gain(p,'permSpeed',130);else gain(p,'permSaving',2)}break
 case '迫近攻击':grow(p,k,45);break
 case '预备势':gain(p,'atk',.8);if(ok)q.def-=.8;break
 case '重金属粉尘':p.dust+=ok?6:3;break
 case '外附传播':if(ok)parasite(q,2);break
 case '远程访问':if(q.hp&&!q.lock&&!q.charging&&q.turn!==G.r)enter(1-i,o.pos);break
 case '电离爆破':q.magic-=.2*n;q.speed-=20*n;addDebuffUses(p,2*(n-1));break
 case '感染病':if(!q.hp)for(let h=0;h<q.poison;h++)negative(o,'中毒');break
 case '气沉丹田':heal(p,.6);gain(p,'atk',1.3);p.focusCount=0;break
 case '转圈圈':if(sw)devolve(q);break
 case '重启':p.back=true;p.reboot=G.r+1;break
 case '耍赖':gain(p,'perma',.1*n);break
 case '仰望夜空':gain(p,'magic',.7);gain(p,'res',.7);break
 case '暴风眼':p.doubleHits++;break
 case '极寒领域':if(ok&&q.freeze)inflict(q,'freeze',q.freeze);break
 case '冰捆缚':q.surcharge+=n;addDebuffUses(p,n-1);break
 case '瞬间零度':if(ok)q.surcharge+=3;else tax(q,'one',l,3);break
 case '超导加速':gain(p,'speed',30);break
 case '雾气环绕':energy(p,Math.floor(totalFee(q)/2));break
 case '冰点':inflict(q,'freeze',ok?10:5);break
 case '霜天':inflict(q,'freeze',1);q.surcharge+=q.freeze;break
 case '冰晶坠':q.surcharge++;break
 case '冰蛋壳':if(ok)slow(o);break
 case '冷凝':energy(p,q.freeze);break
 case '滚雪球':inflict(q,'freeze',ok?4:2);break
 case '冰冻光线':q.surcharge+=2;break
 case '打喷嚏':for(let h=0;h<n;h++)inflict(q,'freeze',1);break
 case '热桥':if(ok)q.res-=.6;break
 case '充分燃烧':inflict(q,'burn',q.burn,p);if(q.burn)hurt(1-i,Math.round(stats(q)[0]*.02*q.burn));break
 case '天火':inflict(q,'burn',ok?30:10);break
 case '淬火':if(ok)p.heat=2;break
 case '焚毁':gain(p,'magic',.2*(o.layers+o.badCount));cleanseMarks(o);break
 case '炙热波动':inflict(q,'burn',ok?8:4);break
 case '阳火增辉':if(!q.hp)grow(p,k,75+(p.powerUp[k]||0));break
 case '破防':q.def-=.8;q.res-=.8;if(ok)q.nextCooldown=l;break
 case '续杯':{let b=.5*(1+Math.max(0,2-c));gain(p,'magic',b);gain(p,'atk',b);break}
 case '架势':heal(p,.2);p.skipCharge=true;break
 case '掠影':if(G.previous.includes(4))absorb(p,q,3);break
 case '崩拳':if(ok)gain(p,'atk',1);break
 case '矿物置换':gain(p,'magic',1.2);p.lock=4;break
 case '蛋壳':if(ok)strip(q);break
 case '星火':inflict(q,'burn',G.previous.includes(6)?20:8);break
 case '焚身':p.stun=G.r+1;break
 case '暖阳':p.powerUp[k]=0;break
 case '暖气':if(ok)gain(p,'nextW',50);break
 case '分光':gain(p,'magic',.2+.1*new Set(s.team.flatMap(types)).size);break
 case '排气':q.flat-=20*(1+p.resisted);p.resisted=0;break
 case '恶念交换':if(p.hp&&q.hp){let a=stats(p)[0],b=stats(q)[0];[p.hp,q.hp]=[Math.max(1,Math.round(q.hp*a/b)),Math.max(1,Math.round(p.hp*b/a))]}break
 case '龙吟':gain(p,'atk',1.5);gain(p,'magic',1.5);gain(p,'speed',80);break
 case '龙息环爆':case '龙血':if(ok)p.skipCharge=true;break
 case '画龙点睛':gain(p,'atk',.8);gain(p,'magic',.8);gain(p,'speed',30);break
 case '咒火':mark(s,'龙噬',2)
 }
}
function skillEnd(i,p){
 if(p.nextCooldown){p.until[p.nextCooldown]=G.r+3;delete p.nextCooldown}
 if(!p.hp)return
 if(p.refund===G.r)energy(p,3)
 if(p.parasite){let before=p.hp;hurt(i,Math.round(stats(p)[0]*.02*p.parasite));recover(front(1-i),before-p.hp)}
 if(p.attackAt!==G.r)grow(p,'绵里藏针',20)
 grow(p,'水波术',20);cheaper(p,'冲撞',1);cheaper(p,'抛石',5)
}
function recover(p,n){
 if(!p.hp||n<=0)return
 if(p.fake===G.r){hurt(teamIndex(p),2*n);return}
 if(has22(p,'戏耍')){hurt(1-teamIndex(p),n);return}
 let max=stats(p)[0],old=p.hp;
 const excess=Math.max(0,old+n-max),a=trait(p)
 for(let repeat22=copies22(p,'月相');repeat22>0;repeat22--)if(excess)inflict(front(1-teamIndex(p)),'poison',Math.floor(excess*10/max),p)
 for(let repeat22=copies22(p,'贪得无厌');repeat22>0;repeat22--)if(excess)gain(p,'atk',.1*Math.floor(excess*20/max))
 p.hp=Math.min(max,p.hp+n);p.recovered+=(p.hp-old)/max;share21(p,'hp',p.hp-old)
}
function slowPenalty(p){
 let s=G?.s.find(x=>x.team.includes(p))
 return 10*count22(s,'减速')
}
function canPayLife(p,k){return (traitsOf22(p).some(name=>['石头大餐','盛宴'].includes(name))||['骗局','虚假破产'].includes(k))&&p.hp>Math.round(stats(p)[0]*.05*(cost(p,k)-p.en))}

const branches={
 超声波:['本次少耗 1 能量','应对防御时永久强化'],驱赶:['威力 +20','应对状态时威力 +140'],
 沙石阵:['物防 +90%','魔防 +90%'],下注:['威力 +40，扣血 10%','半血以下威力 +100'],
 补觉:['回复 25% 生命','回复 8 能量'],撒花:['生命高于 80% 时威力 +50','应对状态时回复 35% 生命'],
 马步:['低于 20% 生命时回复 60%','高于 80% 生命时物攻 +150%'],
 试飞:['永久威力 +10','永久连击 +1'],振翅:['奉献连击 +1','奉献威力 +20'],
 友谊满溢:['永久威力 +20','应对状态时威力翻倍'],蒸汽进行曲:['速度 +60','物攻 +90%'],
 龙守望:['本次少耗 1 能量','应对防御时打断并眩晕'],冰裂:['物防 −30%','速度 −20'],野火:['灼烧 7 层','物防 −90%']
}
const gifts=['威力','连击','能耗','吸血','中毒']
function offer(s,f=gifts[Math.floor(rand()*gifts.length)]){
 say('奉献 · '+f)
 for(let x of s.team)for(let k of ['啃咬','虫群'])if(x.m.includes(k)){
 let a=x.gifts[k]??={威力:0,连击:0,能耗:0,吸血:0,中毒:0}
 a[f]++
 if(k==='啃咬')cheaper(x,k,-1)
 if(f==='威力')grow(x,k,20)
 if(f==='连击')gainMove(x,k,'moreHits',1)
 if(f==='能耗')cheaper(x,k,2)
 }
}
function choiceEffect(i,p,q,k,ok,stop){
 let s=G.s[i],b=p.branch%2
 switch(k){
 case '超声波':if(ok)gain(p,'permW',20);else gain(p,'flat',20);break
 case '沙石阵':p.speed-=20;gain(p,b?'res':'def',.9);break
 case '下注':if(!b)hurt(i,Math.round(stats(p)[0]*.1));break
 case '补觉':if(b)energy(p,8);else heal(p,.25);break
 case '撒花':if(ok)heal(p,.35);break
 case '马步':if(!b&&p.hp<.2*stats(p)[0])heal(p,.6);if(b&&p.hp>.8*stats(p)[0])gain(p,'atk',1.5);break
 case '试飞':if(b)gainMove(p,k,'moreHits',1);else grow(p,k,10);break
 case '友谊满溢':if(!b)grow(p,k,20);break
 case '蒸汽进行曲':if(b)gain(p,'atk',.9);else gain(p,'speed',60);break
 case '龙守望':p.skipCharge=true;if(ok){stop[1-i]=true;q.stun=G.r+1;say('龙守望 · 打断成功')}break
 case '冰裂':if(b)q.speed-=20;else q.def-=.3;break
 case '野火':if(b)q.def-=.9;else inflict(q,'burn',7);break
 case '振翅':offer(s,b?'威力':'连击');break
 case '假寐':energy(p,2);offer(s,'能耗');break
 case '飞断':offer(s,'威力');break
 case '虫茧':heal(p,.2);offer(s,'吸血');break
 case '捆缚':inflict(q,'poison',2);offer(s,'中毒');break
 case '虫群过境':offer(s,'连击');break
 case '虫结阵':if(ok)offer(s);break
 case '信息素':offer(s);if(G.previous.includes(8))for(let h=0;h<3;h++)offer(s);break
 case '迁飞扩散':if(p.switchedTarget)for(let h=0;h<3;h++)offer(s);break
 case '夏蛰':if(ok){for(let f of gifts)offer(s,f);break}
 case '虫群智慧':offer(s);offer(s);break
 case '啃咬':case '虫群':if(p.gifts[k]?.中毒)inflict(q,'poison',2*p.gifts[k].中毒)
 }
}
function choiceCounter(k,l,b){
 return !!b&&(['驱赶','撒花','友谊满溢','透镜实验'].includes(k)&&cat(l)==='状态'||['超声波','龙守望'].includes(k)&&cat(l)==='防御')
}
function branchText(i,k,b){
 let p=front(i),fee=cost(p,k,b),label=choices21(p,k)[b]+' · '+fee+' EN'
 if(!attack(k)||front(1-i).mask)return label
 let old=p.branch
 try{
  p.branch=b
  let v=forecast(i,k)
  return label+' · 预计 '+v+(choiceCounter(k,'聚能',b)?' / 应对状态 '+forecast(i,k,true):'')
 }finally{p.branch=old}
}
function autoBranch(p,k){
 if(!choices21(p,k))return 0
 if(k==='聚能')return +(front(1-teamIndex(p)).en>=3&&p.en>=4)
 if(wingChoice21(p,k)){
  const b=branches[k]?+(rand()<.5):0,drain=b+(branches[k]?2:1)
  return p.hp<stats(p)[0]&&cost(p,k,drain)<=p.en?drain:b
 }
 if(has22(p,'光度换算')&&skillType(k)===4)return +(!low(p)&&p.m.some(x=>skillType(x)===6))
 if(k==='蹦跶')return +!!p.moe
 if(k==='透镜实验')return +!front(1-teamIndex(p)).m.some(x=>skillType(x)===6)
 if(k==='补觉')return +(p.en<5)
 if(k==='马步')return +!low(p)
 if(k==='下注')return +low(p)
 if(k==='龙守望'||k==='超声波')return 0
 return +(rand()<.5)
}
wave.push(...Object.keys(branches),...'啃咬 虫群 假寐 飞断 虫茧 捆缚 虫群过境 虫结阵 信息素 迁飞扩散 夏蛰 虫群智慧'.split(' '))
vsGuard.push('夏蛰')
Object.assign(hitBases,{虫群过境:2,试飞:2})

