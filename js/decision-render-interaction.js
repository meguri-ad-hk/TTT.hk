function render(){const st=runtime.st;renderHeader();CharacterStatus.update();q('.matchscene').style.backgroundImage=`url(${ART.venue})`;q('.arena').style.backgroundImage=`url(${ART.venue})`;q('.tablefront').style.backgroundImage=`url(${ART.venue})`;renderNarrative();q('.ballpath').toggleAttribute('hidden',mode==='serve'||MatchPlay.blocked());MatchPlay.drawIncoming();q('#charge').textContent='魂能 '+Math.round(st.us);q('#boss').setAttribute('aria-pressed',String(runtime.boss52));q('#music').setAttribute('aria-pressed',String(sound));q('.panel').classList.toggle('quickmode',!custom);q('.panel').inert=paused||MatchPlay.blocked();q('.arena').dataset.scisCharge=MatchContext.us?String(st.usEnemy||0):'0';q('.battle-actions').innerHTML=usButton()+(custom?nav('close','cancel',paused,'edge-tab'):'');layoutCourt();if(MatchPlay.takeReadySignal())Cinematic.ready();
if(!custom){renderDecisionDeck(quickBody());return}
normalize();const gs=groups(),summary=page===gs.length-1;
const body=summary?`<div class="summarygrid ${mode==='serve'?'serve-summary':''}">${gs.flatMap((row,p)=>row.map(g=>tile(g,g.items.find(o=>String(o.v)===String(c[g.key])),true,p))).join('')}</div>`:gs[page].map(g=>`<div class="group"><div class="tiles ${g.cls==='icon'&&g.items.length===1?'single':g.cls==='icon'&&g.items.length===2?'double':''}" style="--cols:${g.cols}">${g.items.map(o=>tile(g,o)).join('')}</div></div>`).join('');
renderDecisionDeck(`<div class="selection ${!summary&&gs[page].length>1?'combined':''} ${mode==='serve'&&page===1?'spincombo dense':''}">${body}</div>`,gs,summary);}
function go(p){page=clamp(p,0,groups().length-1);render();q('.selection')?.classList.add('enter')}
/* Global Decision Interaction System v1.0 (R18)
   Selection only previews. Navigation and execution require explicit commands.
   All player shot decisions, including US, share this dispatcher. */
let lastDecisionCommand=-Infinity;
const DecisionInteraction=Object.freeze({
 version:'1.0',
 canCommit(gs,summary){if(!gs)return validQuick();return gs.flat().every(g=>g.items.some(o=>!o.d&&String(o.v)===String(c[g.key])));},
 selectQuick(i){if(!custom&&options().includes(i)){quickSelected=i;render()}},
 selectSetting(key,value){if(!custom)return;const g=groups()[page]?.find(g=>g.key===key);if(!g||!g.items.some(o=>!o.d&&String(o.v)===String(value)))return;c[key]=['i','place'].includes(key)?+value:value;normalize();render()},
 openCustom(){if(custom)return;const selected=validQuick()?quickSelected:null;custom=true;page=0;initChoice();if(selected!==null){if(mode==='serve')c=servePreset(selected);else c.i=selected;normalize()}render()},
 navigate(p){if(custom&&Number.isInteger(p)&&p>=0&&p<page)go(p)},
 next(){if(!custom)return;const gs=groups();if(page<gs.length-1&&this.canCommit(gs,false))go(page+1)},
 confirm(){if(paused||MatchPlay.blocked())return;if(custom){const gs=groups();if(page===gs.length-1&&this.canCommit(gs,true))play(c.i,{...c})}else if(validQuick())play(quickSelected)},
 dispatch(t){const d=t.dataset,n=d.nav;if(n==='next'||n==='confirm'){const now=performance.now();if(now-lastDecisionCommand<260)return true;lastDecisionCommand=now;}if(d.select!==undefined){this.selectQuick(+d.select);return true}if(d.edit!==undefined){this.navigate(+d.edit);return true}if(d.page!==undefined){this.navigate(+d.page);return true}if(d.key!==undefined){this.selectSetting(d.key,d.v);return true}switch(n){case 'custom':this.openCustom();return true;case 'next':this.next();return true;case 'back':this.navigate(page-1);return true;case 'cancel':closeCustom();return true;case 'us':toggleUS();return true;case 'confirm':this.confirm();return true;default:return false}}
});
function closeCustom(){const selected=c.i;custom=false;quickSelected=options().includes(selected)?selected:null;render()}
/* Audio System v1.1 — corrected audition recordings first; generated samples only for missing categories/fallback. */
