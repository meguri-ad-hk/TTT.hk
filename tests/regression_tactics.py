from playwright.sync_api import sync_playwright
from browser_harness import s
from pathlib import Path
import json
report={'build':'0.63','mode':'Native module browser harness, actual UI controls','errors':[],'checks':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=20000);page.wait_for_function('window.qa&&TTTUS52.state().player===100');page.clock.install()
 def advance():
  for _ in range(40):
   if page.evaluate('!qa.runtime.busy&&!qa.runtime.entering44'):return
   page.clock.run_for(500)
  raise AssertionError('not ready')
 for kind in ['serve','response']:
  page.evaluate('void TTTUS52.start(1)' if kind=='serve' else 'void TTTUS52.start(0)');advance();page.evaluate('document.getElementById("tacticalOpen").click()')
  if kind=='serve':page.evaluate('document.querySelector("#tacMoves [data-v=backhand]").click();document.querySelector("#tacSpin [data-v=側下旋]").click();document.querySelector("#tacMod [data-v=strong]").click();')
  else:page.evaluate('document.querySelector("#tacMoves button:first-child").click();document.querySelector("#tacMod [data-v=spin]")?.click();')
  for w,h in [(390,844),(375,667),(320,568),(1440,900)]:
   page.set_viewport_size({'width':w,'height':h});page.clock.run_for(300)
   x=page.evaluate('''()=>{let p=document.querySelector('#tacticalPanel'),r=p.getBoundingClientRect(),e=document.querySelector('#tacExecute').getBoundingClientRect();return {viewport:[innerWidth,innerHeight],document:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],panel:[p.clientHeight,p.scrollHeight],execute:e.bottom,metrics:document.querySelector('#tacMetrics').innerText,forecast:document.querySelector('#tacWarning').innerText}}''');x['kind']=kind;report['checks'].append(x)
   assert x['viewport']==x['document'],x
   assert 'PWR' in x['metrics'] and '兩板' in x['forecast'],x
   if w>=375:assert x['panel'][1]<=x['panel'][0]+1 and x['execute']<=h+1,x
   if w==390:page.screenshot(path=f'/mnt/data/TTT_v063r1_lab_{kind}_QA.png')
 assert not report['errors'],report
 b.close()
Path('qa63_tactics.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True)
