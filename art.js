// Original pixel miniatures. Each row describes a separate silhouette.
const figures={
155:['    a      a','  aaab    baa','   acca  acca','     abbbba','   abbccccba','  abcccccccba',' abccaaaccaaba',' abcawaacaawba','  abccaacaaaba',' aabbccccccba','acbabbddeebba','abaabdeeeedbaa','  abbdeeeedbba',' abbaabbbbaabba',' aaa  aaaa  aaa'],
62:['       a   a','     aaca aca','   aacccaccca',' aaaaccccccba',' abbbbbcccbba','  abbbbbcbbeea',' abbbbbaabbeeeaa','abbbbcwabbdeeeea',' abbbbaabbbbbba','aabbbdeeeebba',' abbbdeeeeedba','  abbddeeedbba',' abbaaabbbaaba',' aaaa      aaa'],
29:['       aa','     aacca','    accccca','   abccccbba','   abbbbbbba','  aaaaaaaaaaa',' abbaeeaaaeeaba','abbbaaaaaaaaabba','acbbabccccbabcca','abbbaabccbaabbba',' aaabbbccbbbaaa','   abbbaabbba','  abbbbaabbbba','  aaaaa  aaaaa'],
298:['  aa       aa','    a     a','    a     a',' aa abbbbba aa','accabcccccbaacca','accbbcccccbbecca','acbbbaaabaaabbca',' abbcwaacwaacba','aabbcaacccaacbba',' acbbccccccbbca','  aabbbddbbbaa','  a abdeedba a',' aa aabddbaa aa','    aa    aa'],
370:['           aa','     a    aca','    aca  acca','   acccaaccca','   abbcccccba','  abcccccbbbba','  abcccaacbaaba',' aabbccwacbwaba','accaabbbaabbaaa',' acbaabccccba','  acbabcdeeba','  aabbbdeeeeba','   abbbbbeebba','    abbaaaabba','    aaa    aaa'],
493:['    a       a','   aca     aca','  abcca   accba','  aabbbbbbbbbaa','   abbcccccba','aa abbaaccaaaba','acaabewacccweba','acbbabbbccbbba','abcbaabbeebbaa',' abbaabdeedba',' aabaabdeeedba','    abbdeeedba','   abbbaddebbba','   aaaa   aaaa'],
68:['          aa','        aaca','      aacca','  aaa abbaa',' acbcaccbcba','accccccccccba','abbccbbbbbbba',' acbbaawbaawa','acccbaabbaaaba',' abbbbbeeeeeba','  accbbdddbaa','   abbbaaaba','   aa    aa'],
378:['       a   aa','   aa acaaaca','   acaacccca','a   abcccba   a','aca abbccbba aca','accabbaaacaabcca','acbbbcwacawbbbca',' abbbccdddccbba',' acbbbcdeccbbca','  aabbdeeedbaa','   aabdeedbaa','   abbbddbbba','  aaca aa acaa','    aa    aa'],
26:['     a a a','    acacaca','   accccccba','  abbbbbbbbba',' abbcaaaccaaaba',' abbcwaaccwaaba','aabbbcccccccbba','abbabbbddbbbba',' abbaabdeebbaa',' aabbbdeeeeba','   abbbeedbbba','   aaaa   aaaa']}
const palette={155:['327461','8de477'],62:['96574d','edb166'],29:['556287','8bc9e6'],298:['87629d','f3ceff'],370:['e38a36','fff16d'],493:['4b59aa','96acff'],68:['bf7363','ffdf88'],378:['cd4148','ff9561'],26:['477475','8ad7c5']}
function sprite(p){
 if(p.mask)return maskArt(p.mask)
 if(!pics[p.id]&&webp['art'+formId(p)])return icon('art'+formId(p),'petArt')
 if(pics[p.id])return '<img src="'+pics[p.id]+'" alt="">'
 if(!figures[p.id])return '<div class="nameUnit"><small>NO. '+String(p.id).padStart(3,'0')+'</small>'+title(p)+'</div>'
 let [b,c]=palette[p.id],pal={a:'#18233e',b:'#'+b,c:'#'+c,d:'#ef9165',e:'#fff2be',w:'white'},z='';
 figures[p.id].forEach((line,y)=>[...line].forEach((ch,x)=>{if(pal[ch])z+='<rect x="'+x+'" y="'+(y+15-figures[p.id].length)+'" width="1" height="1" fill="'+pal[ch]+'"/>'}))
 return '<svg viewBox="0 0 16 15" shape-rendering="crispEdges">'+z+'</svg>'
}
function landscape(){
 let s=123,r=()=>((s=s*16807%2147483647)/2147483647),a='';
 for(let [x,y] of [[45,50],[260,25],[610,75],[810,23],[405,86]])a+='<path fill="#fffcef" opacity=".81" d="M'+x+' '+y+'h32v-9h22v-14h40v9h19v13h30v8H0Z" transform="translate(0 0)"/>'.replace('H0Z','h-143Z')
 for(let [base,color] of [[146,'#80c8c3'],[179,'#489da0'],[200,'#297e80']]){
 for(let x=-40;x<1100;x+=125){let h=20+Math.floor(r()*64);a+='<path fill="'+color+'" d="M'+x+' '+base+'l70 -'+h+' 90 '+h+'v50h-160Z"/>'}
 }
 for(let x=-10;x<1020;x+=14){let h=12+r()*46+(Math.abs(x-500)>410?43:0);a+='<path fill="'+(r()>.5?'#24776c':'#338c77')+'" d="M'+x+' 212l18 -'+h+' 18 '+h+'Z"/>'}
 a+='<path fill="#96d47d" d="M0 200Q220 180 465 213T1000 196V400H0Z"/><path fill="#70bf75" d="M0 276Q350 208 560 274T1000 255V400H0Z"/><path fill="#51a76b" d="M0 330Q260 306 550 344T1000 320V400H0Z"/>'
 for(let n=0;n<200;n++){let x=r()*1000,y=218+r()*174;a+='<rect x="'+x+'" y="'+y+'" width="'+(3+r()*14)+'" height="3" fill="'+['#addd72','#f9e794','#388869','#8cda85'][n%4]+'"/>'}
 return '<svg class="scene" viewBox="0 0 1000 390" preserveAspectRatio="none"><defs><linearGradient id="sky" x2="0%" y2="100%"><stop stop-color="#65cbdc"/><stop offset=".5" stop-color="#fffac8"/></linearGradient></defs><rect width="1000" height="390" fill="url(#sky)"/>'+a+'</svg>'
}
