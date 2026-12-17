from playwright.sync_api import sync_playwright
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / 'index.html'
SHOTS = Path(__file__).resolve().parent / 'artifacts'
SHOTS.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport={'width':1250,'height':1210});errors=[];p.on('pageerror',lambda e:errors.append(e));p.set_default_timeout(4000)
 p.context.set_offline(True)
 p.goto(GAME.as_uri())
 def click(s):p.get_by_text(s,exact=True).first.click()
 def dimensions():
  return p.evaluate("""()=>Array.from(document.querySelectorAll('header button,#home .mode-card,#setup button,#controls button,.meter,.bench button,.conditions,.round,#ribbon button')).filter(x=>{let b=x.getBoundingClientRect();return b.width&&(b.bottom>innerHeight+1||b.top<0||b.left<0||b.right>innerWidth+1||x.scrollHeight>x.clientHeight+2)}).map(x=>x.innerText)""")
 def choose_mode(label):
  if p.evaluate("document.body.classList.contains('preparing')"):click('更换模式')
  click(label)

 for w,h in [(1366,768),(390,844),(844,390)]:
  p.set_viewport_size({'width':w,'height':h})
  print('home',w,dimensions(),errors)
  choose_mode('PvE 人机')
  print(w,dimensions(),errors)
  p.screenshot(path=str(SHOTS/('prep23'+str(w)+'.png')))
  click('开始对战')
  p.evaluate("Object.assign(front(0),{atk:.4,magic:.2,burn:4,freeze:3,lock:2,poison:1,drain:.1});front(1).speed=-30;mark(G.s[1],'湿润',3);board()")
  p.locator('.h1 .signal').first.hover()
  print(dimensions(),errors)
  p.screenshot(path=str(SHOTS/('fight23'+str(w)+'.png')))
  click('备战')
 p.set_viewport_size({'width':1366,'height':768})
 p.locator('.teamhead button').first.click()
 p.screenshot(path=str(SHOTS/'edit23.png'))
 t=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 t.context.set_offline(True)
 t.goto(GAME.as_uri())
 t.get_by_text('PvE 人机',exact=True).tap()
 t.get_by_text('开始对战',exact=True).tap()
 t.evaluate('front(0).burn=3;board()')
 tag=t.locator('.signal[aria-label="灼烧 3"]')
 tag.tap()
 assert t.is_visible('#hint23') and '2%' in t.inner_text('#hint23')
 t.locator('.round').tap()
 assert not t.is_visible('#hint23')
 print('touch OK')
 b.close()
