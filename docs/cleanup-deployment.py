#!/usr/bin/env python3
"""Remove only known retired v0.61 paths after installing v0.62 or v0.63 in a Git working tree.
Dry-run by default. --apply stages tracked deletions; does not commit or push.
"""
import argparse, hashlib, json, subprocess
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--apply',action='store_true');args=p.parse_args()
root=Path(__file__).resolve().parents[1]
def git(*a):return subprocess.run(['git','-C',str(root),*a],check=True,text=True,capture_output=True).stdout
if Path(git('rev-parse','--show-toplevel').strip()).resolve()!=root:raise SystemExit('Run from a checkout with v0.62/v0.63 contents at the Git repository root.')
manifest=json.loads((root/'assets/manifest.json').read_text());cleanup=json.loads((root/'docs/asset-cleanup.json').read_text())
version=manifest['version'];suffix={'0.62':'062','0.63':'063'}.get(version)
if not suffix or f'bootstrap.js?v={suffix}' not in (root/'index.html').read_text():raise SystemExit('Expected v0.62 or v0.63 package is not installed.')
active={x['path'] for x in manifest['media']+manifest['audio_files']}
for x in manifest['media']+manifest['audio_files']:
 f=root/x['path']
 if not f.is_file() or hashlib.sha256(f.read_bytes()).hexdigest()!=x['sha256']:raise SystemExit('Active asset missing or altered: '+x['path'])
tracked=set(git('ls-files','-z').split('\0')); targets=cleanup['delete_after_upload']
if set(targets)&active:raise SystemExit('Cleanup would remove an active asset.')
for f in targets:
 if not (f.startswith('assets/') or f=='css/refinements.css') or '..' in Path(f).parts:raise SystemExit('Unsafe path: '+f)
remove=[f for f in targets if f in tracked]
print(f'{len(remove)} tracked retired paths; {len(targets)-len(remove)} already absent or not tracked.')
for f in remove:print(f)
if args.apply and remove:
 # git rm without --force preserves the standard Git protection for modified files.
 result=subprocess.run(['git','-C',str(root),'rm','--',*remove],text=True)
 if result.returncode:raise SystemExit(result.returncode)
 print('Retired deletions staged. Review git status, then commit and push yourself.')
elif not args.apply:print('Dry run only. Use --apply to stage these deletions.')
