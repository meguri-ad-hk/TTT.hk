import { $, frame43, hideNagi39, judge49, layer43, nc46, words43 } from './dom.js?v=063r1';
import { battleCharacters, cinematicArt } from './character.js?v=063r1';
import { runtime } from './state.js?v=063r1';
import { UMPIRE_ART, NAGI_NARRATIVES } from './assets.js?v=063r1';
import { alternate50, cutPlan48, plan50 } from './cutin-assets.js?v=063r1';
import { impact40, playSfx51, stopVoice51 } from './audio-engine.js?v=063r1';
import { US_NAMES53, usName53 } from './skill-system.js?v=063r1';
// TTT 0.63 — explicit ES module.
export function ultimatePlan53(i,us){
 const c=cinematicArt(us.enemy), focus=c.focus||battleCharacters[us.enemy?'opponent':'player'].portrait;
 const smash=c.smash?.[0]||[];const action=i===0?c.forehand?.[0]:i===1?c.backhand?.[0]:i===3?smash.at(-1):[2,4,9,10].includes(i)?c.save?.[0]:null;
 const charge=i===3&&smash.length>1?smash[0]:null;
 // Only use distinct semantically appropriate artwork; no padded five-beat loop.
 const shots=[focus,charge,action].filter((x,j,a)=>x&&a.indexOf(x)===j);
 const duration=shots.length===3?8000:shots.length===2?6000:3500;
 const starts=shots.length===3?[0,2000,4500]:shots.length===2?[0,2500]:[0];
 const lines=shots.map((src,j)=>[starts[j],src,j===(shots.length===3?1:0)?us.name:'',j===(shots.length===3?1:0)]);
 return {...plan50(lines,duration,'key','hero'),ultimate:true,enemy:us.enemy,impactIndex:action?shots.indexOf(action):-1};
}
runtime.session53 = null;
runtime.serial53 = 0;
export const trace53=[],cache53=new Map();
export function audit53(s,event,detail={}){trace53.push({id:s.id,kind:s.kind,event,...detail});if(trace53.length>1500)trace53.shift();}
export function decoded53(src){if(cache53.has(src))return cache53.get(src);let im=new Image();im.src=src;let task=(im.decode?im.decode():new Promise((res,rej)=>{im.onload=res;im.onerror=rej;if(im.complete)im.naturalWidth?res():rej()})).then(()=>im.naturalWidth>0,()=>false);cache53.set(src,task);task.then(ok=>{if(!ok)cache53.delete(src)});return task;}
runtime.front55 = null;
runtime.back55 = null;
export const completed55=new Map();
export function cleanup53(){for(const im of frame43.querySelectorAll(':scope > img'))im.remove();runtime.front55=runtime.back55=null;nc46.classList.remove('on');nc46.setAttribute('aria-hidden','true');judge49.classList.remove('on');words43.className='';words43.textContent='';$('fx43').classList.remove('on');$('skip43').hidden=true;layer43.classList.remove('on','paused53');layer43.style.opacity='0';layer43.setAttribute('aria-hidden','true');delete frame43.dataset.group;delete frame43.dataset.role;delete frame43.dataset.beat53;runtime.layerActive43=false;}
export function frame53(src,beat){const imgs=Array.from(frame43.querySelectorAll(':scope > img'));let next=imgs.find(im=>im.getAttribute('src')===src);if(!next){next=new Image();next.src=src;next.alt='';if(Object.values(battleCharacters.opponent.poses).includes(src)||src===battleCharacters.opponent.portrait)next.classList.add('sprite43');frame43.insertBefore(next,$('fx43'));}runtime.back55=runtime.front55;runtime.front55=next;for(const im of [...imgs,next]){im.classList.remove('on','under53');im.style.opacity='0';im.style.zIndex='0';}if(runtime.back55&&runtime.back55!==next){runtime.back55.classList.add('under53');runtime.back55.style.opacity='1';runtime.back55.style.zIndex='1';}else runtime.back55=null;next.classList.add('on');next.style.zIndex='2';next.style.opacity=runtime.back55?'0':'1';frame43.dataset.beat53=beat||'';return next;}
export function blend55(s,beats,manual){const x=s.elapsed;const d=beats[s.index];const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};if(runtime.front55){const blend=runtime.back55?ease(x/480):1;runtime.front55.style.opacity=String(blend);if(runtime.back55&&blend>=1){runtime.back55.remove();runtime.back55=null;}}let alpha=s.index===0?ease(x/230):1;if(!manual&&s.index===beats.length-1)alpha=Math.min(alpha,ease((d-x)/230));layer43.style.opacity=String(alpha);}
export function run53({kind,t,eventKey=null,assets=[],beats,manual=false,skippable=false,onStart=()=>{},onBeat=()=>{},onTick=()=>{},onFinish=()=>{}}){if(t!==runtime.token)return Promise.resolve(false);if(eventKey&&completed55.has(eventKey))return Promise.resolve(completed55.get(eventKey));if(runtime.session53){if(runtime.session53.t!==t){runtime.session53.stop('token');}else{if(runtime.session53.eventKey===eventKey&&eventKey){audit53(runtime.session53,'duplicate-request',{requested:kind});return runtime.session53.promise;}audit53(runtime.session53,'queued',{requested:kind});return runtime.session53.promise.then(()=>t===runtime.token?run53({kind,t,eventKey,assets,beats,manual,skippable,onStart,onBeat,onTick,onFinish}):false);}}cleanup53();const s={id:++runtime.serial53,kind,t,eventKey,index:0,elapsed:0,raf:0,done:false,ready:false,hit:false,skippable,manual};runtime.session53=s;s.promise=new Promise(resolve=>{const stop=reason=>{if(s.done)return;s.done=true;cancelAnimationFrame(s.raf);clearTimeout(s.loadTimer);audit53(s,'end',{reason,frames:s.shown||0,hit:s.hit});if(runtime.session53===s){runtime.session53=null;cleanup53();stopVoice51();try{onFinish(reason)}catch(e){console.error(e)}if(runtime.pending===cancel)runtime.pending=null;}if(eventKey&&['complete','skip','continue'].includes(reason)){completed55.set(eventKey,s.hit);if(completed55.size>256)completed55.delete(completed55.keys().next().value);}resolve(s.hit)};const cancel=()=>stop('cancel');s.stop=stop;runtime.pending=cancel;audit53(s,'preload',{assets:assets.length});let last=0,painted=false,wasHeld=false;function enter(){s.elapsed=0;painted=false;s.shown=(s.shown||0)+1;try{onBeat(s,s.index)}catch(e){console.error('Cinematic beat',e);stop('error');return;}audit53(s,'frame',{index:s.index,duration:beats[s.index]});}function tick(now){if(s.done)return;if(t!==runtime.token)return stop('token');const hold=runtime.paused||document.hidden;layer43.classList.toggle('paused53',hold);if(hold){wasHeld=true;last=now;s.raf=requestAnimationFrame(tick);return}if(wasHeld){wasHeld=false;last=now;s.raf=requestAnimationFrame(tick);return}if(!painted){painted=true;blend55(s,beats,manual);last=now;s.raf=requestAnimationFrame(tick);return}s.elapsed+=Math.min(80,Math.max(0,now-last));last=now;try{blend55(s,beats,manual);onTick(s)}catch(e){console.error('Cinematic render',e);return stop('error')}if(s.elapsed>=beats[s.index]){if(s.index+1<beats.length){audit53(s,'dwell',{index:s.index,ms:Math.round(s.elapsed)});s.index++;enter();last=now;}else if(!manual){audit53(s,'dwell',{index:s.index,ms:Math.round(s.elapsed)});return stop('complete')}}if(!s.done)s.raf=requestAnimationFrame(tick)}
const loading=Promise.all([...new Set(assets)].map(decoded53));const timeout=new Promise(res=>{s.loadTimer=setTimeout(()=>res(null),8000)});Promise.race([loading,timeout]).then(results=>{clearTimeout(s.loadTimer);if(s.done)return;if(t!==runtime.token)return stop('token');if(!results||results.some(x=>!x)){audit53(s,'asset-error',{assets});if(kind!=='judge')return stop('asset-error');}s.ready=true;layer43.style.opacity='0';hideNagi39();$('hero').classList.remove('big');$('stage').dataset.film='';$('done43').classList.remove('on');runtime.layerActive43=true;layer43.classList.add('on');layer43.setAttribute('aria-hidden','false');$('skip43').hidden=!skippable;onStart(s,results);enter();s.raf=requestAnimationFrame(tick);}).catch(e=>{console.error('Cinematic',e);stop('error')});});return s.promise;}
export function normalizePlan54(plan){
 const seen=new Set(),out=[];let end=0;
 for(let j=0;j<plan.lines.length;j++){
  const a=plan.lines[j],d=(plan.lines[j+1]?.[0]??plan.duration)-a[0];
  if(!a[1]||d<=0)continue;
  if(seen.has(a[1]))continue;
  seen.add(a[1]);out.push({line:[end,...a.slice(1)],duration:d});end+=d;
 }
 return {...plan,lines:out.map(x=>x.line),duration:end};
}
export function playPlan53(raw,t,i,opts={}){
 if(!raw||t!==runtime.token)return Promise.resolve(false);
 const plan=normalizePlan54(raw),lines=plan.lines;if(!lines.length)return Promise.resolve(false);
 const factor=$('mode').value==='standard'?.72:1;
 const durations=lines.map((x,j)=>Math.max(350,Math.round(((lines[j+1]?.[0]??plan.duration)-x[0])*factor)));
 const hitIndex=plan.ultimate?(plan.impactIndex>=0?lines.length-1:-1):plan.group==='key'?lines.length-1:-1;
 return run53({kind:plan.ultimate?'us':plan.group,t,eventKey:`${t}:${runtime.pointSerial54}:${runtime.st.r}:${plan.ultimate?'us':plan.group}:${plan.enemy?'enemy':'player'}:${i}`,assets:lines.map(a=>a[1]),beats:durations,skippable:plan.duration>3000,
 onStart:()=>{frame43.dataset.group=plan.group;frame43.dataset.role=plan.role;},
 onBeat:(s,j)=>{const a=lines[j];frame53(a[1],plan.ultimate&&a[2]?'reveal':'');words43.className='';words43.textContent=a[2]||'';void words43.offsetWidth;if(a[2])words43.className='show'+(a[3]?' hero43':'')+(plan.ultimate?' ultimate55':'');$('fx43').classList.toggle('on',j===hitIndex);
 if(j===0&&plan.group==='point-win')playSfx51('celebration',.46,true);
 else if(j===0&&plan.group==='play'&&[0,1,5,6,7,8,9].includes(i))playSfx51(alternate50('effort51',['effort_a','effort_b']),.34,true);
 if(j===hitIndex){playSfx51('smash_shout',.48,true);if(opts.contact!==false){impact40(i===3?'smash':'hit');s.hit=true;}}
 }});
}
export function narrativeCut46(d,t){return run53({kind:d.manual?'match-narrative':'narrative',t,eventKey:`${t}:${runtime.pointSerial54}:nagi:${d.manual?'match':'point'}`,assets:[NAGI_NARRATIVES[d.face]],beats:[d.manual?2000:Math.max(2000,d.duration||3500)],manual:!!d.manual,skippable:!d.manual&&(d.duration||3500)>3000,onStart:()=>{nc46.className=d.close?'face46 on':'on';nc46.setAttribute('aria-hidden','false');$('nagiArt46').src=NAGI_NARRATIVES[d.face];$('nagiLead46').textContent=d.lead;$('nagiHero46').textContent=d.hero;$('nagiType46').textContent=d.type;$('nagiLead46').className='lead46';$('nagiHero46').className='hero46'+(d.impact?' impact46':'');$('nagiContinue46').hidden=true;$('nagiContinue46').onclick=e=>{e.stopPropagation();if(!runtime.paused&&runtime.session53?.manual&&runtime.session53.elapsed>=2000)runtime.session53.stop('continue')};},onTick:s=>{if(s.elapsed>=450)$('nagiLead46').classList.add('show');if(s.elapsed>=1300)$('nagiHero46').classList.add('show');if(d.manual&&s.elapsed>=2000)$('nagiContinue46').hidden=false;}})}
export function referee40(text,win,t){return run53({kind:'judge',t,eventKey:`${t}:${runtime.pointSerial54}:judge`,assets:[UMPIRE_ART],beats:[1500],skippable:false,onStart:(s,results)=>{judge49.querySelector('img').src=UMPIRE_ART;judge49.querySelector('img').style.visibility=results?.every(Boolean)?'visible':'hidden';judge49.querySelector('img').style.transform=win?'none':'scaleX(-1)';judge49.querySelector('small').textContent=battleCharacters[win?'player':'opponent'].name;judge49.querySelector('strong').textContent=text==='比賽結束。'?'勝出':'得分';judge49.querySelector('span').textContent=text==='得分。'?'':text;judge49.dataset.side=win?'player':'opponent';judge49.classList.add('on');}})}
export function installCinematic53(){
$('skip43').onclick=e=>{e.stopPropagation();if(!runtime.paused&&runtime.session53?.ready&&runtime.session53.skippable)runtime.session53.stop('skip')};layer43.onclick=e=>e.stopPropagation();
// Decode only used assets on demand; warm the most common set at idle without blocking the UI.
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice51();if(runtime.audio)runtime.audio.suspend().catch(()=>{});}else if(!runtime.paused&&runtime.sound&&runtime.audio)runtime.audio.resume().catch(()=>{});});
const art=cinematicArt(false);const warm=[art.focus,art.serve?.[0],...art.smash?.[0]||[],art.celebration?.[0],...NAGI_NARRATIVES,UMPIRE_ART].filter(Boolean);let k=0;const next=()=>{if(k>=warm.length)return;decoded53(warm[k++]).finally(()=>setTimeout(next,70))};setTimeout(next,100);
window.TTTAudit53={trace:()=>trace53.slice(),clear:()=>trace53.splice(0),active:()=>runtime.session53?{id:runtime.session53.id,kind:runtime.session53.kind,index:runtime.session53.index,elapsed:runtime.session53.elapsed,ready:runtime.session53.ready,skippable:runtime.session53.skippable}:null,plan:(i,us=false)=>us?ultimatePlan53(i,{enemy:false,name:usName53(i)}):cutPlan48(i),names:US_NAMES53,normalize:normalizePlan54};
}
