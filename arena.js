let preparing=true,atHome=true,library=[],chosen=[0,1],hovered=[0,0],remembered=false
const vault='roco.teams.v12'
const escapeUI=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function saveVault(){
 try{localStorage.setItem(vault,JSON.stringify({library,chosen,seed,mode,gearRules}));remembered=true}
 catch{remembered=false}
}
function loadVault(){
 library=names.map((name,i)=>({name,team:preset[i].map(build),item:i===1?1:0}))
 try{
  if(localStorage.getItem('roco.mute')==='true')toggleSound()
  const x=JSON.parse(localStorage.getItem(vault))
  if(x&&x.library.length>=4&&x.chosen.every(i=>x.library[i])){
   library=x.library;for(const entry of library)for(const pet of entry.team)pet.n=natureName(pet.n);chosen=x.chosen;mode=x.mode;seed=x.seed;Object.assign(gearRules,x.gearRules)
  }
 }catch{}
 config=chosen.map(j=>structuredClone(library[j].team));loadouts=chosen.map(j=>library[j].item)
 saveVault()
}
function focusPet(i,j){
 hovered[i]=j
 const p=config[i][j]
 $('hero'+i).innerHTML='<div class="art">'+sprite(p)+'</div>'
 $('caption'+i).innerHTML='<b>'+title(p)+'</b>'+badges(p)+'<small>'+(j?'替补 '+j:'首发')+'　·　'+trait(p)+'</small>'
 document.querySelectorAll('#deck'+i+' button').forEach((b,k)=>b.classList.toggle('chosen',j===k))
}
function mount(i,p){
 return '<div class="actor '+(i?'b':'')+'"><div class="pedestal"></div><div class="figure" id="'+(preparing?'hero':'fig')+i+'"><div class="art '+(!p.mask&&p.formKey&&!p.moe?'boss ':'')+(p.hp===0?'out':'')+'">'+sprite(p)+'</div></div></div>'
}
function teamSelect(i){
 return select(library.map((x,j)=>[j,escapeUI(x.name)]),chosen[i],'chosen['+i+']=+this.value;prepare()')
}
function renderHome(){
 document.querySelectorAll('#homeModes .mode-card').forEach((el,i)=>el.classList.toggle('current',i===mode))
}
function showHome(){
 if($('modal').open)$('modal').close()
 close23();clearCasts();preparing=true;atHome=true;auto=false;busy=false;clearTimeout(timer);epoch++;armed=false;hideTip()
 document.body.className='home';document.querySelector('main').inert=false
 $('cover').innerHTML='';$('controls').innerHTML='';$('msg').textContent=''
 $('field').innerHTML='';$('setup').innerHTML='';$('modeBadge').innerHTML=''
 renderHome();saveVault()
}
function chooseMode(i){
 mode=i;prepare()
}
function goHome(){
 if(!preparing&&typeof G!=='undefined'&&G&&!G.end&&(busy||G.r>1)&&!confirm('结束本局并返回首页？'))return
 showHome()
}
function prepare(){
 close23()
 clearCasts();preparing=true;atHome=false;auto=false;busy=false;clearTimeout(timer);epoch++;armed=false;hideTip()
 document.body.className='preparing';$('cover').innerHTML='';$('controls').innerHTML=''
 document.querySelector('main').inert=false
 config=chosen.map(j=>structuredClone(library[j].team));loadouts=chosen.map(j=>library[j].item)
 $('modeBadge').innerHTML='<span class="mode-pill-dot" aria-hidden="true"></span>'+modes[mode]
 $('field').innerHTML=[0,1].map(i=>mount(i,config[i][0])+'<div class="caption side'+i+'" id="caption'+i+'"></div>').join('')+'<div class="versus"><span>VS</span></div>'
 $('setup').innerHTML=[0,1].map(i=>'<div class="squad side'+i+'"><div class="teamhead"><em>'+(mode===1||mode===0&&i?'电脑 '+(i+1):'玩家 '+(i+1))+'</em>'+teamSelect(i)+btn('编辑阵容','edit('+i+')')+'</div><div class="deck" id="deck'+i+'">'+config[i].map((p,j)=>'<button title="'+title(p)+'" onclick="focusPet('+i+','+j+')">'+face(p)+'<small>'+title(p)+'</small></button>').join('')+'</div><div class="teamfoot"><span>道具　'+itemNames[loadouts[i]]+'</span>'+btn('另存阵容','edit('+i+',true)')+'</div></div>').join('')+'<div class="launch">'+btn('开始对战','startMatch()','cta')+'<small>第 1 位为首发</small></div>'
 for(let i of [0,1])focusPet(i,0)
 saveVault()
}
function settingsBox(){
 settings={...gearRules}
 dialog('<div class="line"><h2>对战设置</h2>'+btn('完成',"Object.assign(gearRules,settings);saveVault();$(\'modal\').close()")+'</div><p>随机种子　<input type="number" value="'+seed+'" onchange="seed=Number(this.value)>>>0"></p>'+'<p>王国时段　'+select([[0,'白天'],[1,'夜间']],+settings.night,'settings.night=!!Number(this.value)')+'　场地环境　'+select([[0,'无'],[3,'草系'],[5,'水系']],settings.environment,'settings.environment=Number(this.value)')+'</p><small>仅影响安眠、秋收和得寸进尺，战斗天气独立结算。</small>'+settingsPanel().replace('<details>','<details open>')+'<p>'+(remembered?'自建阵容保存在当前浏览器，移动目录或清理浏览器数据可能导致存档不可用。':'当前浏览器无法写入本地存档，阵容仅在本次打开期间有效。')+'</p>')
}
function startMatch(){
 if(config.some(team=>team.some(p=>!legalSlots21(p))))return alert('请编辑阵容，每只精灵需配备四个技能，仅盲从可重复携带借用、取念、复写')
 preparing=false;atHome=false;document.body.className='playing';saveVault();restart(mode,true)
 ;[330,494,660].forEach((hz,j)=>toneFX(hz,hz,.45,.05,j*.08))
}
function leaveArena(){
 if(!G.end&&(busy||G.r>1)&&!confirm('结束本局并返回备战？'))return
 prepare()
}
function hud(i){
 if(front(i).mask)return maskedHud(i)
 let p=front(i),s=G.s[i],st=stats(p),pct=p.hp/st[0]*100

 return mount(i,p)+'<div class="hud h'+i+' side'+i+'"><button class="meter" onclick="inspect('+i+',G.s['+i+'].pos)">'+face(p)+'<div><div class="line"><b>'+title(p)+' <small>Lv.'+p.lv+'</small></b><span>'+badges(p)+'</span><em>'+'◆'.repeat(s.mana)+'◇'.repeat(4-s.mana)+'</em></div><div class="hp"><i style="width:'+pct+'%;'+(pct<30?'background:#fa736e':'')+'"></i><b>'+p.hp+' / '+st[0]+'</b></div><div class="line"><div class="en">'+Array.from({length:10},(_,n)=>'<i class="'+(n<p.en?'full':'')+'"></i>').join('')+'</div><strong>'+p.en+' EN</strong><small>速度 '+st[5]+'</small></div></div></button><div class="bench'+(s.team.length>6?' guests22':'')+'">'+s.team.map((x,j)=>btn(face(x),'inspect('+i+','+j+')',(j===s.pos?'active ':'')+(x.hp?'':'dead')).replace('<button ','<button aria-label="'+title(x)+'" title="'+title(x)+' · '+x.hp+' HP · '+x.en+' EN" ')).join('')+'</div>' + signals23(i) + '</div>'
}
function sideInfo(i){if(busy)return
 if(front(i).mask)return maskDialog(i)
 const s=G.s[i],p=front(i)
 dialog('<div class="line"><h2>'+who(i)+' · '+itemSummary(s)+'</h2>'+btn('关闭',"$('modal').close()")+'</div><p>三费 '+s.count+' 次　'+markText22(s)+'</p>'+infoBlock(p)+gearPanel(p)+s.team.map((x,j)=>'<p>'+face(x)+title(x)+'　'+label(x)+'　Lv.'+x.lv+'　'+x.hp+' HP　'+x.en+' EN</p>').join(''))
}
function board(){
 close23()
 $('field').innerHTML=hud(0)+hud(1)+'<div class="round"><small>回 合</small><b>'+G.r+'</b><span>'+(G.weather?G.weather+' '+G.duration:'')+'</span></div>'
 fitSignals23();paintCasts()
}
function logBook(){if(busy)return
 const rows=G.log.slice().reverse().map(e=>'<p><em>第 '+e.r+' 回合</em>　'+e.msg+'</p>')
 dialog('<div class="line"><h2>战斗记录</h2>'+btn('关闭',"$('modal').close()")+'</div>'+rows.join(''))
}
function openSwap(){
 $('controls').innerHTML='<div class="line"><b>选择换入成员</b>'+btn('返回','drawControls()')+'</div>'+roster('switchTo')
}
function itemDetails(){
 dialog('<div class="line"><h2>对战道具</h2>'+btn('关闭',"$('modal').close()")+'</div>'+equipment().replace('armed=!armed;',"$('modal').close();armed=!armed;"))
}
let extraPage22=false
function combatPanel(){
 let p=front(seat),s=G.s[seat],why=ready(seat)
 const stuck=!available(p,'聚能')&&(!bench(seat).length||p.lock||p.charging)&&!preview(()=>front(seat).m.some((k,n)=>atSlot(front(seat),n,()=>available(front(seat),k))))
 return preview(()=>{
  const moves=front(seat).m,extra=moves.length>4&&extraPage22,offset=extra?4:0
  const toggle=moves.length>4?btn(extra?'← 原技能':'额外技能 →','extraPage22=!extraPage22;drawControls()','moreSkills'):''
  return '<div class="skills'+(toggle?' expanded22':'')+'">'+moves.slice(offset,offset+4).map((k,n)=>card(seat,k,n+offset)).join('')+toggle+'</div>'
 })+
 '<div class="commands">'+(stuck?btn('无法行动 · 跳过',"submit({k:'等待'})",'focus'):btn(p.until.聚能>G.r?'聚能冷却 '+(p.until.聚能-G.r):trait(p)==='长久保存制法'?'聚能 · 选择':trait(p)==='盗魂铃'?'聚能 +1':'聚能 +5','pick(-1)','focus',!available(p,'聚能')))+btn('换位','openSwap()','',!!(p.lock||p.charging||!bench(seat).length))+
 btn(armed?'撤销道具':['首领化','愿力冲击','使用草魔法'][s.item]+' ×'+s.left,'armed=!armed;drawControls()',armed?'on':'',!!why)+btn('道具详情','itemDetails()')+'</div>'
}
let saveAs=false,teamName=''
function edit(i=0,copy=false){
 tab=i;draft=structuredClone(config);draftItems=loadouts.slice()
 saveAs=copy||chosen[i]<names.length
 const base=library[chosen[i]].name
 teamName=base
 if(saveAs){
  let suffix=1
  do{teamName=base.slice(0,17)+' · 副本'+suffix++}while(library.some(x=>x.name===teamName))
 }
 editor(hovered[i])
}
function editor(j=0){
 const p=draft[tab][j],d=D[p.id],base='draft[tab]['+j+']'
 dialog('<div class="line"><h2>编辑阵容</h2>'+btn('取消',"$('modal').close()")+'</div><div class="line editbar"><input id="teamName" maxlength="24" aria-label="阵容名称" oninput="teamName=this.value" value="'+escapeUI(teamName)+'">'+select(itemNames.map((n,k)=>[k,n]),draftItems[tab],'draftItems[tab]=+this.value')+(!saveAs?btn('删除','deleteSquad()')+btn('另存为','copySquad()'):'')+btn(saveAs?'保存为新阵容':'保存阵容','commitSquad(saveAs)','cta')+'</div>'+
 '<div class="deck editdeck">'+draft[tab].map((x,i)=>btn(face(x)+'<small>'+(i?'':'首发 · ')+title(x)+'</small>','editor('+i+')',i===j?'chosen':'')).join('')+'</div>'+
 '<div class="editorgrid"><section><div class="line"><h3>'+title(p)+'</h3>'+btn('搜索换宠 · #'+no(p.id),'listPick('+j+')')+btn('设为首发','draft[tab].unshift(draft[tab].splice('+j+',1)[0]);editor()', '',!j)+'</div>'+setupNotes(p,j)+
 '<p>性格　'+select(Object.keys(traits).map(k=>[k,natureLabel(k)]),p.n,base+'.n=this.value;previewNature('+j+')').replace('<select','<select id="nature"')+'<span id="natureStats">'+natureStats(p)+'</span>'+'</p>'+optionsFor(p,j)+'</section><section><h3>技能配置</h3><div class="pickmoves">'+p.m.map((k,n)=>'<label>'+skillIcon(k)+moveSelect(p,j,n)+'</label>').join('')+'</div>'+gearPanel(sample(p))+'<h3>个体值</h3><div class="iv">'+statNames.map((v,n)=>'<label>'+v+select([0,42,48,54,60].map(a=>[a,a]),p.iv[n],base+'.iv['+n+']=+this.value;previewNature('+j+')')+'</label>').join('')+'</div><p>临时替换立绘 <input type="file" accept="image/png,image/jpeg,image/webp" onchange="picture(this,'+p.id+')"></p></section></div>')
}
function copySquad(){
 const name=prompt('新阵容名称',teamName.slice(0,17)+' · 副本')
 if(!name)return
 const current=teamName
 teamName=name.slice(0,24);commitSquad(true);teamName=current
}
function commitSquad(copy){
 const name=teamName.trim(),team=draft[tab],item=draftItems[tab]
 if([...document.querySelectorAll('#modal input[type=number]')].some(x=>!x.reportValidity()))return
 if(!name||library.some((x,j)=>x.name===name&&(copy||j!==chosen[tab])))return alert('请填写一个未使用的阵容名称')
 if(new Set(team.map(p=>p.id)).size!==6)return alert('同一队不能重复选择精灵')
 for(const p of team){
  if(p.m.filter(k=>D[p.id].blood[k]).length>1||p.m.some(k=>D[p.id].blood[k]&&(p.route||p.line&&p.line!==D[p.id].blood[k])))return alert(title(p)+'至多选一个匹配血脉的技能，首领不能带系别血脉技')
  if(!legalSlots21(p)||p.iv.filter(Boolean).length>3)return alert(title(p)+'需要四个合法技能，最多三项非零个体')
 }
 if(copy)chosen[tab]=library.length
 library[chosen[tab]]={name,team,item}
 $('modal').close();prepare()
 if(!remembered)alert('当前浏览器不允许本地存储，阵容仅本次有效。')
}
function deleteSquad(){
 const k=chosen[tab]
 if(k<names.length||!confirm('确定删除「'+library[k].name+'」？'))return
 library.splice(k,1);chosen=chosen.map((v,i)=>v===k?i:v>k?v-1:v)
 $('modal').close();prepare()
}
function dialog(body){
 auto=false;clearTimeout(timer);if(!preparing&&mode===1&&!busy)drawControls()
 hideTip()
 const m=$('modal')
 m.innerHTML='<article>'+body+'</article><footer id="pages"></footer>'
 if(!m.open)m.showModal()
 const a=m.querySelector('article')
 if(a.firstElementChild?.classList.contains('line'))m.prepend(a.firstElementChild)
 pages(0)
}
function pages(n=0){
 const a=document.querySelector('#modal article')
 if(!a||!$('modal').open)return
 const h=a.clientHeight,step=Math.max(1,h-Math.min(80,Math.floor(h/3))),count=1+Math.ceil(Math.max(0,a.scrollHeight-h-1)/step)
 n=Math.max(0,Math.min(n,count-1));a.scrollTop=n*step
 $('pages').innerHTML=count===1?'':btn('上一页','pages('+(n-1)+')','',!n)+'　'+(n+1)+' / '+count+'　'+btn('下一页','pages('+(n+1)+')','',n===count-1)
}
window.addEventListener('resize',()=>pages())
$('modal').addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'){const el=e.target.closest('article');pages(Math.floor(el.scrollTop/Math.max(1,el.clientHeight-Math.min(80,Math.floor(el.clientHeight/3)))))}},true)
meadow();loadVault();showHome()

