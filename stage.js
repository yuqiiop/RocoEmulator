// Seeded scenery uses an independent generator so UI effects never affect combat.
function firmament(){
 let seedSky=1471
 const r=()=>((seedSky=seedSky*16807%2147483647)/2147483647)
 let stars='',hills='',floor='',arc=''
 for(let j=0;j<430;j++){
  const x=r()*1600,y=r()*535
  stars+=j%22?'<circle cx="'+x+'" cy="'+y+'" r="'+(.25+r()*1.35)+'" opacity="'+(.18+r()*.78)+'"/>':'<path transform="translate('+x+' '+y+') scale('+(.35+r()*.6)+')" d="M0 -10 1 -1 7 0 1 1 0 10 -1 1 -7 0 -1 -1Z"/>'
 }
 for(let l=0;l<3;l++){
  let line='M-20 780'
  for(let i=-20;i<=1640;i+=20){
   let h=500+48*l-160*Math.abs(i-800)/800
   line+=' L'+i+' '+(h-35*Math.sin(i/65+l)-r()*46)
  }
  hills+='<path fill="'+['#677cbd','#374e88','#192d58'][l]+'" opacity=".83" d="'+line+' V780Z"/>'
 }
 for(let i=0;i<72;i++){
  let a=i*Math.PI/36
  floor+='<path d="M'+(800+700*Math.cos(a))+' '+(662+140*Math.sin(a))+'L'+(800+815*Math.cos(a))+' '+(662+163*Math.sin(a))+'"/>'
  arc+='<path transform="rotate('+i*5+' 800 280)" d="M800 52v'+(i%3?6:18)+'"/>'
 }
 let towers=''
 for(let x of [25,130,282,520,1080,1318,1470,1575]){
  let y=450-Math.abs(800-x)*.36
  towers+='<g transform="translate('+x+' '+y+')"><path fill="#203969" d="M-27 390 -18 68 -30 50 -11 44 0 -38 11 44 30 50 18 68 27 390Z"/><path fill="#637fc0" d="M0 -38 11 44 30 50 0 55Z M0 70 16 65 25 390 0 390Z"/><path fill="#93efff" d="M0 -70 8 -51 0 -32 -8 -51Z M-3 90h6v76h-6Z"/><path fill="none" stroke="#8fefff" d="M-32 51H32 M0 -83 15 -51 0 -19 -15 -51Z"/></g>'
 }
 $('sky').innerHTML='<svg viewBox="0 0 1600 900" preserveAspectRatio="none" width="100%" height="100%"><defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#060f29"/><stop offset=".35" stop-color="#274880"/><stop offset=".55" stop-color="#9289c6"/><stop offset=".65" stop-color="#ffbc9d"/><stop offset="1" stop-color="#182444"/></linearGradient><radialGradient id="stone"><stop stop-color="#506ca5"/><stop offset="1" stop-color="#101d3b"/></radialGradient></defs><path fill="url(#night)" d="M0 0H1600V900H0Z"/><g fill="#e1f8ff">'+stars+'</g><g stroke="#bdeaff" fill="none" opacity=".32"><circle cx="800" cy="280" r="228"/><circle cx="800" cy="280" r="202"/><ellipse cx="800" cy="280" rx="580" ry="112" transform="rotate(-17 800 280)"/>'+arc+'</g>'+hills+towers+'<ellipse fill="url(#stone)" cx="800" cy="662" rx="1040" ry="208"/><g stroke="#749ace" opacity=".44" fill="none">'+floor+'<ellipse cx="800" cy="662" rx="700" ry="140"/><ellipse cx="800" cy="662" rx="815" ry="163" stroke-width="5"/><ellipse cx="800" cy="662" rx="540" ry="108"/></g></svg>'
}
let context,muted=false
function toneFX(hz,end,length,volume=.04,delay=0){
 if(muted||!context)return
 const t=context.currentTime+delay,o=context.createOscillator(),v=context.createGain()
 o.type='sine';o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+length)
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(volume,t+.009);v.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(v).connect(context.destination);o.start(t);o.stop(t+length)
}
document.addEventListener('click',e=>{
 if(!e.target.closest('button')||muted)return
 try{context??=new AudioContext();if(context.state==='suspended')context.resume();toneFX(720,480,.085,.025)}catch{}
},true)
function toggleSound(){
 muted=!muted;$('sound').textContent=muted?'音效关':'音效开'
 try{localStorage.setItem('roco.mute',String(muted))}catch{}
}
function eventFX(e){
 if(e.fx==='strike')toneFX(570,100,.24,.065)
 const target=$('fig'+e.i)
 if(target&&['hit','shield','swap','reveal'].includes(e.fx)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const burst=document.createElement('div')
  burst.className='burst '+(e.fx==='hit'?'sparks':'halo')
  if(e.fx==='hit')for(let n=0;n<10;n++){
   const shard=document.createElement('i')
   shard.style.setProperty('--angle',n*36+'deg')
   burst.append(shard)
  }
  target.parentElement.append(burst)
  setTimeout(()=>burst.remove(),460)
 }
 if(e.fx==='shield')toneFX(380,760,.32)
 if(e.fx==='swap')toneFX(220,660,.28)
 if(e.fx==='hit'||e.fx==='ko'){
  toneFX(140,38,.3,.13)
  const el=document.createElement('strong')
  el.className='damage side'+e.i;el.textContent=e.msg.match(/－\d+/)?.[0]||'力竭'
  $('field').append(el);setTimeout(()=>el.remove(),700)
 }
}

// Keep the callouts outside the animated figure so hit flashes and swaps do not erase them.
let casts=[[],[]]
function clearCasts(){
 casts=[[],[]]
 document.querySelectorAll('.castList').forEach(el=>el.remove())
}
function showCast(e){
 const list=casts[e.i],prev=list.at(-1)
 if(prev&&prev.skill===e.skill&&prev.caster===e.caster)prev.times++
 else list.push({...e,times:1})
 paintCasts()
}
function paintCasts(){
 for(let i=0;i<2;i++){
  if(!casts[i].length)continue
  let host=$('cast'+i)
  if(!host){
   host=document.createElement('div');host.id='cast'+i;host.className='castList cast'+i
   host.setAttribute('aria-live','polite');$('field').append(host)
  }
  const list=casts[i],compact=list.length>2||list.some(e=>e.flurry)
  const prior=compact?list.slice(0,-1):[]
  const trail=prior.length?'<div class="castTrail">'+prior.map(e=>'<span aria-label="'+e.skill+'">'+(skillIcon(e.skill)||icon('type'+e.type,'moveIcon'))+(e.times>1?'<sup>×'+e.times+'</sup>':'')+'</span>').join('')+'</div>':''
  host.innerHTML=trail+(compact?list.slice(-1):list).map(e=>{
   const image=skillIcon(e.skill)||icon(e.skill==='聚能'?'能量':'type'+e.type,'moveIcon')
   return '<div class="castBubble" style="--spark:'+tone[e.type]+'">'+image+'<div><small>'+e.caster+(e.flurry?' · 连袭 '+e.flurry:e.automatic?' · 自动':'')+'</small><b>'+e.skill+(e.times>1?' ×'+e.times:'')+'</b></div></div>'
  }).join('')
 }
}
