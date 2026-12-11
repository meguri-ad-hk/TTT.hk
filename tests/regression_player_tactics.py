from pathlib import Path
import json,os,threading,functools,http.server
from playwright.sync_api import sync_playwright
from campaign_harness import s as player_html
from browser_harness import s as lab_html
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
report={'mode':'Chromium mobile; import-map harness; mock storage','checks':[],'errors':[],'failed_requests':[]}
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  page.on('pageerror',lambda e:report['errors'].append(str(e)));page.on('requestfailed',lambda r:report['failed_requests'].append(r.url));page.on('response',lambda r:report['failed_requests'].append(f'{r.status}: {r.url}') if r.status>=400 and not r.url.endswith('favicon.ico') else None)
  page.set_content(player_html,wait_until='load',timeout=20000);page.wait_for_function("document.documentElement.dataset.tttReady==='true'",timeout=15000)
  def check(name,expr):
   assert page.evaluate(expr),name;report['checks'].append(name)
  check('player boot',"TTT_BUILD.version==='0.63'&&TTT_BUILD.revision==='063r1'&&!document.querySelector('[data-stage=\"0\"]').disabled")
  page.locator('[data-stage="0"]').click();page.on('dialog',lambda d:d.accept());page.get_by_text('略過開場',exact=True).click();page.wait_for_function("document.querySelector('#betaOverlay').hidden&&!document.querySelector('#tacticalOpen').disabled",timeout=15000)
  check('story-to-battle',"document.querySelectorAll('.person .name')[1].textContent==='TAKU'")
  page.locator('#tacticalOpen').click();check('v063 tactical forecast in player mode',"document.querySelector('#tacWarning').innerText.includes('兩板')&&document.querySelector('#tacMetrics').innerText.includes('REC')")
  page.screenshot(path='/mnt/data/TTT_v063r1_player_tactics.png');page.locator('#tacticalClose').click()
  page=browser.new_page(viewport={'width':390,'height':844});page.on('pageerror',lambda e:report['errors'].append(str(e)));page.set_content(lab_html,wait_until='load',timeout=20000);page.wait_for_function("document.documentElement.dataset.tttReady==='true'",timeout=15000);check('lab boot',"TTT_BUILD.version==='0.63'&&!document.querySelector('#betaOverlay')")
  assert not report['errors'] and not report['failed_requests'],report
  browser.close()
finally:
 server.shutdown();server.server_close();(root/'docs/native-http-qa.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(report,flush=True)
