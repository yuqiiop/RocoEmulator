const $=id=>document.getElementById(id),colors=['var(--a)','var(--b)'],pics={},modes=['PvE 人机','EvE 观战','PvP 双人'];
let config=preset.slice(0,2).map(a=>a.map(build)),mode=0,auto=false,speed=1,busy=false,timer,epoch=0,seat=0,orders=[],draft,tab=0,seed=42,phase='';
const btn=(text,fn,cls='',off=false)=>'<button class="'+cls+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+text+'</button>';
const label=p=>types(p).map(t=>T[t]).join(' / '),statNames=['生命','物攻','魔攻','物防','魔防','速度'];
function restart(m=mode,force=false){
 extraPage22=false
 hideTip()
 if(!force&&G&&(busy||G.r>1)&&!G.end&&!confirm('结束当前对局并重新开始？'))return;
 armed=false;clearTimeout(timer);epoch++;mode=m;if(m!==1)speed=1;auto=false;busy=false;seat=0;orders=[];phase='';$('cover').innerHTML='';
 clearCasts();rounds=[];fresh(config,seed);board();promptTurn()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const banner=document.createElement('div');banner.className='banner';banner.textContent='对战开始'
  $('field').append(banner);setTimeout(()=>banner.remove(),900)
 }
}
function showSeat(i,hide=false){
 extraPage22=false;armed=false;seat=i;drawControls();
 document.querySelector('main').inert=hide; if(hide)$('cover').innerHTML='<div class="handoff-card"><div class="handoff-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2l20 20"/><path d="M6.7 6.7C4.1 8.4 2.5 11 2.5 12s3.5 6 9.5 6c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 5.2A10 10 0 0 1 12 5c6 0 9.5 6 9.5 6a17 17 0 0 1-2.7 3.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg></div><p class="handoff-kicker">PvP 双人 · 轮换操作</p><h2>请将屏幕交给'+who(i)+'</h2><p>双方锁定后一起揭晓行动</p>'+btn('查看并选择','reveal()','cta')+'</div>'
}
function reveal(){$('cover').innerHTML='';document.querySelector('main').inert=false}
function promptTurn(){
 orders=[];seat=0;
 if(G.end){auto=false;drawControls();return}
 let pending=[0,1].filter(i=>!front(i).hp);
 for(let i of pending)if(mode===1||(!mode&&i))enter(i,best(i));
 if(pending.length){warnings20();board()}
 let need=pending.filter(i=>!front(i).hp);
 phase=need.length?'replace':'action';showSeat(need[0]||0,mode===2&&!!front(need[0]||0).mask);
 if(auto)timer=setTimeout(step,750/speed)
}
function drawControls(){
 let u=$('controls'),s=G.s[seat],p=front(seat),q=front(1-seat);
 document.querySelectorAll('.hud').forEach((el,i)=>el.classList.toggle('active',mode!==1&&i===seat&&!G.end))
 if(G.end){$('msg').textContent=G.end;u.innerHTML='<div class="line"><h2>'+G.end+'</h2>'+btn('再来一局','restart(mode,true)','cta')+btn('导出记录','saveLog()')+btn('返回首页','goHome()')+'</div>';return}
 if(mode===1){
  $('msg').textContent=auto?'正在观战 · 双方独立决策':'观战 · 自动播放或逐回合';
  u.innerHTML='<div class="spectator-panel"><div class="spectator-head"><b>观战控制</b><small>双方由电脑独立决策</small></div><div class="row">'+btn(auto?'暂停':'自动播放','toggleAuto()','cta')+btn('下一回合','step()','',busy||auto)+[1,2,4].map(x=>btn(x+'×','speed='+x+';drawControls()',speed===x?'on':'')).join('')+'</div><p class="foot">启发式电脑 · 不读取对手本回合选择</p></div>';return
 }
 let replace=phase==='replace';
 $('msg').textContent=(mode===2?who(seat)+' · ':'')+(replace?'选择替补上场，不消耗行动':(p.mask?basePet(p).name+' · '+p.hp+' HP · '+p.en+' EN':title(p))+(armed?' · 已预选道具，选择技能后生效':' 将如何行动？'));
 u.innerHTML=replace?roster('switchTo'):combatPanel()
}
function roster(fn,can=true){let s=G.s[seat];return '<div class="teams'+(s.team.length>6?' guests22':'')+'">'+s.team.map((p,j)=>btn(face(p)+(p.guestOf!=null?'★':'')+title(p)+'<small>'+label(p)+'</small><small>'+(p.hp?p.hp+' / '+p.en+' EN':'力竭')+'</small>',fn+'('+j+')',s.pos===j?'active':'',!can||!p.hp||s.pos===j||!canSwitch22(seat,j))).join('')+'</div>'}
function switchTo(j){
 if(busy||!bench(seat).includes(j))return;
 if(phase==='replace'){
 orders[seat]=j;
 let next=[0,1].find(i=>!front(i).hp&&orders[i]===undefined);
 if(next!==undefined){showSeat(next,true);return}
 orders.forEach((n,i)=>enter(i,n));warnings20();board();promptTurn();if(mode===2&&orders.length===0&&$('cover').innerHTML==='')showSeat(0,true);return
 }
 submit({k:'换位',j})
}
function pick(n){
 if(busy)return;
 let p=front(seat),k=preview(()=>front(seat).m[n]||'聚能');
 if(preview(()=>choices21(front(seat),k))){
 window.useBranch=b=>chooseExit21(k,n,b)
 $('controls').innerHTML='<div class="line"><b>'+k+' · 选择效果</b>'+btn('返回','drawControls()')+'</div><p>'+(info[k]?.[4]||'聚能')+'</p>'+preview(()=>choices21(front(seat),k).map((label,b)=>{
 let x=front(seat),fee=atSlot(x,n,()=>cost(x,k,b))
 return btn(atSlot(x,n,()=>branchText(seat,k,b)),'useBranch('+b+')','',fee>x.en)
 }).join(' '))
 return
 }
 chooseExit21(k,n,0)
}
function chooseExit21(k,n,b){
 const p=front(seat),when=preview(()=>exitTiming21(front(seat),k,b))
 if((exitMoves.includes(k)||when)&&!exitReason(p,k,seat)){
 window.moveOut=j=>submit({k,n,j,b});$('controls').innerHTML='<div class="line">'+k+' · '+when+'选择接替队员'+btn('返回','drawControls()')+'</div>'+roster('moveOut');return
 }
 submit({k,n,b})
}
function submit(a){
 if(busy)return;orders[seat]={...a,item:armed&&a.k!=='换位'};armed=false;
 if(!mode)orders[1]=botPlan(1);
 if(mode===2&&seat===0){hideTip();showSeat(1,true);return}
 play(orders)
}
function toggleAuto(){clearTimeout(timer);auto=!auto;if(!busy){drawControls();if(auto)step()}else $('toggle').textContent=auto?'暂停':'继续'}
function step(){if(!busy&&!G.end&&mode===1)play([botPlan(0),botPlan(1)])}
async function play(actions){
 hideTip();let token=epoch;busy=true;clearCasts();let n=G.log.length;recordRound(actions);
 $('msg').textContent='';$('controls').innerHTML='<div class="line">行动结算中…'+(mode===1?'<button id="toggle" onclick="toggleAuto()">'+(auto?'暂停':'继续')+'</button>':'')+'</div>';
 for(let e of G.log.slice(n)){
 if(epoch!==token)return;
 $('msg').textContent=e.msg;eventFX(e);if(e.skill)showCast(e);
 let a=$('fig'+e.i);if(a&&e.fx){a.className='figure';void a.offsetWidth;a.classList.add(e.fx);if(e.fx==='swap'||e.fx==='reveal')a.innerHTML='<div class="art">'+(e.mask?maskArt(e.mask):sprite(front(e.i)))+'</div>'}
 await new Promise(done=>setTimeout(done,(e.fx?430:310)/speed))
 }
 if(epoch!==token)return;
 if(!G.end)clearCasts();busy=false;board();promptTurn()
}
function saveLog(){
 if(!G.end&&(busy||G.s.some((s,i)=>front(i).mask)))return alert('结算或伪装期间暂缓导出，显形后可导出完整记录。')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:22,rounds,mode:modes[mode],seed,gearRules,loadouts,config,result:G.end,events:G.log},null,2)],{type:'application/json'}));a.download='round-'+G.r+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function rules(){dialog('<div class="line"><h2>推演规则</h2>'+btn('关闭',"$('modal').close()")+'</div><p>每方 4 点魔力，力竭失去 1 点，归零落败。聚能是状态技能，恢复 5 点。应对成功优先于任何先手，主动换位 +7，同优先级再比速度。同速使用可复现的伪随机抽签。所有电脑行动只参考当前公开状态。</p><p>地脉在首次上场前每次己方地系技能 +3 能量。首领化与愿力强化、草魔法互斥。首领化不占行动，进化后照常出招。愿力冲击按血脉系别，威力 80、基础费用 2，按出手时计入强化与削弱后较高的物攻或魔攻结算，同值暂取物攻。草魔法每场限一次，不可驱散。立即回复 15% 最大生命，当回合起每回合末再回复 15%，离场消失。被打断技能不扣能量。聚能被威慑打断后不会进入冷却。加尔与黑化加尔的选择技能分别扣费，打断第一段后仍可释放第二段。冥古龙入场等级 99，最低等级暂按 1。阿布首次出场前实际每次三费 +2 级。超过 60 级的每级提供 5% 物攻，狂斩后同步回落。光合每层回合末 +1，偷取不同印记会覆盖己方原印记。能量刃仅记录本人应对。</p><p>可选范围仅限本工具实现的配置。固定所选三项个体，默认 60。按所选血脉技推断血脉，血脉可手动配置，其他未选血脉技默认本系。图鉴中标注未接入的被动不参与计算。传动选项在备战页的设置中。雨天水系 ×1.75，沙暴地系费用减半向下取整，暴风雪与雷鸣分别积累冻结与引电，霞光梦境只反转同先手的速度顺序。首次入场传动一次，回合末在场再传动。齿轮扭矩首次入场移位单独 +15，后续每回合移位最多再加一次。萌化按图鉴前序形态退阶，保留原特性和配招并锁定传说技能。未实现的特性用星号标明。无星陨引爆时沿用 0.9 系数四舍五入。非幻系攻击引爆星陨时采用 52xyjs.cn 的 37/41 系数，技能和星陨分开取整，合计再减伤。星陨威力为层数平方加 24 倍层数减 24，零层为零。不享受本系加成，按触发攻击的攻防类别及幻系克制结算。属性按冥古龙样本两次取整。</p><p>图鉴共 608 个技能，606 个已接入。迅捷按主动换入时的槽位顺序触发首个可用技能。蓄力开始时扣一次能量，释放时免费。蓄力保护持续至释放，离场效果在执行时检查。风隐按速度从高到低随机换入，同速抽签。巧变从全图鉴已接入的指定类别中随机抽取，允许抽到其他槽位已携带的技能，只有巧变槽位享受能耗 −1，使用一次后还原。守望星触发后剩余层数减半向下取整。掩护的减伤作用于换入成员，灼烧、中毒和棘刺印记不受减伤影响。随机属性每层改变 10%，速度每层改变 10 点。随机奉献暂按五种效果等概率。分支技能点选后可查看各选项费用。</p><p>萌芽印记按层数追加同类增益，叠加态每种属性只触发一次。随机技能只刷新在场精灵，抽到其他变招本回合无法使用。透镜实验与隐藏条款不取消已选动作。临时假设包括等级上限 99、降级按生命上限差调整且保留至少 1 HP、重复技不足时只付得起几次就放几次、禁足持续后续 3 回合、换位清普通效果、双方回合末同时触发按青方先处理。第 150 回合截停。PvP 为同设备信任暗选。手动替换的立绘仅在当前页面生效。</p><p><a href="https://roco.world/zh/" target="_blank" rel="noopener">数据参考 · Roco.world</a>　内嵌本地图标与立绘</p>')
 const boxes=[...$('modal').querySelectorAll('p')]
 if(boxes.length){const doc=document.createElement('div');doc.className='rules-doc';boxes[0].before(doc);boxes.forEach(x=>{const item=document.createElement('div');item.className='rules-item';item.append(x);doc.append(item)})}
 $('modal').classList.add('rules-open')
 $('modal').addEventListener('close',()=>$('modal').classList.remove('rules-open'),{once:true})}
function select(opts,x,fn){return '<select onchange="'+fn+'">'+opts.map(([k,v])=>'<option value="'+k+'" '+(x==k?'selected':'')+'>'+v+'</option>').join('')+'</select>'}
function picture(input,id){let f=input.files[0];if(!f||!/^image\/(png|jpeg|webp)$/.test(f.type))return;pics[id]=URL.createObjectURL(f)}
function detailsFor(){if(busy)return;if(G.s.some((_,i)=>front(i).mask))return dialog('<div class="line"><h2>场上技能</h2>'+btn('关闭',"$('modal').close()")+'</div>'+[0,1].map(i=>front(i).mask?maskInfo(i):infoBlock(front(i))+front(i).m.map((_,n)=>detail(i,n)).join('')).join(''));dialog('<div class="line"><h2>场上数据与技能</h2>'+btn('关闭',"$('modal').close()")+'</div>'+[0,1].map(i=>'<h3 style="color:'+colors[i]+'">'+who(i)+' · '+itemSummary(G.s[i])+'</h3>'+infoBlock(front(i))+front(i).m.map((k,n)=>'<div class="read">'+detail(i,n)+'</div>').join('')).join(''))}
