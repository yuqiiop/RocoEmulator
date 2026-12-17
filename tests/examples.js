// Isolated event-order tests. The forced moves in these fixtures bypass learnsets.
function scenario(label,run){
 fresh(preset.slice(0,2).map(t=>t.map(build)),1)
 console.log('\n'+label)
 run()
 for(let {r,msg} of G.log)console.log('第'+r+'回合　'+msg)
}
const pair=(k,l)=>resolve([{k},{k:l}])
console.log('V7 时序测试 · 为固定攻防和速度，测试直接指定双方动作，跳过可学习范围。日志来自本地模拟器，并非游戏实录。')
scenario('一　蓄力回合遇到风隐，次回合释放遇到吓退',()=>{
 pair('聚能','聚能');pair('吹炎','风隐');pair('吹炎','吓退')
})
scenario('二　释放回合遇到风隐。为避免风隐方提前力竭，本例增加其物防 100%。',()=>{
 front(1).def=1;pair('吹炎','聚能');pair('吹炎','风隐')
})
scenario('三　四层星陨，幻系多维击打保留印记，再用抓挠引爆',()=>{
 pair('超维投射','聚能');pair('多维击打','聚能');pair('抓挠','聚能')
})
scenario('四　飞箭巧变，使用一次后恢复',()=>{
 front(0).m[0]='飞箭';pair('飞箭','聚能');pair(front(0).m[0],'聚能')
})
