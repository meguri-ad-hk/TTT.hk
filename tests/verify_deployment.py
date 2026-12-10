from pathlib import Path
import json,re,hashlib,subprocess,threading,functools,urllib.request,http.server,collections
r=Path(__file__).resolve().parents[1]
manifest=json.loads((r/'assets/manifest.json').read_text())
media=manifest['media']+manifest['audio_files']
for x in media:
 assert hashlib.sha256((r/x['path']).read_bytes()).hexdigest()==x['sha256'],x['path']
modules={p.name:p for p in (r/'js').glob('*.js')}; graph={}
for n,p in modules.items():
 s=p.read_text(); graph[n]=sorted(set(re.findall(r"from\s*['\"]\./([\w-]+\.js)\?v=062r1['\"]",s)))
 assert all(x in modules for x in graph[n]),(n,graph[n])
 subprocess.run(['node','--input-type=module','--check'],input=s,text=True,check=True,capture_output=True)
seen=set(); stack=set()
def visit(n):
 assert n not in stack,('cycle',n)
 if n in seen:return
 stack.add(n)
 for d in graph[n]:visit(d)
 stack.remove(n);seen.add(n)
for n in graph:visit(n)
html=(r/'index.html').read_text(); assert 'type="module" src="./js/campaign-bootstrap.js?v=062r1"' in html
assert len(re.findall(r'<script\b',html))==1
ids=re.findall(r'\bid="([^"]+)"',html);assert len(ids)==len(set(ids))
# Resolve CSS and JS asset strings against their real paths.
for p in [r/'index.html',r/'lab.html',*modules.values(),*(r/'css').glob('*.css')]:
 for a in re.findall(r'(?:\./|\.\./)?assets/[\w./-]+\.(?:png|jpg|jpeg|webp|gif|mp4|wav|svg)',p.read_text()):
  assert (r/a[a.index('assets/'):]).is_file(),(str(p),a)
asset_paths={p.relative_to(r).as_posix() for p in (r/'assets').rglob('*') if p.is_file() and p.name!='manifest.json'}
manifest_paths={x['path'] for x in media}
references=set()
for p in [r/'index.html',r/'lab.html',*modules.values(),*(r/'css').glob('*.css')]:
 for a in re.findall(r'(?:\./|\.\./)?assets/[\w./-]+\.(?:png|jpg|jpeg|webp|gif|mp4|wav|svg)',p.read_text()):references.add(a[a.index('assets/'):])
assert asset_paths==manifest_paths==references,{'unregistered':sorted(asset_paths-manifest_paths),'unreferenced':sorted(asset_paths-references),'missing':sorted(references-asset_paths)}
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(r.parent)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
from urllib.parse import quote
base=f'http://127.0.0.1:{srv.server_port}/{quote(r.name)}/'
files=[p for p in r.rglob('*') if p.is_file() and '__pycache__' not in p.parts];
try:
 for p in files:
  url=base+quote(p.relative_to(r).as_posix())+('?v=062r1' if p.suffix in ['.js','.css'] else '')
  with urllib.request.urlopen(url,timeout=5) as resp:assert resp.read()==p.read_bytes(),p
 with urllib.request.urlopen(base,timeout=5) as resp:assert resp.read()==(r/'index.html').read_bytes()
finally:srv.shutdown();srv.server_close()
print(json.dumps({'modules':len(modules),'dependency_graph':graph,'cycles':0,'media_hashes_verified':len(media),'http_files_verified':len(files),'nested_root_index':True,'unique_dom_ids':len(ids),'node_syntax':'pass','orphan_assets':0,'asset_reference_count':len(references)},indent=2))
