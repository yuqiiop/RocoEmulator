function formId(p){return p.stageId?p.stageId+'-1':p.formKey||p.id+'-1'}
function icon(key,cls='ico'){
 const url=webp[key]
 return url?'<img alt="" class="'+cls+'" data-icon="'+key+'" src="'+url+'">':''
}
const face=p=>icon('face'+formId(p),'portrait')
const skillIcon=k=>icon('skill'+k,'moveIcon')||(k.includes('系愿力冲击·')?icon('type'+skillType(k),'moveIcon'):'')
const category=c=>icon(c)+c

let rounds=[]
function snapshot(){
 return {seed:G.seed,weather:G.weather,duration:G.duration,sides:G.s.map((s,i)=>{
  const p=front(i)
  return {mask:p.mask,pos:s.pos,id:p.id,form:formId(p),name:title(p),lv:p.lv,hp:p.hp,en:p.en,
   mana:s.mana,marks:[s.mark,s.layers,s.bad,s.badCount],songGood:{...s.songGood},songBad:{...s.songBad},goodMarks:marks22(s),badMarks:marks22(s,true),markText:markText22(s),effects:note(p),moves:p.m.slice(),
   item:itemSummary(s),team:s.team.map(q=>[q.hp,q.en])}
 })}
}
function recordRound(actions){
 const entry={round:G.r,actions:actions.map((a,i)=>({...a,choice:a.k==='等待'?'':choices21(front(i),a.k)?.[a.b??0]})),before:snapshot(),start:G.log.length}
 resolve(actions)
 entry.after=snapshot()
 entry.end=G.log.length
 rounds.push(entry)
}
function review(n=rounds.length-1){if(busy)return
 const r=rounds[n]
 let body='<div class="line"><h2>回合复盘</h2>'+btn('关闭',"$('modal').close()")+'</div>'
 if(!r)return dialog(body+'完成首回合后可查看双方行动。')
 body+='<div class="line">'+btn('上一回合','review('+(n-1)+')','',!n)+select(rounds.map((x,j)=>[j,'第 '+x.round+' 回合']),n,'review(+this.value)')+btn('下一回合','review('+(n+1)+')','',n===rounds.length-1)+'</div>'
 function status(s){
  if(s.mask)return s.mask+' · 身份隐藏'
  return icon('face'+s.form,'portrait')+s.name+' Lv.'+s.lv+' · '+s.hp+' HP · '+s.en+' EN · 魔力 '+s.mana+
   '<small>'+[s.markText,s.effects].filter(Boolean).join(' · ')+'</small>'
 }
 body+='<p>天气　'+(r.before.weather||'无')+' → '+(r.after.weather||'无')+'</p>'
 r.actions.forEach((a,i)=>{
  const s=r.before.sides[i]
  body+='<div class="read"><b style="color:'+colors[i]+'">'+who(i)+'</b>　'+(a.item?s.item.split(' · ')[0]+' · ':'')+
   (a.n!=null&&a.n>=0&&a.k!=='聚能'?(a.n+1)+' 号位 · ':'')+a.k+(a.choice?' · '+a.choice:'')+
   (a.j!=null&&!r.after.sides[i].mask?' → '+(a.j+1)+' 号成员':'')+'<p>行动前　'+status(s)+'</p>结算后　'+status(r.after.sides[i])+'</div>'
 })
 dialog(body+'<h3>结算顺序</h3>'+G.log.slice(r.start,r.end).map(e=>'<p>'+e.msg+'</p>').join(''))
}
