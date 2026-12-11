from pathlib import Path
import json,re
r=Path(__file__).resolve().parents[1];s=(r/'js/story-data.js').read_text();a=json.loads(s.split('export const storyAssets=')[1].split(';\n')[0]);stories=json.loads(s.split('export const stories=')[1].strip().rstrip(';'));chars=(r/'js/story-characters.js').read_text();results=[]
for k,v in stories.items():
 nodes={n['id']:n for n in v['scenes']};assert len(nodes)==len(v['scenes']);assert v['entry'] in nodes;seen=set();stack=[v['entry']]
 while stack:
  id=stack.pop()
  if id in seen:continue
  seen.add(id);n=nodes[id];kind=n['type'];edges=[]
  if kind=='dialogue':
   assert n['lines'];assert n['background'] in a
   for line in n['lines']:assert line['characterAsset'] in chars and line['text'] and line['speaker']
   edges=[n['next']]
  elif kind=='battle':edges=[n['onWin'],n['onLose']];assert n['stageId']==k
  elif kind=='choice':edges=[x['next'] for x in n['options']]
  elif kind=='discovery':assert n['asset'] in a and n['source'].startswith('https://');edges=[n['next']]
  elif kind!='exit':raise AssertionError(kind)
  assert all(x in nodes for x in edges);stack.extend(edges)
 assert seen==set(nodes);assert all((r/p.removeprefix('./')).is_file() for p in a.values());results.append({'stage':k,'reachable_nodes':len(seen),'status':'pass'})
print(json.dumps(results,ensure_ascii=False,indent=2))
