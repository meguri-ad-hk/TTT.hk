import sys,time,json,traceback,os
from pathlib import Path
from playwright.sync_api import sync_playwright
from browser_harness import s,root
# Full fixture execution with virtual browser time, deterministic outcome RNG. Real clock test separately.
start=int(sys.argv[1]) if len(sys.argv)>1 else 0
end=int(sys.argv[2]) if len(sys.argv)>2 else 21
report={'build':'0.61','mode':'Chromium ES-module import-map, exact media bytes, virtual browser clock','fixtures':[],'errors':[]}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
 page.on('pageerror',lambda e:report['errors'].append(str(e)[:500]));page.on('console',lambda m:report['errors'].append(m.text[:500]) if m.type=='error' else None)
 page.set_content(s,wait_until='load',timeout=20000);page.wait_for_function('window.qa&&TTTUS52.state().player===100',timeout=10000)
 page.clock.install()
 def advance_until(expr,limit=35000):
  for t in range(0,limit,500):
   if page.evaluate(expr):return t
   page.clock.run_for(500)
  raise AssertionError('timeout '+expr+' state '+str(page.evaluate("({event:qa.runtime.event43,busy:qa.runtime.busy,scene:qa.runtime.st.scene,active:TTTAudit53.active(),trace:TTTAudit53.trace().slice(-4),result:document.getElementById('result').className})")))
 for i in range(start,end):
  try:
   page.evaluate('Math.random=()=>0.1;TTTAudit53.clear();');page.evaluate('(i)=>{void TTTUS52.start(i)}',i)
   advance_until(f'qa.runtime.event43==={i}&&!qa.runtime.entering44',5000)
   mapping={0:3,1:5,2:0,3:9,6:3,16:3,17:0,18:9,19:1,20:2}
   if i in mapping:
    advance_until('!qa.runtime.busy',5000)
    if i>=16:
     page.evaluate('document.getElementById("usBtn52").click()')
     assert page.evaluate('TTTUS52.state().armed'),i
    if i==20:page.evaluate('Math.random=()=>0.5')
    skill=mapping[i];assert page.evaluate(f'!!document.querySelector(\'#cards [data-i="{skill}"]:not([disabled])\')'),i
    page.evaluate(f'document.querySelector(\'#cards [data-i="{skill}"]\').click()')
   manual=i in [7,8,14,15,6]
   # Match point may end with team/result, or normal showcase if unsuccessful. Advance every frame; manually continue if present.
   for elapsed in range(0,45000,500):
    if page.evaluate("!document.getElementById('nagiContinue46').hidden&&TTTAudit53.active()?.kind==='match-narrative'"):
     page.evaluate("document.getElementById('nagiContinue46').click()")
    if page.evaluate("document.getElementById('done43').classList.contains('on')||document.getElementById('result').classList.contains('on')"):
     break
    page.clock.run_for(500)
   else:raise AssertionError('fixture did not reach terminal screen')
   # Allow settlement count to complete; ensure no second point or queued cut-in.
   if page.evaluate("document.getElementById('result').classList.contains('on')"):page.clock.run_for(2200)
   rec=page.evaluate('''()=>({event:qa.runtime.event43,point:[qa.runtime.st.p,qa.runtime.st.o],terminal:document.getElementById('result').classList.contains('on')?'result':'showcase-complete',trace:TTTAudit53.trace().filter(x=>x.event==='end').map(x=>({kind:x.kind,reason:x.reason,frames:x.frames})),us:TTTUS52.state(),layout:[innerWidth,innerHeight,document.documentElement.scrollWidth,document.documentElement.scrollHeight]})''')
   assert all(x['reason'] in ['complete','continue'] for x in rec['trace']),rec
   assert rec['layout'][:2]==rec['layout'][2:],rec['layout']
   if i in [4,5,7,8,6]:assert any(x['kind']=='judge' for x in rec['trace']),rec
   if i in [16,17,18,19,20]:assert rec['us']['player']==0 and any(x['kind']=='us' for x in rec['trace']),rec
   if i==20:assert rec['us']['enemy']==0 and sum(x['kind']=='us' for x in rec['trace'])==2,rec
   rec['pass']=True;report['fixtures'].append(rec);print('PASS',i+1,rec['terminal'],[x['kind'] for x in rec['trace']],flush=True)
  except Exception as e:
   rec={'event':i,'pass':False,'error':str(e)[:800],'runtime_errors':report['errors'][:],'debug':page.evaluate("({state:qa.runtime.st,active:TTTAudit53.active(),trace:TTTAudit53.trace().slice(-12),complete:qa.runtime.complete44})")};report['fixtures'].append(rec);print('FAIL',i+1,str(e)[:600],flush=True)
  Path(f'qa61_{start}_{end}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
 b.close()
print('DONE',sum(x['pass'] for x in report['fixtures']),len(report['fixtures']),report['errors'],flush=True)
