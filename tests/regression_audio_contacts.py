from playwright.sync_api import sync_playwright
from browser_harness import s
from pathlib import Path
import json
report={'build':'0.64','mode':'browser actual flight path and original/prototype audio bytes','checks':{},'errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.set_content(s,wait_until='load',timeout=20000);page.wait_for_function('window.qa&&TTTUS52.state().player===100');page.clock.install()
 page.evaluate('void TTTUS52.start(1)')
 for _ in range(40):
  if page.evaluate('!qa.runtime.busy&&!qa.runtime.entering44'):break
  page.clock.run_for(500)
 page.locator('#tacticalOpen').click();page.locator('#tacticalClose').click();page.evaluate("document.getElementById('mode').value='quick'")
 for kind in ['continue','net','out']:
  before=page.evaluate('TTTAssets51.audioCounts()');page.evaluate('''kind=>{window.flightDone=false;let m=TTTUS52.preview(5);qa.events.shot(5,false,qa.runtime.token,m,{fail:kind!=='continue',win:false,kind}).then(()=>window.flightDone=true);}''',kind)
  for _ in range(40):
   if page.evaluate('window.flightDone'):break
   page.clock.run_for(200)
  assert page.evaluate('window.flightDone')
  after=page.evaluate('TTTAssets51.audioCounts()');delta={k:sum(v for n,v in after.items() if n.startswith(k+"_"))-sum(v for n,v in before.items() if n.startswith(k+"_")) for k in ['paddle_hit','table_bounce','net_touch']};report['checks'][kind]=delta
  assert delta=={'paddle_hit':1,'table_bounce':2 if kind=='continue' else 1,'net_touch':1 if kind=='net' else 0},delta
 assert not report['errors'],report
 b.close()
Path('qa64_audio_contacts.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True)