function natureLabel(name){
 const key=natureName(name),[up,down]=traits[key]
 return key+'　'+statNames[up]+' +20%　'+statNames[down]+' −10%'
}
function natureStats(p){
 const [up,down]=traits[natureName(p.n)],lv=trait(p)==='恶龙的奢望'?99:60
 return '<small>首发面板 · Lv.'+lv+' · 不计入场效果</small><span class="natureGrid">'+stats({...p,lv},true).map((v,i)=>'<span class="'+(i===up?'boost':i===down?'drop':'')+'">'+statNames[i]+'<b>'+v+(i===up?' ↑':i===down?' ↓':'')+'</b></span>').join('')+'</span>'
}
function previewNature(j){$('natureStats').innerHTML=natureStats(draft[tab][j])}
function moveSelect(p,j,n){
 const d=D[p.id]
 return '<select aria-label="技能 '+(n+1)+'" onchange="chooseSlot('+j+','+n+',this.value)">'+(d.p==='翻垃圾桶'?'<option value="空槽" '+(p.m[n]===vacant22?'selected':'')+'>空槽 · 翻垃圾桶</option>':'')+[...new Set(d.m)].map(k=>{
  const active=k===p.m[n],reason=active?'':equipReason(p,k,n)
  return '<option value="'+k+'" '+(active?'selected':reason?'disabled':'')+'>'+k+' · '+M[k][0]+(d.blood[k]?' 血':'')+(reason?' · '+reason:'')+'</option>'
 }).join('')+'</select>'
}
function chooseSlot(j,n,k){
 const p=draft[tab][j]
 if(!equipReason(p,k,n))p.m[n]=k
 editor(j)
}
function maskArt(kind){
 const barrel=kind==='木桶'
 const shape=barrel?'<path fill="#9c532e" stroke="#492b30" stroke-width="5" d="M52 54 Q35 121 52 194 Q120 220 188 194 Q205 121 188 54Z"/><path fill="#de954b" d="M64 60 Q47 120 65 192 L91 199 Q83 122 92 63ZM99 65 Q92 124 98 201 L132 201 Q139 120 131 66ZM139 62 Q150 129 138 200 L164 194 Q180 130 165 59Z"/><ellipse cx="120" cy="54" rx="69" ry="20" fill="#784022" stroke="#ffc575" stroke-width="6"/><path d="M48 81 Q120 105 192 81 M47 167 Q120 193 193 167" fill="none" stroke="#293854" stroke-width="20"/><path d="M48 76 Q120 100 192 76 M47 162 Q120 188 193 162" fill="none" stroke="#accbd4" stroke-width="9"/><path d="M84 128 Q120 118 156 128" stroke="#492739" stroke-width="17" stroke-linecap="round"/><g fill="#fffbb9"><ellipse cx="105" cy="125" rx="5" ry="8"/><ellipse cx="134" cy="125" rx="5" ry="8"/></g>':'<path fill="#807de4" stroke="#b5ebff" stroke-width="4" d="M119 28 177 46 205 104 191 164 142 200 80 189 38 141 43 82 73 45Z"/><path fill="#48459a" d="M38 141 90 131 142 200 80 189ZM90 131 153 103 191 164 142 200Z"/><path fill="#beb9ff" d="M43 82 119 28 177 46 117 64 90 131Z"/><path fill="#a5eafe" d="M43 82 73 45 119 28 79 69Z"/><path fill="#3b356e" d="M153 103 177 46 205 104 191 164Z"/><ellipse cx="120" cy="124" rx="110" ry="29" fill="none" stroke="#fff0aa" stroke-width="4" transform="rotate(-22 120 124)"/><path fill="#fff3ab" d="M125 60A45 45 0 1 0 170 128A49 49 0 0 1 125 60M161 71 166 85 180 90 166 95 161 109 156 95 142 90 156 85Z"/>'
 return '<svg viewBox="0 0 240 240" role="img" aria-label="'+kind+'">'+shape+'</svg>'
}
function maskInfo(i){
 const s=G.s[i]
 return '<h3>'+who(i)+' · '+front(i).mask+'</h3><p>身份、属性与配招隐藏至行动结束</p><p>'+[markText22(s)].filter(Boolean).join(' · ')+'</p>'
}
function maskDialog(i){dialog('<div class="line"><b>伪装中</b>'+btn('关闭',"$('modal').close()")+'</div>'+maskInfo(i))}
function maskedHud(i){
 const s=G.s[i],p=front(i)
 return mount(i,p)+'<div class="hud h'+i+' side'+i+'"><button class="meter" onclick="maskDialog('+i+')"><div><div class="line"><b>'+p.mask+'</b><em>'+'◆'.repeat(s.mana)+'◇'.repeat(4-s.mana)+'</em></div><div class="hp"><b>身份隐藏</b></div><small>行动后显形</small></div></button>' + signals23(i) + '</div>'
}
function petSettings(p,j){
 const weight=(key,label)=>{
  const [lo,hi]=weightRanges[key],value=p.weights?.[key]??Number(((lo+hi)/2).toFixed(4))
  return '<label>'+label+' <input id="'+(key===p.id?'bodyWeight':'leaderWeight')+'" type="number" step="any" min="'+lo+'" max="'+hi+'" required value="'+value+'" style="width:6.3em" oninput="if(this.validity.valid)(draft[tab]['+j+'].weights??={})[this.dataset.key]=+this.value" data-key="'+key+'"> kg <small>('+lo+'–'+hi+')</small></label>'
 }
 const ball=trait(p)==='契约的形状'?'<label>咕噜球 '+select(ballNames.map(k=>[k,k]),p.ball||ballNames[0],'draft[tab]['+j+'].ball=this.value;document.getElementById(&quot;ballHint&quot;).textContent=ballEffects[this.selectedIndex].join(&quot;、&quot;)').replace('<select','<select id="catchBall"')+'</label><small id="ballHint">'+ballEffects[ballNames.indexOf(p.ball||ballNames[0])].join('、')+'</small>':''
 return '<div class="row" style="flex-wrap:wrap">'+weight(p.id,'体重')+(p.route?weight(p.route,'首领'):'')+ball+'</div>'
}
