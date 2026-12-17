let armed=false
const tone={2:'#c9d5e2',3:'#83df93',4:'#ff986d',5:'#71bdff',6:'#ffe383',8:'#e6bd8a',9:'#94ecfe',10:'#d4abff',11:'#ffdb59',12:'#d7a6ed',13:'#c3dd68',14:'#ffa4a9',15:'#a8dfff',16:'#ffacde',17:'#bebaff',18:'#c1badd',19:'#94c4e3',20:'#eeaff9'}
const badge=t=>'<span class="type" style="color:'+tone[t]+'">'+icon('type'+t)+T[t]+'系</span>',badges=p=>types(p).map(badge).join(' ')
function matchup(t,p){let n=factor(t,p);return (n>1?'克制':n<1?'抵抗':'普通')+' ×'+n}
function desc(p){if(p.id===491)return '入场时随机获得 1～6 点，在场时双方根据点数获得不同效果。';return identity(p).desc||passives[trait(p)]||'无额外效果'}
function activeTrait(p){return p.formKey?bossTraits.has(trait(p)):D[p.id].ok}
function note(p,asList=false){
 const notes=[p.memory22?.length?'铭记 · '+p.memory22.join('、'):'',trait(p)==='安眠'&&G.night?'夜间 · 安眠生效':'',p.lightPower?'光系威力永久 +'+p.lightPower:'',trait(p)==='风速仪'?'传动进度 '+(p.driveTotal||0)+'/8':'',trait(p)==='化茧'?'化茧剩余 '+(2-(p.cocoons||0))+' 次':'',trait(p)==='基因编辑'&&G.prevFee20!=null?'基础能耗 '+G.prevFee20:'',trait(p)==='保卫'?'防御应对 '+(p.chessWins||0)+'/2':'',trait(p)==='张弛有度'?(G.weekend?'周末双攻 +40%':'工作日双防 +40%'):'',p.immunity?'免疫'+({freeze:'冻结',burn:'灼烧',parasite:'寄生'})[p.immunity]:'',p.entryBonus?trait(p)+' ×'+p.entryBonus:'',p.nextPair?.length?'已记录 '+p.nextPair[0]:'',p.beach?'下次草系能耗 −3':'',p.snowLayers?'已施加冻结 '+p.snowLayers+' 层':'',p.roll?'掷出 '+diceFace(p)+' 点 · '+diceText[p.roll]:'',p.ballEffect||'',permanentNote(p),phantomRate(p)?'重组 +'+phantomRate(p)*100+'% 幻系':'',p.heatHigh||p.heat?'下次攻击 ×'+heatFactor(p):'',p.choiceCount?"选择累计 "+p.choiceCount:"",p.charging?'蓄力中 · '+p.charging+' 已付费':'',p.stun===G.r?'眩晕 · 本回合无法使用技能':'',p.skipCharge?'免蓄力':'',p.parasite?'寄生 ×'+p.parasite:'',p.dust?'附加中毒 '+p.dust:'',p.delay?'先手 −'+p.delay:'',p.saving?'下次能耗 −'+p.saving:'',p.doubleHits?'连击 ×'+(p.doubleHits+1):'',p.tax.length?'部分技能能耗增加':'',p.grass?'草魔法 · 不可驱散 · 回合末 +15% HP':'',p.lock?'禁足 '+p.lock:'',p.cd?'防御冷却 '+p.cd:'',p.burn?'灼烧 '+p.burn:'',p.poison?'中毒 '+p.poison:'',p.electric?'引电 '+p.electric:'',p.combo?'连击修正 '+p.combo:'',p.flat||p.permW?'威力加成 '+(p.flat+p.permW):'',p.freeze?'冻结 '+5*p.freeze+'%':'',p.moe?'萌化 ×'+p.moeCount:'',p.chain?'下次双发':'',p.bonus?'先手 +1':'',p.first?'入场首次行动':'',p.sun?'光威力 +'+Math.round(p.sun*100)+'%':'',p.sync?'合拍 +'+10*p.sync+'%':'',p.win?'应对成功 '+p.win+' 次':'',p.wet?'能耗 −'+p.wet:'',p.surcharge?'能耗 +'+p.surcharge:'',trait(p)==='圣龙的守护'?'物攻 +'+Math.max(0,p.lv-60)*5+'%':'',p.id===493&&p.lv<80?'易伤 +30%':'',...['atk','magic','def','res','perma','all','aura'].map((k,n)=>p[k]?['物攻','魔攻','物防','魔防','永久双攻','永久攻防','攻防'][n]+(p[k]>0?'+':'')+Math.round(100*p[k])+'%':'')].filter(Boolean)
 return asList?notes.flatMap(n=>n.startsWith('永久')?n.split(' · '):[n]):notes.join(' · ')
}
function infoBlock(p){
 let vals=stats(p),d=basePet(p)
 return '<div class="summary">'+face(p)+'<b>'+title(p)+'　Lv.'+p.lv+'</b> '+badges(p)+'<p>'+natureLabel(p.n)+' · '+petWeight(p)+' kg · '+bloodName(p)+'血脉　HP '+p.hp+'/'+vals[0]+'　能量 '+p.en+'</p><div class="statgrid">'+vals.map((v,n)=>'<div>'+icon(statNames[n])+statNames[n]+'<strong>'+v+'</strong><small>种族 '+d.s[n]+'<br>个体 '+p.iv[n]+'</small></div>').join('')+'</div><p><b>'+trait(p)+'</b> '+(activeTrait(p)?'':'（未实现）')+'　'+desc(p)+'</p><div class="tag">'+note(p)+'</div>'+[3,2,.5,.25].map(f=>{let x=Object.keys(T).filter(t=>factor(+t,p)===f);return x.length?'<div class="defrow">承伤 ×'+f+'　'+x.map(badge).join(' ')+'</div>':''}).join('')+'</div>'
}
function detail(i,n){return atSlot(front(i),n,()=>detailAt(i,n))}
function visiblePower(p,q,k){return q.mask&&['闪击','鸣沙陷阱','砂糖弹球'].includes(k)?'未知':+power(p,k).toFixed(2)}
function detailAt(i,n){
 if(front(i).m[n]===vacant22)return (n+1)+' 号位 · 空槽'
 let p=front(i),q=front(1-i),k=p.m[n],m=[...M[k]],c=cost(p,k),h=strikes(p,k),v=forecast(i,k)
 m[2]=skillType(k,p);let extra=attack(k)?'<div>'+matchup(m[2],q)+' · '+(types(p).includes(m[2])?'本系 ×1.25':'非本系 ×1')+' · '+(cat(k)==='魔法'?'魔攻 '+stats(p)[2]+' / 魔防 '+stats(q)[4]:'物攻 '+stats(p)[1]+' / 物防 '+stats(q)[3])+'</div><div>预计 '+(phantomRate(p)?'含重组 ':starPlan(i,k,h)?'技能加星陨 ':damage(i,k)+' × '+h+' = ')+v+' 伤害（'+Math.round(v/Math.max(1,q.hp)*100)+'% 当前生命）</div>'+(hits.includes(k)?'<div>应对状态时预计 '+forecast(i,k,true)+' 伤害</div>':''):''
 if(attack(k)&&phantomRate(p))extra+='<div>合计含重组追加一段 '+extraPhantom(i,k)+' 幻系伤害</div>'
 if(k==='灾厄')extra='<div>未应对时自身预计损失 '+(-v)+' HP</div><div>应对状态时攻击敌方 · 威力 +120 · '+matchup(m[2],q)+' · 预计 '+forecast(i,k,true)+' 伤害</div>'
 if(q.mask)extra='<div>对方处于伪装，克制与伤害预测暂不可见</div>'
 return skillIcon(k)+'<b>'+ (n+1)+' · '+k+'</b> '+badge(m[2])+' '+category(cat(k))+'<div>基础威力 '+m[1]+' → 当前 '+visiblePower(p,q,k)+'　能耗 '+m[0]+' → '+c+'</div><div class="explain">'+info[k][4]+'</div>'+extra+skillNotes(i,p,k)+'<small>先手 '+priority(p,k,'换位')+' · 传动 '+drive(p,k)+' · '+(available(p,k)?'可以使用':p.cd&&cat(k)==='防御'?'防御冷却':p.en<c?'能量不足':'槽位或形态限制')+(p.chain?' · 双发需 '+2*c+' 能量':'')+'</small>'
}
function inspect(i,j){if(busy)return
 if(front(i).mask)return maskDialog(i)
 dialog('<div class="line"><h2>'+who(i)+' · 战斗数据</h2>'+btn('关闭',"$('modal').close()")+'</div>'+infoBlock(G.s[i].team[j])+G.s[i].team[j].m.map((k,n)=>k===vacant22?'<div class="read">空槽</div>':'<div class="read">'+(G.s[i].pos===j?detail(i,n):skillIcon(k)+k+' '+badge(skillType(k,p))+' '+category(cat(k))+' · '+atSlot(G.s[i].team[j],n,()=>cost(G.s[i].team[j],k))+' EN<br>'+info[k][4])+'</div>').join(''))
}
function preview(fn){return armed?previewItem(seat,fn):fn()}
function card(i,k,n){return atSlot(front(i),n,()=>cardAt(i,k,n))}
function cardAt(i,k,n){
 if(k===vacant22)return '<div class="move"><button disabled>空槽<small>尚无可用技能</small></button></div>'
 let p=front(i),q=front(1-i),m=[...M[k]],c=cost(p,k),v=attack(k)?'<span class=forecast>'+matchup(skillType(k,p),q)+'　预计 '+forecast(i,k)+'</span>':''
 if(k==='灾厄')v='<span class=forecast>自伤 '+(-forecast(i,k))+' / 应对状态 '+forecast(i,k,true)+'</span>'
 if(q.mask)v=''
 m[2]=skillType(k,p);return '<div class="move" data-n="'+n+'" onmouseenter="tip(this)" onmouseleave="hideTip()" onfocusin="tip(this)" onfocusout="hideTip()"><button style="--t:'+tone[m[2]]+'" '+(available(p,k)?'':'disabled')+' onclick="pick('+n+')"><span>'+skillIcon(k)+k+(p.draws?.[n]&&!k.startsWith('愿力冲击')?' · '+p.draws[n]:'')+(morphSource(p,k)?' · 巧变':'')+(requiresCharge(p,k)?' · 蓄力':releasing(p,k)?' · 释放':'')+(drive(p,k)?' ↻'+drive(p,k):'')+'<small>'+badge(m[2])+' '+category(cat(k))+(attack(k)?' · 威力 '+visiblePower(p,q,k):'')+v+'</small></span><span class="price">'+(p.until[k]>G.r&&!releasing(p,k)?'冷却 '+(p.until[k]-G.r):k==='疾风涡轮'?'自动 '+(p.windUses||0)+'/3':p.cd&&cat(k)==='防御'?'冷却':!available(p,k)&&p.en>=c?'锁定':icon('能量')+c+' EN')+'</span></button>'+btn('详情','readMove('+n+')','more')+'</div>'
}
function readMove(n){hideTip();dialog('<div class="line"><h3>技能详情</h3>'+btn('关闭',"$('modal').close()")+'</div><div class="read">'+preview(()=>detail(seat,n))+'</div><small>不计对手本回合可能采取的防御、换位、打断与道具。每次使用独立结算。</small>')}
function tip(el){
 if(!matchMedia('(hover:hover)').matches)return
 let t=$('tooltip');t.innerHTML=preview(()=>detail(seat,+el.dataset.n));t.hidden=false;
 let b=el.getBoundingClientRect();t.style.left=Math.max(6,Math.min(innerWidth-t.offsetWidth-8,b.left))+'px';t.style.top=Math.max(4,Math.min(innerHeight-t.offsetHeight-4,b.top-t.offsetHeight-6))+'px'
}
function hideTip(){$('tooltip').hidden=true}
document.addEventListener('click',hideTip,true);window.addEventListener('scroll',hideTip,true)
function itemSummary(s){return itemNames[s.item]+' · 剩余 '+s.left+(s.ready>G.r&&s.left?' · 冷却 '+(s.ready-G.r):'')}
function equipment(){
 let s=G.s[seat],p=front(seat),why=ready(seat)
 let txt=s.item===0?(p.route?forms[p.route].name+' · '+forms[p.route].desc:'先换入首领血脉精灵'):s.item===1&&p.line<0?'需系别血脉上场':s.item===1?'愿力冲击 · 本回合替换 1 号位 · '+badge(blood(p))+' · 威力 '+'80 · 2 EN · '+category(wishType(p))+'（强化后物攻 / 魔攻 '+wishValues(p).map(v=>+v.toFixed(2)).join(' / ')+'）':'每场一次，不可驱散。立即回复最大生命的 15%，之后每回合末回复 15%，离场失效。'
 return '<div class="equipment"><div><b>'+itemSummary(s)+'</b><small>'+txt+'</small></div>'+btn(armed?'撤销道具':why||['首领化','愿力冲击','使用草魔法'][s.item],'armed=!armed;drawControls()',armed?'on':'',!!why)+'</div>'
}
function optionsFor(p,j){
 const routes=links[p.id]||[],base='draft[tab]['+j+']'
 return petSettings(p,j)+'<div class="row">血脉 '+select([[0,'自动 · 匹配血脉技能'],...routes.map(key=>[key,'首领 · '+forms[key].name]),...bloods[p.id].map(n=>[n,T[n]+'系']),[-1,'污染血脉'],[-2,'奇异血脉']],p.route||p.line,base+'.route=forms[this.value]?this.value:null;'+base+'.line=Number(this.value)||0;editor('+j+')')+'</div>'+(trait(p)==='稀兽花宝'?'<small>入场 · '+flowerText22(p)+'</small>':'')+(p.route?'<p>'+icon('face'+p.route,'portrait')+'首领化后 '+forms[p.route].name+' '+forms[p.route].t.map(badge).join(' ')+'<br>'+forms[p.route].p+(bossTraits.has(forms[p.route].p)?'':'（未实现）')+' · '+forms[p.route].desc+'<br>'+forms[p.route].s.map((v,n)=>statNames[n]+' '+v).join(' / ')+'</p>':'')
}
function itemEditor(){
 return '<div class="itemEditor">本队道具　'+select(itemNames.map((n,j)=>[j,n]),draftItems[tab],'draftItems[tab]=+this.value;editor()')+'<p>'+['每局一次。先在精灵配置中选择首领血脉，再在出招前点首领化。','每局两次，冷却 3 回合。按血脉系别临时替换首个技能，比较含强化的物攻与魔攻，取较高者。','每场一次，不可驱散。立即回复 15% 最大生命，并在每回合结束回复 15%，离场消失。'][draftItems[tab]]+'</p></div>'
}

