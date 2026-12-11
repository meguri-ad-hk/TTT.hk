from playwright.sync_api import sync_playwright
from browser_harness import s
from pathlib import Path
import json
report={'build':'0.64','checks':[],'errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=30000);page.wait_for_function('window.qa&&TTTUS52.state().player===100');page.clock.install()
 def advance():
  for _ in range(80):
   if page.evaluate('!qa.runtime.busy&&!qa.runtime.entering44'):return
   page.clock.run_for(500)
  raise AssertionError('not ready')
 def click(sel):page.evaluate('(s)=>document.querySelector(s).click()',sel)
 for kind in ['serve','response']:
  page.evaluate('void TTTUS52.start(1)' if kind=='serve' else 'void TTTUS52.start(0)');advance();click('#tacticalOpen');assert page.locator('#tacticalPanel').is_visible()
  if kind=='serve':
   for v,expected in [('reverse',1),('側下旋',2),('strong',3),('fast',4),('0',4)]:
    click(f'#tacOptions [data-v="{v}"]');assert page.locator(f'#tacSteps [data-page="{expected}"]').get_attribute('aria-current')=='step';page.clock.run_for(180)
   assert page.evaluate('qa.runtime.tacChoice.tech==="reverse" && qa.runtime.tacChoice.mod==="strong"&&qa.runtime.tacChoice.place===0')
  else:
   for _ in range(3):click('#tacOptions button:not(:disabled)');page.clock.run_for(180)
  for w,h in [(390,844),(375,667),(320,568),(1440,900)]:
   page.set_viewport_size({'width':w,'height':h});page.clock.run_for(250);heights=[]
   for i in range(5 if kind=='serve' else 4):
    click(f'#tacSteps [data-page="{i}"]');page.clock.run_for(200)
    x=page.evaluate('''()=>{let p=document.querySelector('#tacticalPanel'),e=document.querySelector('#tacExecute').getBoundingClientRect(),o=document.querySelector('#tacOptions');return {viewport:[innerWidth,innerHeight],document:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],panel:[p.clientHeight,p.scrollHeight],execute:e.bottom,options:[o.clientHeight,o.scrollHeight],forecast:[...document.querySelectorAll('.tacForecastLabels b')].map(n=>parseInt(n.textContent)),loaded:[...o.querySelectorAll('img')].every(x=>x.complete&&x.naturalWidth>0),metrics:document.querySelector('#tacMetrics').innerText}}''');x.update(kind=kind,page=i);report['checks'].append(x);heights.append(x['panel'][0]);assert x['viewport']==x['document'] and sum(x['forecast'])==100 and x['loaded'] and x['execute']<=h+1 and x['panel'][1]<=x['panel'][0]+1 and x['options'][1]<=x['options'][0]+1,x
    if w==390 and i in (0,1):page.screenshot(path=f'/mnt/data/TTT_v064_{kind}_{i}_QA.png')
   assert len(set(heights))==1
  if kind=='serve':
   click('#tacSteps [data-page="1"]');click('#tacOptions [data-v="不轉"]');assert page.locator('#tacSteps [data-page="3"]').get_attribute('aria-current')=='step';click('#tacBack');assert page.locator('#tacSteps [data-page="1"]').get_attribute('aria-current')=='step'
  click('#tacMetrics button');assert page.locator('#tacDetail').is_visible();click('#tacDetailClose');click('#tacticalClose')
 assert not report['errors'],report
 b.close()
Path('qa64_tactics.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('PASS',len(report['checks']))
