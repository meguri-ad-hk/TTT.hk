from pathlib import Path
import json,hashlib,sys
root=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parent.parent/'gameplay')
m=json.loads((Path(__file__).resolve().parent/'release-lock.json').read_text())
errors=[]
for name,h in m.items():
 p=root/name
 if not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest()!=h:errors.append(name)
print('Mismatches:',errors,'; expected files:',len(m));sys.exit(bool(errors))