function skillNotes(i,p,k){
 let notes=[]
 if(trait(p)==='石头大餐'||trait(p)==='盛宴'){
  const deficit=Math.max(0,cost(p,k)-p.en)
  if(deficit)notes.push('能量缺口 '+deficit+' · 代付 '+Math.round(stats(p)[0]*.05*deficit)+' HP')
 }
 if(trait(p)==='冰钻'||trait(p)==='烈冰钻'){
  if(!front(1-i).mask&&attack(k))notes.push('敌方技能总能耗 '+totalFee(front(1-i))+' · 威力 +'+10*totalFee(front(1-i))+'%')
 }
 if(trait(p)==='身经百练'||trait(p)==='定向精炼'){
  const bonus=traitPower19(p,skillType(k,p));if(bonus)notes.push(trait(p)+' · 威力 +'+Math.round(100*bonus)+'%')
 }
 if(k==='折射')notes.push(...refractionTypes(p).map(t=>T[t]+' · '+refractionText[t]))
 if(k==='魔能爆')notes.push('消耗全部 '+p.en+' 能量 · 查表威力 '+basePower18(p,k)+'（10 能量封顶）')
 if(!front(1-i).mask&&['闪击','鸣沙陷阱','砂糖弹球'].includes(k))notes.push(gapNote(p,k)+' · 档位威力 '+basePower18(p,k))
 if(k==='热身')notes.push('普通与应对防御可共存 · 当前倍率 ×'+heatFactor(p))
 if(k==='雷暴'||k==='踏雷')notes.push('全队迸发记录 · '+burstText(G.s[i].bursts))
 if(k==='雷暴')notes.push('本次继承 '+burstPlan(p,k).inherited+' 种 · 每种额外威力 +10，能耗 +1')
 if(burstPlan(p,k).effects.length)notes.push('本次迸发 · '+burstText(burstPlan(p,k).effects))
 if(k==='疾风连袭')notes.push('迅捷顺序 · '+(p.swiftHistory.join(' → ')||'暂无记录'),'合计费用向下取半 +'+(swiftFee(p)-p.flurryUses)+' · 已使用 '+p.flurryUses+' 次')
 if(isSwift(p,k))notes.push('迅捷'+(p.swiftHistory.includes(k)?' · 已记录':''))
 if(k==='薄纱环')notes.push('正面 · '+goodMarks.join('、'),'负面 · '+badMarks.join('、'))
 if(k==='重组')notes.push('下次攻击追加一段 · 当前 '+phantomRate(p)*100+'% · 同档不重复，两档可共存')
 if(k==='观测者效应')notes.push('月陨星会隐藏接替成员，行动后解除')
 if(front(1-i).mask)return notes.map(x=>'<div>'+x+'</div>').join('')
 if(exitTiming21(p,k))notes.push(trait(p)+' · '+exitTiming21(p,k)+'脱离')
 if(!morphSource(p,k)&&morph21(i,p,k))notes.push('使用后巧变')
 if(exitMoves.includes(k))notes.push(exitReason(p,k,i)||'出招前选择接替成员')
 if(k==='遁地')notes.push('原精灵减伤 50%，双方行动结束后仍存活才脱离')
 if(k==='投毒')notes.push('施加中毒 '+(p.poisonGiven||0)+' / 2 次 · '+(p.poisonGiven>=2&&front(1-i).poison?'威力 +25':'需达标且目标中毒'))
 if(k==='冷冻')notes.push('施加冻结 '+(p.freezeGiven||0)+' / 2 次'+(p.freezeGiven>=2?' · 敌方能耗 +1':''))
 if(k==='恋恋不舍')notes.push('施加减益 '+(p.debuffGiven||0)+' / 3 次'+(p.debuffGiven>=3?' · 威力 +30':''))
 if(k==='欺诈契约')notes.push('交换双方普通与永久增减益，包括中毒、灼烧、冻结、禁足。印记不变')
 if(k==='消毒法')notes.push('敌方可驱散 '+removableLayers(front(1-i))+' 层 · 随机驱散至多 5 层')
 if(k==='漫反射')notes.push([...reflectionGroups(p)].map(([t,slots])=>T[t]+'系随机一招（'+slots.map(n=>p.m[n]).join('、')+'）').join(' · ')||'没有可强化的攻击技能')
 if(reflectedPower(p,k))notes.push('漫反射累计威力 +'+reflectedPower(p,k))
 if(k==='毒雾')notes.push('可转化增益 '+removableLayers(front(1-i))+' 层')
 if(k==='疾风涡轮')notes.push('仅自动触发 · 翼系技能进度 '+(p.windUses||0)+' / 3')
 const origin=p.draws?.[slot(p,k)-1]
 if(origin&&!k.startsWith('愿力冲击'))notes.push(origin+' · 本回合随机技能'+(drawDiscount(p,k)?' · 能耗 −2':''))
 if(drawNames.includes(k))notes.push(origin!==k?'抽到变招技能，本回合不可用，不继续抽取':'没有可用候选技能，本槽本回合不可用')
 if(['蹦跶','间歇泉','清洗'].includes(k))notes.push('当前减益 '+minusLayers(p)+' 层')
 if(k==='甜心续航')notes.push(canDevolve(p)&&canDevolve(front(1-i))?'双方均可退阶':'至少一方无法退阶，本次不会回血')
 if(k==='听桥')notes.push('应对攻击时以自身物攻和对方物防结算，威力取对方所选技能当前值。')
 if(k==='镜像反射')notes.push('应对成功时只替换当前槽位。')
 let plan=starPlan(i,k,strikes(p,k))
 if(plan)notes.push((k==='引力偏转'?'应对攻击时 · ':'')+'星陨 '+plan.x+' 层 · 威力 '+starPower(plan.x)+' · 技能 '+plan.hit+' × '+strikes(p,k)+' + 星陨 '+plan.burst+' → '+plan.total+' 伤害')
 if(skillType(k,p)===20&&attack(k)&&stars(G.s[1-i]))notes.push('幻系攻击保留星陨')
 if(p.salvaged?.[slot(p,k)-1])notes.push('翻垃圾桶 · 能耗 −2')
 if(morphSource(p,k))notes.push('巧变 · 能耗 −1，使用后恢复'+morphSource(p,k))
 if(doubleChoice21(p,k))notes.push(trait(p)+' · 第二次释放'+(trait(p)==='有求必应'?'另一':'相同')+'分支，独立扣费')
 if(choices21(p,k))notes.push(...choices21(p,k).map((_,b)=>branchText(i,k,b)))
 if(p.until[k]>G.r)notes.push('独立冷却还剩 '+(p.until[k]-G.r)+' 回合')
 if(changesCharge20(p,k))notes.push('改用此技能会取消'+p.charging+'的蓄力')
 if(attack(k)&&!front(1-i).mask&&immune20(p,front(1-i),k))notes.push(trait(front(1-i))+' · 本次伤害免疫，含星陨引爆')
 if(releasing(p,k))notes.push('已蓄力，本次释放不再消耗能量')
 else if(requiresCharge(p,k))notes.push('先蓄力一回合，预计伤害按释放时计算')
 if(p.gifts[k])notes.push('奉献 · '+Object.entries(p.gifts[k]).filter(([f,n])=>n).map(([f,n])=>f+' ×'+n).join(' / '))
 if(['骗局','虚假破产'].includes(k)&&canPayLife(p,k)&&cost(p,k)>p.en)notes.push('需额外支付 '+Math.round(stats(p)[0]*.05*(cost(p,k)-p.en))+' HP')
 return notes.map(x=>'<div>'+x+'</div>').join('')
}
