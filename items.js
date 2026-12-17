const itemNames=['进化之力','愿力强化','草魔法']
let loadouts=[0,1],draftItems
function blood(p){
 if(p.line<0)return p.line
 return D[p.id].blood[p.original]||p.m.map((k,n)=>p.salvaged?.[n]?0:D[p.id].blood[k]).find(Boolean)||p.line||D[p.id].t[0]
}
function bloodName(p){return p.line===-1?'污染':p.line===-2?'奇异':p.route?'首领 · '+forms[p.route].name:T[blood(p)]+'系'}
function ready(i){
 let p=front(i),s=G.s[i]
 if(!p.hp)return '等待替补'
 if(!s.left)return '已用完'
 if(s.ready>G.r)return '冷却 '+(s.ready-G.r)+' 回合'
 if(s.item===0&&(!p.route||p.formKey||p.moe))return '需首领血脉上场'
 if(s.item===1&&p.charging)return '蓄力期间不可替换技能'
 if(s.item===1&&(p.route||p.line<0))return '需系别血脉上场'
 return ''
}
function setupWish(p,i){
 const k='愿力冲击·'+who(i);
 M[k]=[2,80,blood(p),wishType(p)]
 info[k]=[...M[k],'本回合替换一号位。沿用血脉系别，按出手时计入强化与削弱后的较高攻击值确定伤害类型。']
 return k
}
function devolve(p){
 if(!p.hp)return
 if(has22(p,'拉拉队长')&&p.moe){restoreStage(p);return}
 let before=stats(p)[0];
 let next=p.formKey&&!p.moe?p.id:prev[p.stageId??p.id];if(!next&&has22(p,'无忧无虑'))next=p.stageId??p.id
 if(!next)return
 ;(p.moeHistory??=[]).push(p.stageId??null)
 p.stageId=next;
 p.moeCount++;p.moe=true;p.hp=Math.max(1,p.hp+stats(p)[0]-before);say('萌化 · 退至'+title(p)+'，保留特性「'+trait(p)+'」')
}
function restoreStage(p){
 if(!p.hp||!p.moeHistory?.length)return false
 const before=stats(p)[0],prior=p.moeHistory.pop()
 if(prior==null)delete p.stageId
 else p.stageId=prior
 p.moeCount=p.moeHistory.length
 p.moe=p.moeCount>0
 p.hp=Math.max(1,p.hp+stats(p)[0]-before)
 say('解除一阶萌化 · 恢复至'+title(p))
 return true
}
function applyItem(i,preview=false){
 if(ready(i))return false
 let s=G.s[i],p=front(i);
 s.left--;if(s.item===1)s.ready=G.r+4
 if(s.item===0){
 let hp=stats(p)[0];p.formKey=p.route;p.hp=Math.max(1,p.hp+stats(p)[0]-hp)
 if(has22(p,'夺目'))dazzle22(p)
 if(has22(p,'先知')&&p.warnedAt===G.r)changeStats19(p,.5,['atk','magic'])
 if(has22(p,'地脉馈赠'))energy(p,10)
 if(has22(p,'水翼飞升'))p.wet=s.water
 leaderEnter(i,p)
 if(has22(p,'蒸汽革命'))gain(p,'def',.05*(s.history19.types[4]||0))
 if(has22(p,'扫荡')){const h=G.s[1-i].history19;gain(p,'res',.1*(h.focus+h.swaps))}
 if(wishElements[trait(p)]){p.m[0]=leaderWish(p);delete p.morphs[0];if(p.draws)delete p.draws[0];delete p.reflected[0]}
 }else if(s.item===1){
 p.original=p.m[0];p.m[0]=setupWish(p,i)
 }else{
 p.grass=true;grassHeal(i,'立即',preview)
 }
 if(!preview)say(who(i)+'使用'+itemNames[s.item]+' · '+title(p),i,'shield')
 return true
}
function undoWish(p){if(p.original){p.m[p.m.findIndex(k=>k.startsWith('愿力冲击·'))]=p.original;delete p.original}}
function previewItem(i,fn){
 const original=G;G=structuredClone(original)
 try{applyItem(i,true);return fn()}finally{G=original}
}
function botPlan(i){
 let s=G.s[i],p=front(i)
 if(ready(i))return ai(i)
 if(s.item===2&&(p.grass||p.hp>.75*stats(p)[0]))return ai(i)
 let a=previewItem(i,()=>ai(i));if(a.k==='换位')return ai(i)
 if(s.item===1&&!a.k.startsWith('愿力冲击·'))return ai(i)
 return {...a,item:true}
}

function grassHeal(i,when,preview=false){
 const p=front(i);if(!p.hp||!p.grass)return
 const old=p.hp;heal(p,.15)
 if(!preview)say(who(i)+title(p)+' · 草魔法'+when+'回复 '+(p.hp-old)+' HP')
}
