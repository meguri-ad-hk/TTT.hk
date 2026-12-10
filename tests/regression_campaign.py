from playwright.sync_api import sync_playwright
from campaign_harness import s
import json
from pathlib import Path
report={'mode':'Chromium 390x844, exact modules/assets via import map, mock storage, forced score boundary tests','errors':[],'checks':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=20000);page.wait_for_function("window.qa&&document.documentElement.dataset.tttReady==='true'",timeout=20000);e=page.evaluate
 def check(name,expr):
  assert e(expr),name;report['checks'].append(name);print(name,flush=True)
 check('boot and locked stages',"document.querySelector('[data-stage=\"1\"]').disabled&&document.querySelector('[data-stage=\"2\"]').disabled")
 page.screenshot(path='/mnt/data/TTT_Beta02_map.png');page.locator('[data-stage="0"]').click();page.screenshot(path='/mnt/data/TTT_Beta02_brief.png');page.select_option('#betaSpeed','quick');page.locator('#betaStart').click();page.wait_for_function('!qa.runtime.busy');page.screenshot(path='/mnt/data/TTT_Beta02_battle.png');page.clock.install()
 def until(expr,limit=30000):
  for _ in range(limit//250):
   if e(expr):return
   if e("!document.getElementById('nagiContinue46').hidden&&TTTAudit53.active()?.kind==='match-narrative'"):e("document.getElementById('nagiContinue46').click()")
   page.clock.run_for(250)
  raise AssertionError(expr+str(e('qa.runtime.st')))
 check('stage 1 configuration',"qa.runtime.st.target===5&&!qa.runtime.boss52&&!qa.runtime.showcase44&&document.querySelectorAll('.person .name')[1].textContent==='TAKU'")
 e("document.querySelector('#cards button:not(:disabled)').click()")
 until('!qa.runtime.busy||qa.runtime.st.over',40000);check('actual skill processed','qa.runtime.st.attempts>0||qa.runtime.st.points>0')
 def finish(win):
  e(f"qa.runtime.st.p={('qa.runtime.st.target-1' if win else '0')};qa.runtime.st.o={('0' if win else 'qa.runtime.st.target-1')};qa.runtime.scoredSerial54=-1;void qa.events.point({str(win).lower()},qa.runtime.token,qa.runtime.pointSerial54)")
  until("document.getElementById('result').classList.contains('on')",60000)
 finish(False);check('loss no unlock',"JSON.parse(localStorage.getItem('ttt.ssp.beta01.v1')).cleared.length===0");e("document.getElementById('again').click()");until('!qa.runtime.busy');check('retry score reset','qa.runtime.st.p===0&&qa.runtime.st.o===0')
 for i,name,target in [(0,'TAKU',5),(1,'MAY',5),(2,'BO',7)]:
  check(f'stage {i+1} target/name',f"qa.runtime.st.target==={target}&&document.querySelectorAll('.person .name')[1].textContent==='{name}'&&!qa.runtime.boss52")
  finish(True);check(f'stage {i+1} persisted and unlocked',f"JSON.parse(localStorage.getItem('ttt.ssp.beta01.v1')).cleared.length==={i+1}")
  if i==0:page.screenshot(path='/mnt/data/TTT_Beta02_result.png')
  e("document.getElementById('again').click()")
  if i<2:e("document.getElementById('betaStart').click()");until('!qa.runtime.busy')
 check('campaign complete',"document.querySelector('.betaEnd')!==null&&[...document.querySelectorAll('[data-stage]')].every(b=>!b.disabled)");check('four match records',"JSON.parse(localStorage.getItem('ttt.ssp.beta01.v1')).matches.length===4")
 assert not report['errors'],report['errors'];b.close()
Path('docs/campaign-qa.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True)
