from playwright.sync_api import sync_playwright
from pathlib import Path
import re,json,base64
root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/'assets/manifest.json').read_text())
media={ './'+x['path']:'data:'+x['mime']+';base64,'+base64.b64encode((root/x['path']).read_bytes()).decode() for x in manifest['media']}
pattern=re.compile('|'.join(re.escape(k) for k in sorted(media,key=len,reverse=True)))
def replace(s):return pattern.sub(lambda m:media[m[0]],s)
au={ './'+x['path']:base64.b64encode((root/x['path']).read_bytes()).decode() for x in manifest['audio_files']}
shim='<script>const fakeStore={};Object.defineProperty(window,"localStorage",{value:{getItem:k=>fakeStore[k]??null,setItem:(k,v)=>fakeStore[k]=String(v)}});const testAudioFiles='+json.dumps(au)+';window.fetch=async p=>{const raw=atob(testAudioFiles[p]);return {ok:true,arrayBuffer:async()=>Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer}};</script>'
mods={}
for f in (root/'js').glob('*.js'):
 s=replace(f.read_text());s=re.sub(r"'\./([\w-]+\.js)\?v=062r1'",lambda m:"'ttt/"+m[1]+"'",s)
 mods['ttt/'+f.name]='data:text/javascript;base64,'+base64.b64encode(s.encode()).decode()
s=(root/'index.html').read_text();s=re.sub(r'<link rel="stylesheet" href="\./css/([^"?]+)\?v=062r1">',lambda m:'<style>'+replace((root/'css'/m[1]).read_text())+'</style>',s)
s=s.replace('<script type="module" src="./js/campaign-bootstrap.js?v=062r1"></script>',shim+'<script type="importmap">'+json.dumps({'imports':mods})+'</script><script type="module">import "ttt/campaign-bootstrap.js";import {runtime} from "ttt/state.js";import * as events from "ttt/event-director.js";import * as cine from "ttt/cinematic.js";window.qa={runtime,events,cine};</script>')
if __name__=='__main__':
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
  page.on('pageerror',lambda e:print('ERROR',str(e)[:1000],flush=True));page.on('console',lambda m:print('CONSOLE',m.type,m.text[:500],flush=True) if m.type=='error' else None)
  page.set_content(s,wait_until='load',timeout=20000)
  page.wait_for_function('window.TTTUS52 && TTTUS52.state().player===100',timeout=10000)
  print('BOOT',page.evaluate('TTTUS52.state()'),flush=True)
  page.screenshot(path='TTT_v061_boot.png')
  b.close()
