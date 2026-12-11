from playwright.sync_api import sync_playwright
from campaign_harness import s
import json
from pathlib import Path
report={'mode':'Chromium mobile 390x844; import map, mock storage; forced score boundaries','checks':[],'errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=30000);page.wait_for_function("window.qa&&document.documentElement.dataset.tttReady==='true'",timeout=20000);e=page.evaluate
 def check(n,ex):
  assert e(ex),n;report['checks'].append(n);print(n,flush=True)
 def snap(n):page.screenshot(path=f'/mnt/data/TTT_v063r1_{n}.png')
 def click(sel):page.locator(sel).click(timeout=5000)
 check('only first stage open',"!document.querySelector('[data-stage=\"0\"]').disabled&&document.querySelector('[data-stage=\"1\"]').disabled");snap('map');click('[data-stage="0"]');check('story opened',"document.querySelector('.storySpeaker').textContent==='Haru'");snap('arrival');click('.storyAdvance');check('next dialogue',"document.querySelector('.storySpeaker').textContent==='Nagi'");click('.storyNav button:first-child');check('previous dialogue',"document.querySelector('.storySpeaker').textContent==='Haru'");click('.storyAdvance');click('.storyHeader button:last-child');check('history',"document.querySelector('.storyHistory').textContent.includes('練習前')");click('.storyHistory button');click('.storyAdvance');snap('encounter');
 for i in range(20):
  if not e("!!document.querySelector('.storyAdvance')&&!document.getElementById('betaOverlay').hidden"):break
  if e("document.querySelector('.storyLine')?.textContent.includes('慢慢扭')"):snap('detail')
  click('.storyAdvance')
 page.wait_for_function('!qa.runtime.busy',timeout=20000);check('story to battle',"document.getElementById('betaOverlay').hidden&&qa.runtime.st.target===5&&document.querySelectorAll('.person .name')[1].textContent==='TAKU'");snap('battle');page.clock.install()
 def until(expr,limit=30000):
  for _ in range(limit//250):
   if e(expr):return
   if e("!document.getElementById('nagiContinue46').hidden&&TTTAudit53.active()?.kind==='match-narrative'"):e("document.getElementById('nagiContinue46').click()")
   page.clock.run_for(250)
  raise AssertionError(expr+str(e('qa.runtime.st')))
 e("document.querySelector('#cards button:not(:disabled)').click()");until('!qa.runtime.busy||qa.runtime.st.over',40000);check('actual skill processed','qa.runtime.st.attempts>0||qa.runtime.st.points>0')
 def finish(win):
  e(f"qa.runtime.st.p={('qa.runtime.st.target-1' if win else '0')};qa.runtime.st.o={('0' if win else 'qa.runtime.st.target-1')};qa.runtime.scoredSerial54=-1;void qa.events.point({str(win).lower()},qa.runtime.token,qa.runtime.pointSerial54)");until("document.getElementById('result').classList.contains('on')",60000)
 finish(False);check('loss recorded no clear',"JSON.parse(localStorage.getItem('ttt.ssp.trial01.v1')).cleared.length===0");e("document.getElementById('again').click()");check('loss story',"document.querySelector('.storyLine').textContent.includes('還沒')");snap('loss');
 for _ in range(3):e("document.querySelector('.storyAdvance').click()")
 check('retry choice',"document.querySelector('.storyPrimary').textContent==='再戰'");e("document.querySelector('.storyPrimary').click()");until('!qa.runtime.busy');check('retry reset','qa.runtime.st.p===0&&qa.runtime.st.o===0');finish(True);check('win stored',"JSON.parse(localStorage.getItem('ttt.ssp.trial01.v1')).cleared.includes('ssp01')");e("document.getElementById('again').click()");check('win story',"document.querySelector('.storySpeaker').textContent==='阿拓'");snap('win');
 for _ in range(4):e("document.querySelector('.storyAdvance').click()")
 check('discovery card',"document.querySelector('.storyDialogue.discovery h2').textContent.includes('鴨寮街')");snap('discovery');e("document.querySelector('.storyPrimary').click()");check('back to map, discovery saved',"document.querySelector('.betaEnd')&&JSON.parse(localStorage.getItem('ttt.ssp.trial01.v1')).discoveries.length===1");e("document.querySelector('#betaReport').click()");e("let x=document.querySelector('[data-question=\"0\"]');x.value='4';x.dispatchEvent(new Event('change'))");check('survey saves',"JSON.parse(localStorage.getItem('ttt.ssp.trial01.v1')).trialAnswers['0']==='4'");snap('survey');assert not report['errors'],report['errors'];b.close()
Path('docs/trial-qa-v063r1.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True)
