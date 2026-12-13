from pathlib import Path
import json, re, hashlib
root=Path(__file__).resolve().parents[1]
r=json.loads((root/'config/asset-registry.json').read_text());fail=[]
for f,info in r['assets'].items():
 p=root/f
 if not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest()!=info['sha256']:fail.append(f)
for p in [root/'index.html',*root.glob('js/*.js'),*root.glob('css/*.css')]:
 s=p.read_text()
 if re.search(r'data:[^;\s]+;base64,',s):fail.append('embedded: '+p.name)
 for a in re.findall(r'assets/[A-Za-z0-9_./-]+\.(?:webp|png|svg|wav|m4a)',s):
  if not (root/a).is_file():fail.append('missing: '+a)
for a in re.findall(r'(?:src|href)="((?:js|css)/[^?" ]+)',(root/'index.html').read_text()):
 if not (root/a).is_file():fail.append('missing: '+a)
print(json.dumps({'assets':len(r['assets']),'issues':fail},ensure_ascii=False));raise SystemExit(bool(fail))
