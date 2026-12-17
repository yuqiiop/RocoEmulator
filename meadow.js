// Landscape randomness is independent of combat and replays.
function meadow(){
 let seed=1471
 const rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)],many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const use=(id,x,y,s=1,r=0,c='')=>'<use href="#'+id+'" transform="translate('+Math.round(x)+' '+Math.round(y)+') rotate('+r+') scale('+s.toFixed(2)+')" fill="'+c+'"/>'
 const hill=(y,h,a,b,fill)=>'<path fill="'+fill+'" d="M-10 650 '+many(164,i=>'L'+(i*10-10)+' '+Math.round(y+h*Math.sin(i/a+b)+rand()*4))+' V650Z"/>'
 const forest=(y,h,a,b,c,sz)=>many(200,i=>use('pine',i*8,y+h*Math.sin(i*.8/a+b)+7,.18+rand()*sz,0,c))+hill(y,h,a,b,c)
 const mill=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="#58847a" d="M-29 0L-18-91H17L29 0Z"/><path fill="#fff2c8" d="M-14-90H17L29 0H-16Z"/><path fill="#b75d3b" d="M-27-85L0-120L28-85Z"/><path fill="#385659" d="M0 0V-19Q7-29 14-19V0M1-53h8v13H1Z"/><g transform="translate(0 -85) rotate(29)">'+many(4,i=>'<g transform="rotate('+90*i+')"><path d="M0 0V-77" stroke="#855d44" stroke-width="4"/><path d="M2-75H18L12-17H2Z" fill="#fffae6" stroke="#cb9264" stroke-width="2"/></g>')+'<circle r="7" fill="#9f5c37"/></g></g>'
 const bank=(n,y,c)=>many(n,i=>use('leaf',i*1600/n,y+rand()*100,.5+rand()*1.6,rand()*40-20,pick(c)))
 $('sky').innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1600 640" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="air" x2="0" y2="1"><stop stop-color="#7dcbdf"/><stop offset=".55" stop-color="#fff7d6"/></linearGradient>
 <linearGradient id="lawn" x2=".1" y2="1"><stop stop-color="#cde495"/><stop offset=".52" stop-color="#9acb75"/><stop offset="1" stop-color="#579776"/></linearGradient>
 <g id="cloud" fill="#fffce8"><path d="M0 0Q9-16 57-14Q56-36 89-29C98-77 185-89 201-30Q254-42 268-13L327 0Z"/><ellipse cx="81" cy="9" rx="95" ry="3"/></g>
 <path id="pine" d="M0-99L-16-56L-9-59L-23-30L-15-34L-31 0H27L14-34L22-29L8-63L14-58Z"/>
 <path id="leaf" d="M0 0Q-10-1-17-12L-4-5L-8-24L2-6Q8-14 17-14L6-3Z"/>
 <g id="bloom"><path d="M0 0Q0-22-7-33" stroke="#487a50" stroke-width="3" fill="none"/><path d="M-6-31Q-29-32-20-43Q-10-46-7-36Q-9-56 3-50Q12-45 1-36Q18-41 13-30Q8-24-3-29Q-7-15-15-22Q-21-29-6-31"/><circle cx="-5" cy="-33" r="5" fill="#ed9a2f"/></g>
 </defs>
 <rect width="1600" height="640" fill="url(#air)"/>
 <g opacity=".88">${use('cloud',-40,203,1.6)+use('cloud',408,162,.67)+use('cloud',870,168,.95)+use('cloud',1165,230,1.6)+use('cloud',680,202,.38)}</g>
 <path fill="#acd5ce" d="M0 313L262 190L419 278L570 181L689 261L761 221L913 304L1203 177L1600 310V460H0Z"/>
 <path fill="#f7f7d8" d="M505 231L570 181L631 222L571 204L553 225L555 208Z M710 250L761 221L823 255L762 235L739 252L743 236Z"/>
 ${forest(302,27,12,2,'#79b6a7',.25)}
 <path fill="#9ad9cc" d="M0 334H1600V450H0Z"/>
 ${many(60,()=>'<ellipse cx="'+Math.round(rand()*1600)+'" cy="'+Math.round(335+rand()*80)+'" rx="'+Math.round(8+rand()*45)+'" ry="1.6" fill="#e4f4d0"/>')}
 ${mill(891,349,.72)+mill(975,341,.36)}
 <path fill="#a6c971" d="M765 370Q911 294 1100 354L1360 409H736Z"/>
 ${many(56,i=>{let x=i<28?i*23:1600-(i-28)*21;return use('pine',x,392,.4+rand()*(.45+Math.abs(x-800)/760),0,pick(['#498e78','#559a79','#408477']))})}
 <path fill="url(#lawn)" d="M0 339Q343 425 784 403T1600 351V640H0Z"/>
 <path fill="#eef0a4" opacity=".65" d="M0 383Q580 454 1210 396L805 434L974 436Q430 472 0 404Z"/>
 <ellipse cx="788" cy="543" rx="735" ry="93" fill="#d4df88" opacity=".54"/>
 ${many(290,()=>{let y=406+rand()*228;return use('leaf',rand()*1600,y,(y-360)/640+rand()*.32,0,pick(['#78b467','#bedb77','#edf19c']))})}
 ${bank(140,614,['#498c66','#579d65','#86bb61'])}
 ${many(94,i=>{let x=rand()**2*420;return use('bloom',i%2?x:1600-x,575+rand()*90,.32+rand()*.78,rand()*52-26,pick(['#fff8dd','#fffbe6','#ffcb43','#ff9562']))})}
 ${many(24,i=>use('leaf',rand()*1600,155+rand()*288,.18+rand()*.26,Math.floor(rand()*320),'#fff6c6'))}
 </svg>`
 const svg=$('sky').firstElementChild
 svg.setAttribute("xmlns","http://www.w3.org/2000/svg")
 const bg='url("data:image/svg+xml,'+encodeURIComponent(svg.outerHTML)+'")'
 $('field').style.backgroundImage=bg
 if($('home'))$('home').style.backgroundImage=bg
 $('sky').replaceChildren()
}
