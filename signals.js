const markHelp23={
 光合:'回合末每层回复 1 能量',攻击:'每层使攻击威力增加 10%',湿润:'每层使技能能耗减少 1',风起:'先出手时每层增加 20% 威力',蓄势:'每层增加 30% 威力，攻击技能能耗增加 1',龙噬:'使用能耗为 3 的技能后获得强化',蓄电:'入场首次行动每层增加 10 威力',萌芽:'获得增益时，每层额外增加一层增益',
 降灵:'换入时每层失去 1 能量',暗涌:'换入时每层随机降低 5 次属性',棘刺:'换入时每层损失 6% 最大生命',中毒:'回合末每层造成 3% 最大生命的伤害，毒系免疫',减速:'每层降低 10 速度',星陨:'受到攻击时可引爆，造成额外幻系伤害'
}
const symbols23={光合:'type3',攻击:'物理',湿润:'type5',风起:'type15',蓄势:'物攻',龙噬:'type10',蓄电:'type11',萌芽:'type3',降灵:'type17',暗涌:'type18',棘刺:'type8',中毒:'type12',减速:'速度',星陨:'type20'}
const signs23=[
 ['灼烧','type4','回合末每层损失 2% 最大生命。'],['中毒','type12','回合末每层受到 3% 最大生命的基础伤害。'],['冻结','type9','回合末生命比例低于冻结阈值时力竭。每层提高 5% 阈值。'],['禁足','lock','无法主动换人，数字为剩余回合。'],['防御冷却','防御','冷却期间不能使用防御技能。'],['寄生','type3'],['眩晕','type11'],['萌化','type16'],['先手','速度'],['速度','速度'],['物攻','物攻'],['魔攻','魔攻'],['物防','物防'],['魔防','魔防'],['双攻','物理'],['攻防','防御'],['双防','防御'],['能耗','能量'],['蓄力','能量'],['威力','物理'],['重组','type20'],['草魔法','type3'],['连击','type14'],['吸血','生命'],['攻击','物理'],['掷出','dice'],['入场首次行动','flag','入场后尚未行动，可触发首次行动相关效果。']
]
const shapes23={flag:'M6 21V3M6 4Q10 1 14 4T22 4V14Q18 17 14 14T6 14',lock:'M7 10V7a5 5 0 0110 0v3M4 10h16v11H4zM12 14v3',dice:'M3 3H21V21H3ZM7 7h.5M16 7h.5M12 12h.5M7 17h.5M16 17h.5',trait:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z'}
function signalArt23(key){
 return icon(key,'signalPic')||'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(shapes23[key]||shapes23.trait)+'"/></svg>'
}
function signals23(i){
 const p=front(i),s=G.s[i],list=[]
 for(const bad of [false,true])for(const [k,n] of Object.entries(marks22(s,bad))){
  const song=(bad?s.songBad:s.songGood)?.[k]||0
  for(const [v,prefix] of [[song,'♪'],[n-song,'']])if(v)list.push([prefix+k+'印记 ×'+v,symbols23[k],markHelp23[k]+(prefix?'。吟游之弦独立印记，不被普通印记覆盖。':''),bad?'harm mark':'mark',v,prefix])
 }
 if(p.mask)list.push(['伪装中','lock','行动后显形。','neutral'])
 else{
  const notes=note(p,true)
  if(p.speed)notes.push('速度 '+(p.speed>0?'+':'')+p.speed)
  if(p.drain)notes.push('吸血 +'+Math.round(p.drain*100)+'%')
  if(p.guard)notes.push('减伤 '+Math.round(p.guard*100)+'%')
  for(const name of notes){
   const [,key='状态',help='']=signs23.find(([k])=>name.includes(k))||[]
   const bad=/^(中毒|灼烧|冻结|寄生|禁足|防御冷却|眩晕|萌化|易伤|能耗 \+|部分技能能耗增加)/.test(name)||(!name.includes('能耗')&&/[−-]\d/.test(name))
   const num=name.startsWith('冻结 ')?p.freeze:name.match(/[+−-]?\d+%?/)?.[0]||''
   list.push([name,key,help||(/永久/.test(name)?'永久效果，离场后保留。':descFor23(name,p)),bad?'harm':key==='flag'?'neutral':'',num])
  }
  list.push(['特性 · '+trait(p),'trait',desc(p),'passive'])
 }
 return '<div class="conditions" aria-label="'+title(p)+'的状态">'+list.map(([name,key,detail,cls,n,prefix])=>'<button class="signal '+cls+'" data-detail="'+escapeUI(detail||'')+'" aria-label="'+escapeUI(name)+'" onclick="tap23(this)" onpointerenter="if(event.pointerType===&quot;mouse&quot;)show23(this)" onpointerleave="if(event.pointerType===&quot;mouse&quot;)close23()" onfocus="if(this.matches(&quot;:focus-visible&quot;))show23(this)" onblur="close23()">'+signalArt23(key)+'<span>'+escapeUI(name)+'</span>'+(prefix?'<i>♪</i>':'')+(n?'<b>'+n+'</b>':'')+'</button>').join('')+'<button hidden class="signal page23" aria-label="下一组状态"></button><button class="signal all23" aria-label="查看队伍详情" onclick="sideInfo('+i+')">···</button></div>'
}
function descFor23(name,p){
 if(/物攻|魔攻|物防|魔防|速度|攻防|连击|能耗|威力/.test(name))return '当前属性修正，已计入战斗结算。'
 if(name.includes('掷出')||name.includes('传动进度'))return trait(p)+' · '+desc(p)
 return ''
}
let target23=null
function close23(){target23=null;$('hint23').hidden=true}
function show23(el){
 const tip=$('hint23'),box=el.getBoundingClientRect()
 target23=el
 tip.hidden=false
 tip.innerHTML='<strong>'+escapeUI(el.getAttribute('aria-label'))+'</strong><div>'+escapeUI(el.dataset.detail)+'</div>'
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,box.left+(box.width-tip.offsetWidth)/2))+'px'
 tip.style.top=Math.max(6,box.top-tip.offsetHeight-10)+'px'
}
function tap23(el){if(target23===el&&matchMedia('(hover:none)').matches)close23();else show23(el)}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.signal'))close23()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')close23()})
window.addEventListener('resize',close23)
function layout23(row,page=0){
 const nodes=[...row.querySelectorAll('.signal:not(.all23,.page23)')]
 const more=row.querySelector('.page23')
 const unit=row.querySelector('.all23').offsetWidth
 const gap=parseFloat(getComputedStyle(row).gap)
 const capacity=Math.max(3,Math.floor((row.clientWidth+gap)/(unit+gap)))
 const size=capacity-1-(nodes.length>=capacity?1:0)
 const pages=Math.ceil(nodes.length/size)
 more.hidden=pages<2
 more.textContent=(page+1)+'/'+pages
 more.onclick=()=>{close23();layout23(row,(page+1)%pages)}
 nodes.forEach((el,n)=>el.hidden=Math.floor(n/size)!==page)
}
function fitSignals23(){document.querySelectorAll('.hud .conditions').forEach(row=>layout23(row))}
window.addEventListener('resize',fitSignals23)
