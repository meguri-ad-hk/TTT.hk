from playwright.sync_api import sync_playwright
from browser_harness import s
from pathlib import Path
import json
report={'mode':'Chromium virtual time; deterministic seeded RNG; actual skill clicks and normal match mode','errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=20000);page.wait_for_function('window.qa&&TTTUS52.state().player===100');page.clock.install()
 e=page.evaluate
 def tick():page.clock.run_for(500)
 def until(expr,limit=40000):
  for i in range(limit//500):
   if e(expr):return
   tick()
  raise AssertionError(expr+str(e('qa.runtime.st')))
 # Custom serve and tactical controls, both venue assets and 5/11-point target settings.
 e("TTTStageEnvironment.select('championship');qa.events.reset('chance')");until('!qa.runtime.busy');assert e('qa.runtime.st.target===11');report['championship']=e("document.getElementById('stage').dataset.venue")
 e("TTTStageEnvironment.select('community');void TTTUS52.start(1)");until('!qa.runtime.busy&&!qa.runtime.entering44');e("document.getElementById('tacticalOpen').click()");assert e("!document.getElementById('tacticalPanel').hidden");e("document.querySelector('#tacOptions [data-v=reverse]').click();document.querySelector('#tacOptions [data-v=上旋]').click();document.querySelector('#tacOptions [data-v=strong]').click();document.querySelector('#tacOptions [data-v=fast]').click();document.querySelector('#tacOptions button').click()");report['custom_serve']=e("({choice:qa.runtime.tacChoice,metrics:document.getElementById('tacMetrics').innerText})");e("Math.random=()=>.1;document.getElementById('tacExecute').click()");until("document.getElementById('done43').classList.contains('on')");report['custom_serve']['completed']=True
 # Normal match: seeded RNG, use highest forecast direct-point option, one actual full match.
 e("Math.random=(()=>{let x=20261210;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}})();document.getElementById('mode').value='quick';document.getElementById('normal44').click();TTTAudit53.clear()")
 decisions=0
 for j in range(800):
  if e("!document.getElementById('nagiContinue46').hidden&&TTTAudit53.active()?.kind==='match-narrative'"):e("document.getElementById('nagiContinue46').click()")
  if e("document.getElementById('result').classList.contains('on')"):break
  if e('!qa.runtime.busy&&!qa.runtime.st.over&&!TTTAudit53.active()'):
   e("let arr=[...document.querySelectorAll('#cards button:not(:disabled)')];arr.sort((a,b)=>TTTUS52.preview(+b.dataset.i).point-TTTUS52.preview(+a.dataset.i).point);arr[0]?.click()")
   decisions+=1
  tick()
 else:raise AssertionError('match not completed')
 page.clock.run_for(2200)
 rec=e("({p:qa.runtime.st.p,o:qa.runtime.st.o,target:qa.runtime.st.target,points:qa.runtime.st.points,attempts:qa.runtime.st.attempts,over:qa.runtime.st.over,judges:TTTAudit53.trace().filter(x=>x.kind==='judge'&&x.event==='end').length,result:document.getElementById('resultTitle').textContent})");assert rec['over'] and max(rec['p'],rec['o'])>=5 and abs(rec['p']-rec['o'])>=2 and rec['judges']==rec['points'];report['normal_match']=rec;report['normal_match']['decisions']=decisions
 # Reentrant scoring for an already awarded point (current serial) is idempotent.
 e("void qa.events.point(true,qa.runtime.token,qa.runtime.pointSerial54)");tick();assert e('qa.runtime.st.p')==rec['p'] and e('qa.runtime.st.o')==rec['o'];report['duplicate_final_point']=True
 assert not report['errors'],report['errors'];Path('qa64_match.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True);b.close()
