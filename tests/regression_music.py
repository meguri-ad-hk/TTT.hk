from playwright.sync_api import sync_playwright
from browser_harness import s
from pathlib import Path
import json
report={'build':'0.64','checks':{},'errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)));page.set_content(s,wait_until='load',timeout=30000);page.wait_for_function('window.qa&&TTTUS52.state().player===100')
 page.locator('#usBtn52').click();page.wait_for_function('TTTBattleAudio.state().kind==="normal"&&!TTTBattleAudio.state().paused',timeout=10000)
 report['checks']['normal']=page.evaluate('TTTBattleAudio.state()');assert report['checks']['normal']['loop']
 page.locator('#cards [data-i="3"]').click();page.wait_for_function('TTTAudit53.active()?.ready');page.wait_for_function('TTTBattleAudio.state().volume===0.1');report['checks']['duck']=page.evaluate('TTTBattleAudio.state()')
 page.locator('#settingsBtn').click();page.wait_for_function('TTTBattleAudio.state().paused');report['checks']['pause']=page.evaluate('TTTBattleAudio.state()')
 page.locator('#close').click();page.wait_for_function('!TTTBattleAudio.state().paused');report['checks']['resume']=page.evaluate('TTTBattleAudio.state()')
 page.evaluate('void TTTUS52.start(20)');page.wait_for_function('!qa.runtime.entering44&&!qa.runtime.busy');page.wait_for_function('TTTBattleAudio.state().kind==="boss"&&!TTTBattleAudio.state().paused');report['checks']['boss']=page.evaluate('TTTBattleAudio.state()')
 page.locator('#settingsBtn').click();page.locator('#sound').click();page.locator('#close').click();page.wait_for_function('TTTBattleAudio.state().paused');report['checks']['mute']=page.evaluate('TTTBattleAudio.state()')
 assert not report['errors'];b.close()
Path('qa64_music.json').write_text(json.dumps(report,indent=2));print(json.dumps(report))
