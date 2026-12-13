const CharacterStatus=(()=>{
 const prev={},timers={};const config=[{side:'far',key:'opp',identity:'opponent'},{side:'near',key:'sta',identity:'own'}];
 function tone(v){return v>50?'#81c9b4':v>25?'#e7bb74':'#e68c96'}
 function update(){for(const item of config){const el=q(`.status-gauge[data-side="${item.side}"]`),v=clamp(runtime.st[item.key],0,100),old=prev[item.side]??v,change=v-old;el.style.setProperty('--level',v+'%');el.style.setProperty('--gauge-color',tone(v));el.setAttribute('aria-label',`${CharacterIdentity[item.identity].fullName} 剩餘體力 ${v.toFixed(1)} / 100`);el.title=`STA ${v.toFixed(1)} / 100`;if(Math.abs(change)>0.0001){const fx=el.querySelector('.gauge-effect');el.style.setProperty('--trail',Math.max(old,v)+'%');clearTimeout(timers[item.side]);timers[item.side]=setTimeout(()=>el.style.setProperty('--trail',v+'%'),30);fx.textContent=(change>0?'+':'−')+Math.abs(change).toFixed(2);fx.dataset.effect=change>0?'gain':'loss';fx.removeAttribute('data-visible');void fx.offsetWidth;fx.dataset.visible='true';}else if(prev[item.side]===undefined){el.style.setProperty('--trail',v+'%')}prev[item.side]=v;}}
 function position(anchors){
 const scene=q('.matchscene'),W=scene.clientWidth,H=scene.clientHeight,r=scene.getBoundingClientRect(),ad=q('.advice').getBoundingClientRect(),header=q('.header').getBoundingClientRect();
 for(const side of ['far','near']){const el=q(`.status-gauge[data-side="${side}"]`),a=anchors[side],w=el.offsetWidth,h=el.offsetHeight;if(!a||!w)continue;
 const img=q(side==='far'?'.opponent':'.near'),ir=img.getBoundingClientRect(),headTop=Math.min(a.top,ir.top-r.top),safe=ad.bottom-r.top+5;
 let x=clamp(a.cx-w/2,5,W-w-5),y=headTop-h-7,anchor='world';
 if(side==='far'&&y<safe){x=W-w-12;y=safe+4;anchor='fallback';}else if(y<safe){x=10;y=clamp(a.top+10,safe,H-h-5);anchor='fallback';}
 y=clamp(y,4,H-h-4);el.style.left=x.toFixed(2)+'px';el.style.top=y.toFixed(2)+'px';el.style.visibility='visible';el.dataset.anchor=anchor;el.dataset.effectPlacement=anchor==='fallback'?'below':'above';el.querySelector('.gauge-effect').style.visibility='visible';
 }
 }
 return {update,position};})();
/* Match Companion: actual preview state only; no invented opponent history. */
const MatchNarrative=(()=>{
 let last='';
 function describe(st,mode,points,games,armed){
  const ball=st.ball,detail=mode==='serve'?'旋轉 · 速度 · 落點':[ball?.spin,ball?.pos,ball?.depth,ball?.height].filter(Boolean).join(' · ');
  const own=points[0],opp=points[1];
  if(st.sta<25)return {tone:'warning',text:'留返體力，唔好急。',detail};
  if(own>=PlaytestRules.target-1&&own>opp)return {tone:'opportunity',text:games[0]===1?'決勝一分！':'仲差一分！',detail};
  if(opp>=PlaytestRules.target-1&&opp>own)return {tone:'warning',text:'頂住！穩住呢分。',detail};
  if(own>=PlaytestRules.target-1&&own===opp)return {tone:'warning',text:'平手！穩住。',detail};
  if(st.us>=100&&mode==='response')return {tone:'opportunity',text:'魂能已就緒！',detail};
  if(mode==='serve')return {tone:'normal',text:'用發球控制節奏。',detail};
  const scene=ball?nextScene(ball,st.sta):'normal';
  if(scene==='pressure'||scene==='emergency')return {tone:'warning',text:'難接！先穩住。',detail};
  if(scene==='chance')return {tone:'opportunity',text:'好機會！',detail};
  if(scene==='short')return {tone:'normal',text:'短球！留意落點。',detail};
  if(scene==='counter')return {tone:'opportunity',text:'反擊機會！',detail};
  return {tone:'normal',text:'睇清球路。',detail};
 }
 function update(){const v=describe(runtime.st,mode,points,games,runtime.armed52),key=JSON.stringify(v),el=q('.advice');if(!q('.advice img').getAttribute('src'))q('.advice img').src=ART.nagiTransparent;if(key===last)return;last=key;el.dataset.tone=v.tone;q('.advice strong').textContent=v.text;q('.hint-full').textContent=v.detail;q('.hint-short').textContent=v.detail.replaceAll(' · ','・').replaceAll('正手位','正手').replaceAll('反手位','反手');el.removeAttribute('data-changed');void el.offsetWidth;el.dataset.changed='true';}
 return {describe,update};
})();
function renderNarrative(){MatchNarrative.update()}
