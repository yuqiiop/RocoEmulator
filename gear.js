const trait=p=>identity(p).p,slot=(p,k)=>(p.selectedSlot!=null&&p.m[p.selectedSlot]===k?p.selectedSlot:p.m.indexOf(k))+1;
const gearRules={mode:'sync',night:false,environment:0};
const isOdd=(p,k)=>slot(p,k)%2===1;
function drive(p,k,n=slot(p,k)){
 return (gear[k]||0)+(n<=2?1*copies22(p,'向心力'):0)+(n===1?copies22(p,'翼轴')+copies22(p,'贪心算法'):0)
}
function sides(p,k){let i=slot(p,k)-1;return i<0?[]:[p.m[(i+p.m.length-1)%p.m.length],p.m[(i+1)%p.m.length]]}
function newOrder(p,only){
 const fixed=i=>['主轴','锁芯'].includes(p.m[i])
 const ring=p.m.map((k,i)=>i).filter(i=>!fixed(i))
 const steps=p.m.map(()=>0)
 for(let i of ring)steps[i]=only?+(i===slot(p,only)-1):drive(p,p.m[i],i+1)
 if(!only&&has22(p,'盲拧')){
 for(let i=ring.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[ring[i],ring[j]]=[ring[j],ring[i]]}
 }else if(gearRules.mode==='serial'){
 for(let k of ring.slice())for(let n=0;n<steps[k];n++){
 let a=ring.indexOf(k),b=(a+1)%ring.length;[ring[a],ring[b]]=[ring[b],ring[a]]
 }
 }else{
 // Synchronous one-step passes. A contiguous train advances as a block.
 for(let step=0;step<Math.max(...Object.values(steps));step++){
 const old=ring.slice(),n=ring.length;
 old.forEach((k,i)=>{
 let j=i;if(steps[k]>step)j=(i+1)%n;
 else while(steps[old[(j+n-1)%n]]>step)j=(j+n-1)%n;
 ring[j]=k
 })
 }
 }
 const result=orderedSlots(p,p.m.map((k,i)=>fixed(i)?i:ring.shift()))
 result.steps=steps.reduce((a,b)=>a+b,0)
 return result
}
function orderedSlots(p,order){
 let names=order.map(i=>p.m[i])
 Object.defineProperty(names,'order',{value:order})
 return names
}
function changeSlots(p,list,i,why){
 if(has22(p,'风速仪')&&list.steps){
  p.driveTotal=(p.driveTotal||0)+list.steps
  while(p.driveTotal>=8){mark(G.s[i],'风起',1);p.driveTotal-=8}
 }
 let before=p.m,order=list.order||list.map(k=>before.indexOf(k))
 let changed=list.filter((k,j)=>order[j]!==j);if(!changed.length)return
 let sources={}
 order.forEach((from,to)=>{if(p.morphs[from])sources[to]=p.morphs[from]})
 p.morphs=sources
 const boosts={}
 order.forEach((from,to)=>{if(p.reflected[from])boosts[to]=p.reflected[from]})
 p.reflected=boosts
 if(p.salvaged){
  const saved={}
  order.forEach((from,to)=>{if(p.salvaged[from])saved[to]=p.salvaged[from]})
  p.salvaged=saved
 }
 const movedDraws={}
 order.forEach((from,to)=>{if(p.draws?.[from])movedDraws[to]=p.draws[from]})
 p.draws=movedDraws
 if(p.chargeSlot!=null)p.chargeSlot=order.indexOf(p.chargeSlot)
 if(p.selectedSlot!=null)p.selectedSlot=order.indexOf(p.selectedSlot)
 p.m=list;
 for(let k of changed){
 if(k==='齿轮扭矩'&&(why==='首次入场传动'||p.torqueRound!==G.r)){if(why!=='首次入场传动')p.torqueRound=G.r;gainMove(p,k,'powerUp',15)}
 for(let repeat22=copies22(p,'机械变式');repeat22>0;repeat22--)gainMove(p,k,'discount',1)
 }
 if(!p.mask)say(who(i)+title(p)+' · '+why+' → '+list.join(' / ')+(changed.includes('齿轮扭矩')?'（扭矩累计 +'+p.powerUp.齿轮扭矩+'）':''))
}
function startGears(pass=0){
 for(let i of [0,1])for(let p of G.s[i].team){
 if(!p.hp||(!pass&&p.geared===G.r)||front(i)!==p)continue;
 p.geared=G.r;
 changeSlots(p,newOrder(p),i,'回合末传动')
 }
}
function gearCost(p,k,b=p.branch){
 if(p.paying?.k===k)return p.paying.c
 if(k===vacant22||k==='聚能'||k==='换位'||releasing(p,k))return 0;
 if(k==='魔能爆')return p.en
 if(k==='岩脉崩毁')return 4;
 let team=G?.s.find(s=>s.team.includes(p))
 let enemy=team&&G.s[1-teamIndex(p)]
 let reduction=enemy?(k==='毒液渗透'?front(1-teamIndex(p)).poison:k==='四维降解'?enemy.layers+enemy.badCount:0):0
 if(enemy&&front(1-teamIndex(p)).hp&&trait(front(1-teamIndex(p)))==='冰封')reduction--
 if(has22(p,'消波块')&&skillType(k)===8)reduction+=typeCount19(p,5)
 if(p.beach&&skillType(k)===3)reduction+=3
 const base=has22(p,'基因编辑')&&G?.prevFee20!=null?G.prevFee20:M[k][0]
 const scale=has22(p,'对流')?-1:has22(p,'倾轧')?2:1
 let c=Math.max(0,base+scale*(feeChange(p,k,enemy,b)-diceCount(4,p)-reduction+(attack(k)?count22(team,'蓄势'):0)-count22(team,'湿润')+(p.surcharge||0)-p.wet-(has22(p,'缩壳')&&cat(k)==='防御'?2:0)+burstPlan(p,k).fee-(k==='齿轮切开'&&isOdd(p,k)?2:0)-(p.discount[k]||0)-(sides(p,k).includes('轴承支撑')?1+p.bearing:0)-(has22(p,'盲拧')&&slot(p,k)===4?4:0)))
 return G?.weather==='沙暴'&&skillType(k)===8?Math.floor(c/2):c
}
function rawPower(p,k){
 let n=slot(p,k);
 return basePower18(p,k)+reflectedPower(p,k)+(p.powerUp[k]||0)+(n<=2?30*copies22(p,'向心力'):0)+(sides(p,k).includes('减压阀')?10+20*p.valve:0)
 +((n===1&&({械斗:60,钢铁洪流:90,轮班:65})[k])||0)+(k==='磁暴'&&isOdd(p,k)?30:0)+(k==='离子震荡'&&n===3?40:0)+(k==='落雷'?40*p.entries:k==='能量刃'?90*p.win:0)
}
function power(p,k){
 let v=rawPower(p,k)+(p.flat||0)+(p.permW||0)+(p.nextW||0)
 let team=G?.s.find(s=>s.team.includes(p))
 if(has22(p,'拨浪鼓')&&[12,16].includes(skillType(k)))v+=10*(p.entryBonus||0)
 for(let repeat22=copies22(p,'换碟');repeat22>0;repeat22--)v+=discPower21[k]||0
 if(skillType(k)===6)v+=p.lightPower||0
 if(k==='虫鸣'&&traitsOf22(p).some(name=>['共鸣','齐鸣'].includes(name)))v+=20
 v+=burstPlan(p,k).power+20*diceCount(2,p)
 if(team){let o=G.s[1-teamIndex(p)],count=o.layers+o.badCount;if(k==='天体吸积')v+=20*count;if(k==='星痕'&&count)v+=40}
 if(p.first)v+=10*count22(team,'蓄电')
 if(team&&has22(p,'血型吸引'))v+=10*new Set(front(1-teamIndex(p)).m.map(n=>M[n][2])).size;if(k==='钢钻'||k==='六自由度'){let [a,b]=sides(p,k).map(n=>rawPower(p,n));v+=k==='钢钻'?(a+b)/3:Math.abs(a-b)/4}
 return variablePower(p,k,v)
}
function strikes(p,k,ok=false){if(G&&[0,1].some(i=>has22(front(i),'强制过滤')))return 1;if(G&&[0,1].some(i=>has22(front(i),'无差别过滤')))return 2;let base=k==='连续爪击'?(ok?4:2):k==='追打'?(ok?3:1):k==='散手'?(ok?6:2):k==='过敏原'?(front(1-teamIndex(p)).poison?3:1):['连续毒针','闪击折返'].includes(k)?2:k==='传感器'?(isOdd(p,k)?3:2):Math.max(1,simple[k]||1);return hitCount(p,k,base)}
function gearEffect(p,q,k,ok,i,action){
 if(simple[k]===-1&&k!=='抓挠')energy(p,1);
 if(has22(p,'贪心算法')&&slot(p,k)===1&&!types(q).includes(4)&&q.hp)inflict(q,'burn',6,p)
 switch(k){
 case '魔法增效':gain(p,'magic',.7);break
 case '力量增效':gain(p,'atk',1);break
 case '快速移动':gain(p,'speed',ok?160:80);break
 case '休息回复':heal(p,.3);break
 case '轴承支撑':p.bearing++;break
 case '减压阀':p.valve++;break
 case '啮合传递':gain(p,'speed',30);if(isOdd(p,k))gain(p,'atk',.8);break
 case '能量守恒':if(ok)for(let n of sides(p,k))gainMove(p,n,'discount',1);break
 case '联动装置':for(let n of sides(p,k))gainMove(p,n,'powerUp',ok?30:20);break
 case '杠杆置换':{
 energy(p,2);let [a,b]=sides(p,k);if(![a,b].some(n=>['主轴','锁芯'].includes(n)))changeSlots(p,orderedSlots(p,p.m.map((_,j)=>{const n=p.m.length,left=(slot(p,k)-2+n)%n,right=slot(p,k)%n;return j===left?right:j===right?left:j})),i,k);break}
 }
}
function harmony(ps){
 for(let i of [0,1]){
 let p=ps[i],a=p.last,b=ps[1-i].last;
 if(!p.hp||!has22(p,'合拍')||!a||!b)continue;
 let n=a.filter((v,j)=>v===b[j]).length;
 if(n){p.sync+=n;if(!p.mask)say(title(p)+'合拍 · 永久物攻物防累计 +'+10*p.sync+'%')}
 }
}
const supported=new Set('合拍 机械变式 向心力 盲拧 正位宝剑 贪心算法 刺肤 壮胆 快充 野性感官 特殊清洁场景 安可 不死鸟 氧循环 助燃 浸润 缩壳 碰瓷 养分重吸收 偏振 挺起胸脯 勇敢 目空 囤积 蓄电池 腐植循环 毒蘑菇 无忧无虑'.split(' ').filter(n=>n!=='无忧无虑'))
for(let d of Object.values(D))if(supported.has(d.p))d.ok=true
function extraBuff(p,k){
 const v=cost(p,k)
 return (has22(p,'挺起胸脯')&&v===1?.5:0)+(has22(p,'勇敢')&&v>3?.4:0)+(has22(p,'目空')&&M[k][2]!==6?.25:0)
}
function heal(p,x){recover(p,Math.round(stats(p)[0]*x))}
function onUse(p,q,t){
 for(let repeat22=copies22(p,'氧循环');repeat22>0;repeat22--)if(t===3)heal(p,.1)
 for(let repeat22=copies22(p,'助燃');repeat22>0;repeat22--)if(t===4){gain(p,'atk',.2);gain(p,'magic',.2)}
 for(let repeat22=copies22(p,'浸润');repeat22>0;repeat22--)if(t===5)gain(p,'wet',1)
 for(let repeat22=copies22(p,'碰瓷');repeat22>0;repeat22--)if(t===18)energy(q,-2)
}
