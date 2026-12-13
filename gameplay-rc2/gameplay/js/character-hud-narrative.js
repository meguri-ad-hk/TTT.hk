const CharacterStatus=(()=>{
 const prev={},timers={};const config=[{side:'far',key:'opp',identity:'opponent'},{side:'near',key:'sta',identity:'own'}];
 function tone(v){return v>50?'var(--positive-metric)':v>25?'var(--prob-dis)':'var(--negative-metric)'}
 function update(){for(const item of config){const el=q(`.status-gauge[data-side="${item.side}"]`),v=clamp(runtime.st[item.key],0,100),old=prev[item.side]??v,change=v-old;el.style.setProperty('--level',v+'%');el.style.setProperty('--gauge-color',tone(v));el.setAttribute('aria-label',`${CharacterIdentity[item.identity].fullName} 剩餘體力 ${v.toFixed(1)} / 100`);el.title=`STA ${v.toFixed(1)} / 100`;if(Math.abs(change)>0.0001){const fx=el.querySelector('.gauge-effect');el.style.setProperty('--trail',Math.max(old,v)+'%');clearTimeout(timers[item.side]);timers[item.side]=setTimeout(()=>el.style.setProperty('--trail',v+'%'),30);fx.textContent=(change>0?'+':'−')+Math.abs(change).toFixed(2);fx.dataset.effect=change>0?'gain':'loss';fx.removeAttribute('data-visible');void fx.offsetWidth;fx.dataset.visible='true';}else if(prev[item.side]===undefined){el.style.setProperty('--trail',v+'%')}prev[item.side]=v;}}
 function position(){for(const side of ['far','near']){const el=q(`.status-gauge[data-side="${side}"]`);el.dataset.label='STA';}const rival=q('.rival-us');rival.hidden=!MatchContext.us;if(MatchContext.us){const charge=clamp(runtime.st.usEnemy||0,0,100);rival.style.setProperty('--rival-charge',charge+'%');rival.dataset.ready=String(charge===100);rival.setAttribute('aria-label','對手魂能 '+charge+'%');rival.innerHTML='<svg viewBox="0 0 32 44"><path d="M16 2a14 14 0 0 1 5 27l2 13H9l2-13A14 14 0 0 1 16 2Z" fill="#243649" stroke="#dbc58d"/><clipPath id="rivalGaugeClip"><path d="M16 2a14 14 0 0 1 5 27l2 13H9l2-13A14 14 0 0 1 16 2Z"/></clipPath><rect class="rival-fill" x="0" y="0" width="32" height="44" clip-path="url(#rivalGaugeClip)"/></svg>';}}
 function reset(){for(const {side} of config){clearTimeout(timers[side]);delete timers[side];delete prev[side];const fx=q(`.status-gauge[data-side="${side}"] .gauge-effect`);fx.textContent='';delete fx.dataset.visible;delete fx.dataset.effect;}}
 return {update,position,reset};})();
/* Match Companion: actual preview state only; no invented opponent history. */
const MatchNarrative=(()=>{
 let last='';
 function describe(st,mode,points,games,armed){
  const ball=st.ball,detail=mode==='serve'?'旋轉 · 速度 · 落點':[ball?.spin,ball?.pos,ball?.depth,ball?.height].filter(Boolean).join(' · ');
  const own=points[0],opp=points[1];
  if(mode!=='serve'&&ball&&nextScene(ball,st.sta)==='emergency')return {tone:'danger',text:'危險！先穩住。',detail};
  if(st.us>=100)return {tone:'ready',text:armed?'魂能已選定！':'魂能已就緒！',detail};
  if(st.sta<25)return {tone:'warning',text:'留返體力，唔好急。',detail};
  if(own>=PlaytestRules.target-1&&own>opp)return {tone:'opportunity',text:games[0]===1?'決勝一分！':'仲差一分！',detail};
  if(opp>=PlaytestRules.target-1&&opp>own)return {tone:'warning',text:'頂住！穩住呢分。',detail};
  if(own>=PlaytestRules.target-1&&own===opp)return {tone:'warning',text:'平手！穩住。',detail};
  
  if(mode==='serve')return {tone:'normal',text:'用發球控制節奏。',detail};
  const scene=ball?nextScene(ball,st.sta):'normal';
  if(scene==='emergency')return {tone:'danger',text:'危險！先穩住。',detail};
  if(scene==='pressure')return {tone:'warning',text:'難接！先穩住。',detail};
  if(scene==='chance')return {tone:'opportunity',text:'好機會！',detail};
  if(scene==='short')return {tone:'normal',text:'短球！留意落點。',detail};
  if(scene==='counter')return {tone:'opportunity',text:'反擊機會！',detail};
  return {tone:'normal',text:'睇清球路。',detail};
 }
 function update(){const v=describe(runtime.st,mode,points,games,runtime.armed52),key=JSON.stringify(v),el=q('.advice');if(!q('.advice img').getAttribute('src'))q('.advice img').src=ART.nagiTransparent;if(key===last)return;last=key;el.dataset.tone=v.tone;q('.advice strong').textContent=v.text;q('.hint-full').textContent=v.detail;q('.hint-short').textContent=v.detail.replaceAll(' · ','・').replaceAll('正手位','正手').replaceAll('反手位','反手');}
 return {describe,update};
})();
function renderNarrative(){MatchNarrative.update()}
