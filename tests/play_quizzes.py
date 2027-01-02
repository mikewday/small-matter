# Plays every "Guess first" quiz the way a person does: real taps, real drags on the canvas and the heat slider. Nothing is set behind the scenes, and nothing is guessed from the words on a card:
# each quiz has its own list of moves. usage: play.py [width height] [quiz keys...]
import sys,pathlib,tempfile
from playwright.sync_api import sync_playwright
OUT=tempfile.mkdtemp();print('screenshots in',OUT);a=sys.argv[1:];W,H=(int(a.pop(0)),int(a.pop(0))) if a and a[0].isdigit() else (395,755);only=a
def slide(g,T):
  b=g.locator('#temp').bounding_box();v=lambda:g.evaluate("SM.tT");y=b['y']+b['height']/2;lo,hi=b['x']+1,b['x']+b['width']-1
  x=lo+(hi-lo)*g.evaluate("(+temp.value-temp.min)/(temp.max-temp.min)");g.mouse.move(x,y);g.mouse.down()
  for _ in range(18):
    m=(lo+hi)/2;g.mouse.move(m,y,steps=3)
    if abs(v()-T)<=max(3,T*.05): break
    lo,hi=(m,hi) if v()<T else (lo,m)
  g.mouse.up();return v()
def drag_h(g):
  W,H=g.viewport_size['width'],g.viewport_size['height'];p=[q for q in g.evaluate("SM.benchAt()") if 0<q[1]<W and 0<q[2]<H];h=[q for q in p if q[0]=='H' and q[3]==1][0];o=[q for q in p if q[0]=='O'][0]
  g.mouse.move(h[1],h[2]);g.mouse.down();g.mouse.move((h[1]+o[1])/2,(h[2]+o[2])/2,steps=12);g.mouse.move(o[1]+12,o[2]-14,steps=14);g.wait_for_timeout(300);g.mouse.up()
def spark(g):
  g.click('#spB');g.wait_for_timeout(300);b=g.locator('#cv').bounding_box();g.mouse.click(b['x']+b['width']/2,b['y']+b['height']*.33)
MOVE={'seats':drag_h,'mix':lambda g:0,'burn':spark,'loose':lambda g:0,'boil':lambda g:slide(g,110),'freeze':lambda g:slide(g,-12),'split':lambda g:slide(g,3000),'oil':lambda g:g.click('#qA .main'),'ever':lambda g:slide(g,80),'stove':spark,'plasma':lambda g:g.click('#qA .main')}
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1.5).new_page();g.on('pageerror',lambda e:print('ERR',e));g.add_init_script("localStorage.setItem('sm-fresh','1')");g.goto('file://'+str(pathlib.Path(__file__).resolve().parent.parent/'index.html'));g.wait_for_timeout(600);bad=0
  for i,(k,r) in enumerate(g.evaluate("TRY.Q.map(q=>[q.k,q.r])")):
    if only and k not in only: continue
    shot=lambda s:g.screenshot(path=f'{OUT}/{i:02d}{s}.png')
    g.click('#tryB');g.wait_for_timeout(200);g.locator('#qL button').nth(i).click();g.wait_for_timeout(1600);shot('a')
    g.locator('#qA button',has_text=g.evaluate("i=>TRY.Q[i].a[TRY.Q[i].r]",i)).first.click();g.wait_for_timeout(700);MOVE[k](g);t=0;said=[];sparks=1
    while t<75:
      g.wait_for_timeout(500);t+=.5;s=g.inner_text('#qT')
      if s and s not in said: said.append(s)
      if 'died out' in s and sparks<4: sparks+=1;spark(g)
      if t==4: shot('b')
      if g.evaluate("!!(SM.watch&&SM.watch.loop>0)"): g.click('#wX')
      if 'See the answer' in g.inner_text('#qA'): break
    shot('c');ok='See the answer' in g.inner_text('#qA')
    if ok: g.click('#qA .main');g.wait_for_timeout(900);shot('d');ok=g.inner_text('#qN')=='You got it!'
    bad+=not ok;print('OK  ' if ok else 'FAIL',k,t,'s',said[:5],g.evaluate("SM.tT"));g.click('#qX')
  print('failed:',bad)
