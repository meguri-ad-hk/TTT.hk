/* Narrative presentation contract, Beta 2R. All tactical / reaction frames use one renderer. */
const NarrativePresentation=(()=>{
 const profiles={serve:['發球','tempo','focus',1],receive:['接發球','tempo','focus',1],chance:['機會球','opportunity','determined',2],counter:['反擊機會','opportunity','determined',2],pressure:['被動防守','pressure','strain',2],emergency:['極限救球','danger','strain',3],short:['短球','tempo','focus',1],save:['成功回球','success','save',2],beat:['突破防線','danger','shock',3],fault:['','danger','loss',2],continue:['準備接球','tempo','focus',1],defence:['防守壓力','pressure','strain',2]};
 const colors={tempo:'#a7d6f0',opportunity:'#ffd078',pressure:'#f2ad81',danger:'#fa8a98',success:'#9eecd4'};
 function apply(el,key,face,label){const p=profiles[key]||profiles.continue;const text=label||p[0];const tier=p[3]===1||!face?.src?1:p[3];el.classList.add('narrative31');el.dataset.narrative=key;el.dataset.energy=tier;el.dataset.narrativeTone=p[1];el.dataset.hasFace=String(tier>1);el.style.setProperty('--narrative-accent',colors[p[1]]);
 const frame=document.createElement('div');frame.className='narrative-frame';frame.dataset.tier=tier;frame.style.setProperty('--narrative-accent',colors[p[1]]);
 if(tier>1){const img=document.createElement('img');img.className='narrative-portrait';img.alt='';img.src=face.src;frame.append(img)}
 const title=document.createElement('strong');title.className='narrative-title';title.textContent=text;frame.append(title);if(tier>1)MangaType.paint(title,text);el.append(frame);return p;}
 function clear(el){if(!el)return;el.querySelectorAll('.narrative-frame').forEach(n=>n.remove());el.classList.remove('narrative31');for(const k of ['narrative','narrativeTone','energy','hasFace'])delete el.dataset[k];el.style.removeProperty('--narrative-accent');}
 return Object.freeze({profiles,apply,clear});})();
