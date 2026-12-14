/* Narrative presentation: portrait-led reactions only. Nagi owns ordinary prompts. */
const NarrativePresentation=(()=>{
 const profiles={chance:['機會球','opportunity','determined',2],counter:['反擊機會','opportunity','determined',2],pressure:['被動防守','pressure','strain',2],emergency:['極限救球','danger','strain',3],save:['成功回球','success','save',2],beat:['突破防線','danger','shock',3],fault:['','danger','loss',2],defence:['防守壓力','pressure','strain',2]};
 const colors={opportunity:'#ffd078',pressure:'#f2ad81',danger:'#fa8a98',success:'#9eecd4'};
 async function prepare(key,id,label){const p=profiles[key];if(!p)return null;const asset=await CinematicAssets.narrative(id,p[2]);if(!asset)return null;const frame=document.createElement('div');frame.className='narrative-frame';frame.dataset.tier=p[3];frame.dataset.event=key;frame.dataset.asset=asset.src;frame.dataset.actor=id;frame.style.setProperty('--narrative-accent',colors[p[1]]);asset.im.className='narrative-portrait';frame.append(asset.im);const title=document.createElement('strong');title.className='narrative-title';title.textContent=label||p[0];frame.append(title);return frame;}
 function mount(el,frame){if(!frame)return false;el.classList.add('narrative-overlay');el.append(frame);VisualIdentity.letter(frame.querySelector('.narrative-title'),frame.querySelector('.narrative-title').textContent,'scenario');return true;}
 function clear(el){if(!el)return;el.querySelectorAll('.narrative-frame').forEach(n=>n.remove());el.classList.remove('narrative-overlay');}
 return Object.freeze({profiles,prepare,mount,clear});})();
