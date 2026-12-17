let settings;
const no=id=>String(id).padStart(3,'0')
function listPick(i){
 dialog('<div class="line"><h2>选择精灵 · '+who(tab)+' '+(i+1)+'号位</h2>'+btn('返回','editor()')+'</div><p class="row"><input id="query" placeholder="名称、编号、特性或技能" oninput="results('+i+')">'+select([['','全部系别'],...Object.entries(T)],'','results('+i+')').replace('<select','<select id="typ"')+'<label><input id="implemented" type="checkbox" onchange="results('+i+')">仅已接入特性</label><label><input type="checkbox" id="newTraits" onchange="results('+i+')">V19</label><label><input type="checkbox" id="traits20" onchange="results('+i+')">V20</label><label><input type="checkbox" id="traits21" onchange="results('+i+')">V21</label><label><input type="checkbox" id="traits22" onchange="results('+i+')">V22 新特性</label></p><div id="matches"></div>')
 results(i);$('query').focus()
}
function results(i,page=0){
 const q=$('query').value.trim().toLowerCase(),t=+$('typ').value
 const found=Object.entries(D).filter(([id,d])=>(!t||d.t.includes(t))&&(!($('newTraits').checked||$('traits20').checked||$('traits21').checked||$('traits22').checked)||$('newTraits').checked&&traits19.has(d.p)||$('traits20').checked&&traits20.has(d.p)||$('traits21').checked&&traits21.has(d.p)||$('traits22').checked&&traits22.has(d.p))&&(!$('implemented').checked||d.ok)&&[no(id),d.name,d.p,...d.pool,passives[d.p]||''].some(s=>s.toLowerCase().includes(q)))
 $('matches').innerHTML='<small>共 '+found.length+' 条 · 灰色标注的特性只供查阅，战斗中不触发。</small><div class="matches">'+found.slice(page*12,page*12+12).map(([id,d])=>btn(face({id})+'<b>#'+no(id)+'　'+d.name+'</b><small>'+d.t.map(badge).join(' ')+' · '+d.p+(d.ok?' ✓':'（未接入）')+'</small>','choose('+i+','+id+')')).join('')+'</div>'+listPages('results',i,page,found.length,12)
 pages(0)
}
function listPages(fn,i,page,total,size){
 const count=Math.ceil(total/size)
 return count>1?'<div class="pager">'+btn('上页',fn+'('+i+','+(page-1)+')','',!page)+'　'+(page+1)+' / '+count+'　'+btn('下页',fn+'('+i+','+(page+1)+')','',page+1>=count)+'</div>':''
}
function choose(i,id){draft[tab][i]=build(id);editor(i)}
function sample(p){return {...p,lv:60,entries:1,first:true,discount:{},powerUp:{},wet:0,bearing:0,valve:0,win:0}}
function setupNotes(p,i){
 let d=D[p.id]
 return '<p>'+badges(p)+' · <b>'+d.p+'</b> '+(d.ok?'已接入':'仅展示，不触发')+'<small>'+desc(p)+'</small><small>种族值　'+d.s.map((s,n)=>statNames[n]+s).join('　')+'</small></p>'+btn('查阅技能池 · '+d.m.length+' / '+d.pool.length,'pool('+i+')')
}
const dexMoves=Object.keys(info).filter(k=>webp['skill'+k])
function pool(i){
 const p=draft[tab][i],d=D[p.id]
 const filter=(id,options)=>select(options,'','renderPool('+i+')').replace('<select','<select id="'+id+'"')
 dialog('<div class="line"><h2>'+d.name+' · 技能池</h2>'+btn('返回编队','editor('+i+')')+'</div>'+
  '<div class="row"><input id="moveQuery" placeholder="技能名称或效果" oninput="renderPool('+i+')">'+
  filter('moveSet',[['','当前精灵'],['all','全部图鉴']])+
  filter('moveType',[['','全部系别'],...Object.entries(T)])+
  filter('moveKind',[['','全部类别'],...['物理','魔法','防御','状态'].map(x=>[x,x])])+
  filter('moveState',[['','全部状态'],['new18','V18 新接入'],['new17','V17 新接入'],['new16','V16 新接入'],['new15','V15 新接入'],['new14','V14 新接入'],['new13','V13 新接入'],['new11','V11 新接入'],['new','V10 新接入'],['ready','可装备'],['view','仅展示']])+'</div>'+
  '<p class="row">替换位置 '+filter('moveSlot',p.m.map((k,n)=>[n,(n+1)+' 号 · '+k]))+'</p>'+
  '<div id="poolStatus" role="status"></div><div id="poolResults"></div>')
 renderPool(i)
}
function equipReason(p,k,n){
 const d=D[p.id]
 if(k===vacant22&&d.p==='翻垃圾桶')return ''
 if(!M[k])return '仅展示'
 if(!d.m.includes(k))return '不可学习'
 if(p.m.includes(k)&&!allowCopies21(p,k))return '已装备 · '+(p.m.indexOf(k)+1)+' 号'
 if(d.blood[k]){
  if(p.route)return '首领血脉冲突'
  if(p.line&&p.line!==d.blood[k])return '系别血脉不符'
  if(p.m.some((v,j)=>j!==n&&d.blood[v]))return '请替换原血脉技'
 }
 return ''
}
function equipMove(i,id){
 const p=draft[tab][i],k=dexMoves[id],n=+$('moveSlot').value
 if(equipReason(p,k,n))return
 p.m[n]=k
 $('moveSlot').options[n].textContent=(n+1)+' 号 · '+k
 renderPool(i)
 $('poolStatus').textContent='已换入 '+k+' · '+$('poolStatus').textContent
}
function renderPool(i,page=0){
 const p=draft[tab][i],d=D[p.id],n=+$('moveSlot').value
 const q=$('moveQuery').value.trim(),t=+$('moveType').value,a=$('moveKind').value,state=$('moveState').value
 const all=$('moveSet').value==='all'
 const moves=(all?dexMoves:[...d.m,...d.pool.filter(k=>!d.m.includes(k))]).filter(k=>{
  const [,,type,kind,text]=info[k]
  return (!t||t===type)&&(!a||a===kind)&&(!q||k.includes(q)||text.includes(q))&&
   (!state||(state==='new18'?v18Moves.includes(k):state==='new17'?v17Moves.includes(k):state==='new16'?v16Moves.includes(k):state==='new15'?v15Moves.includes(k):state==='new14'?v14Moves.includes(k):state==='new13'?v13Moves.includes(k):state==='new11'?v11Moves.includes(k):state==='new'?v10Moves.includes(k):state==='ready'?!equipReason(p,k,n):!M[k]))
 })
 $('poolStatus').textContent=moves.length+' 条 · 仅修改草稿，保存阵容后生效'
 $('poolResults').innerHTML=moves.slice(page*12,page*12+12).map(k=>{
  const [c,v,t,kind,txt]=info[k],reason=equipReason(p,k,n)
  return '<div class="read"><div class="line"><b>'+skillIcon(k)+k+'</b>'+
   btn(reason||'换入 '+(n+1)+' 号','equipMove('+i+','+dexMoves.indexOf(k)+')',reason?'':'on',!!reason)+'</div>'+
   badge(t)+' '+category(kind)+' · '+icon('能量')+c+' EN'+(v?' · 威力 '+v:'')+
   (d.blood[k]?' · '+badge(d.blood[k])+'血脉':'')+(v18Moves.includes(k)?' · V18 新接入':v17Moves.includes(k)?' · V17 新接入':v16Moves.includes(k)?' · V16 新接入':v15Moves.includes(k)?' · V15 新接入':v14Moves.includes(k)?' · V14 新接入':v13Moves.includes(k)?' · V13 新接入':v11Moves.includes(k)?' · V11 新接入':v10Moves.includes(k)?' · V10 新接入':'')+
   '<small>'+txt+'</small>'+(all?'<details><summary>可学习精灵</summary>'+Object.values(D).filter(x=>x.pool.includes(k)).map(x=>x.name).join('、')+'</details>':'')+'</div>'
 }).join('')||'<p>没有匹配的技能，可切换到全部图鉴或调整筛选条件。</p>'
 $('poolResults').insertAdjacentHTML('afterbegin',listPages('renderPool',i,page,moves.length,12))
 pages(0)
}
function gearPanel(p){
 if(!p.m.some(k=>drive(p,k))&&!['盲拧','正位宝剑'].includes(trait(p)))return ''
 let next=trait(p)==='盲拧'?'随机排列':newOrder(p).join(' → ')
 return '<div class="hint">传动推演 · 下一次移动预计　'+next+'<small>按当前槽位预测，不含本回合主动换位。'+(trait(p)==='正位宝剑'?'仅 1 号槽可用。':'')+'</small></div>'
}
function settingsPanel(){
 return '<details><summary>传动设置</summary><p>图鉴写明回合开始时，传动 X 的技能下移 X 位，可叠加。首次入场传动一次，其后在回合末仅在场触发，4 号后回到 1 号，两侧按环形相邻，跳过主轴。每步同时移动时，连续传动槽一起前进，前方普通技能补到队尾。顺序交换模式按原槽号逐个下移。轮班固定选 1 号位加威力。贝古斯按当前 1 号位追加传动。</p><div class="row">'+select([['sync','同步移动'],['serial','顺序交换']],settings.mode,'settings.mode=this.value')+'</div></details>'
}
