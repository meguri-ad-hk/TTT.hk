/* Cinematic role registry. UI card art is deliberately not an input. */
const CinematicAssets=(()=>{
 const base='assets/characters/';
 const haru={focus:'focus.webp',determined:'reactions/legacy-determined.webp',strain:'reactions/legacy-strain.webp',save:'reactions/legacy-save.webp',shout:'reactions/legacy-shout.webp',shock:'reactions/legacy-loss.webp',loss:'reactions/legacy-loss.webp',victory:'reactions/legacy-victory.webp'};
 const playerAction=['forehand','backhand','push','smash','block','serveFore','serveReverse','serveFore','serveFore','save','lob'];
 const serve={forehand:'serveFore',backhand:'serveBack',reverse:'serveReverse',hook:'serveHook'};
 const path=(id,f)=>base+id+'/'+f;
 function face(id,role){let src;if(id==='haru')src=path(id,haru[role]||haru.focus);else if(id==='lena')src=path(id,({focus:'focus',determined:'determined',strain:'strain',save:'save',shout:'determined',shock:'strain',loss:'loss',victory:'victory'})[role]+'.webp');else src=path('linn','reactions/'+({focus:'master',determined:'master',strain:'strain',save:'strain',shout:'shout',shock:'strain',loss:'calm',victory:'shout'}[role]||'master')+'.webp');return {src,key:id+'_'+role,source:src,role:'face'};}
 function action(id,i,m){if(id==='haru'){const tech=i>=5&&i<=8?(m?.serveChoice?.tech||servePreset(i).tech):null;return path(id,((tech&&serve[tech])||playerAction[i]||'forehand')+'.webp');}if(id==='lena')return [2,4,9,10].includes(i)?null:path(id,(i>=5&&i<=8?'serve':'attack')+'.webp');return null; /* Linn has court poses but no dedicated full-screen action artwork yet. */}
 // Explicitly qualified portrait roles; chapter busts have transparent background and visible faces.
 const narrativeRoles=Object.freeze({determined:['determined'],strain:['determined','angry'],save:['relieved','determined'],shock:['surprised'],loss:['sad']});
 function narrativeCandidates(id,role){if(!['haru','lena','linn'].includes(id))return [];return (narrativeRoles[role]||[]).map(f=>path(id,'narrative-bust/'+f+'.webp'));}
 async function narrative(id,role){return resolve(narrativeCandidates(id,role),{minWidth:220,minHeight:240});}
 function reaction(id,win,level,index=0){if(id==='haru')return path(id,win?(level==='match'?'victory.webp':index%2?'celebrationAlt.webp':'celebration.webp'):'reactions/legacy-loss.webp');return face(id,win?'victory':'loss').src;}
 /* Role-safe candidate chains. A failed request is never treated as a successful render. */
 function reactionCandidates(id,win,level,index=0){const primary=reaction(id,win,level,index);let rest=[];if(id==='haru'){rest=win?(level==='match'?['reactions/legacy-victory.webp','celebration.webp','celebrationAlt.webp']:['celebration.webp','celebrationAlt.webp','reactions/legacy-victory.webp']):['defeat.webp'];}return [...new Set([primary,...rest.map(f=>path(id,f))].filter(Boolean))];}
 const failures=[],prefetching=new Map();
 function record(src,reason){failures.push({src,reason});if(failures.length>100)failures.shift();}
 /* Validate the actual node that will be rendered, including its natural dimensions. */
 function loadImage(im,src,timeout=2200){return new Promise(resolve=>{let done=false,timer;const finish=(ok,reason)=>{if(done)return;done=true;clearTimeout(timer);im.removeEventListener('load',loaded);im.removeEventListener('error',failed);if(!ok)record(src,reason);resolve(ok)};const loaded=()=>finish(im.naturalWidth>0,'empty');const failed=()=>finish(false,'error');im.addEventListener('load',loaded);im.addEventListener('error',failed);timer=setTimeout(()=>finish(false,'timeout'),timeout);im.src=src;if(im.complete&&im.naturalWidth)loaded();});}
 function load(src){if(!src)return Promise.resolve(false);if(prefetching.has(src))return prefetching.get(src);const task=loadImage(new Image(),src).finally(()=>prefetching.delete(src));prefetching.set(src,task);return task;}
 function prefetch(id){const paths=[...reactionCandidates('haru',true,'point'),...reactionCandidates('haru',false,'point'),...reactionCandidates(id,true,'point'),...reactionCandidates(id,false,'point'),...['haru',id].flatMap(actor=>Object.keys(narrativeRoles).flatMap(role=>narrativeCandidates(actor,role)))];return Promise.all([...new Set(paths)].map(load));}
 // Detached candidate images are resolved before a stage is mounted. A common deadline
 // bounds the whole cut, even if several assets fail at once. Try the primary first;
 // warm same-role alternatives in parallel, and use the first validated alternative.
 async function resolve(candidates,{minWidth=1,minHeight=1}={}){const sources=[...new Set((candidates||[]).filter(Boolean))];if(!sources.length)return null;const attempts=sources.map(src=>{const im=new Image();im.alt='';im.decoding='async';return loadImage(im,src).then(ok=>{if(!ok)return null;if(im.naturalWidth<minWidth||im.naturalHeight<minHeight){record(src,'role-dimensions');return null}return {im,src}})});const primary=await attempts[0];if(primary)return primary;const rest=await Promise.all(attempts.slice(1));return rest.find(Boolean)||null;}
 async function ready(el){const imgs=[...el.querySelectorAll('img[src]')].filter(i=>!i.hidden&&!i.closest('[hidden]'));await Promise.all(imgs.map(async im=>{const src=im.getAttribute('src');if(im.complete&&im.naturalWidth)return;if(!await loadImage(im,src)){im.style.visibility='hidden'}}));return imgs.length;}
 return Object.freeze({face,action,reactionCandidates,narrativeCandidates,narrative,resolve,load,ready,prefetch,diagnostics:()=>failures.slice()});
})();
