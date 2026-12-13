const STAMINA_RULES=Object.freeze({costScale:1.8,betweenPoints:0.35});
function recoverBetweenPoints(sta){return clamp(sta+STAMINA_RULES.betweenPoints,0,100);}
const moves=[{n:'正手拉球',p:76,a:86,c:.5,e:'強上旋',i:'spin',art:0},{n:'反手快撥',p:60,a:93,c:.2,e:'快攻',i:'fast',art:1},{n:'搓球',p:29,a:97,c:.2,e:'下旋限制',i:'back',art:2},{n:'扣殺',p:91,a:72,c:.8,e:'直接得分',i:'up',art:3},{n:'擋球',p:38,a:96,c:.1,e:'穩定回球',i:'shield',art:4},{n:'下旋發球',p:48,a:94,c:.2,e:'限制進攻',i:'back',art:5},{n:'逆旋發球',p:64,a:89,c:.3,e:'搶攻',i:'spin',art:6},{n:'快長發球',p:72,a:85,c:.4,e:'壓縮反應',i:'fast',art:7},{n:'短球發球',p:31,a:97,c:.1,e:'限制進攻',i:'shield',art:8},{n:"極限救球",p:18,a:54,c:1.2,e:"勉強到枱",i:"shield",art:4},{n:"高球救援",p:12,a:72,c:.6,e:"高吊回球",i:"up",art:4}];
function classify(b){if(b.serve)return 'receive';if(b.height==='偏高')return 'chance';if(b.depth==='短球')return 'short';if(b.speed<50&&!b.spin.includes('強'))return 'counter';return 'normal'}
function access(b,sta,enemy=false,state=runtime.st){return TTTCombat.pressure(b,tacAttrs(tacStyle(enemy),enemy),sta,state,enemy)}
function options(){return runtime.st.scene==='serve'?[5,6,7,8]:runtime.st.scene==='emergency'?[9,10]:runtime.st.scene==='pressure'?[4,9,10]:runtime.st.scene==='short'?[0,1,2,4]:[0,1,2,3]}
function replyOptions(b,sta,enemy=true,state=runtime.st){const level=access(b,sta,enemy,state).level;if(level==='emergency')return [9,10];if(level==='pressure')return [4,9,10];if(b.height==='偏高')return [0,1,3,4];if(b.depth==='短球')return [0,1,2,4];return [0,1,2,3,4];}
const tacticalProfiles={balanced:[60,60,60,60,60],forehand:[88,48,80,86,65],backhand:[72,58,88,77,81],defense:[48,90,72,88,85]}, tacticalKeys=['attack','defense','speed','skill','stable'], tacticalNames=['攻擊','防守','速度','技巧','穩定'];
const tacticalMoves={loop:['正手拉球',86,72,.5,.20,22],drive:['反手快撥',93,60,.2,.14,9],push:['搓球',97,30,.2,.025,5],smash:['扣殺',74,88,.8,.40,28],block:['擋球',94,38,.1,.035,4],dive:['極限救球',54,18,1.2,0,35],lob:['高球救援',72,12,.6,0,18]};
const tacticalMastery=(profile,t,playStyle='all')=>{const base=profile==='forehand'&&['loop','smash'].includes(t)?92:profile==='backhand'&&['drive','block'].includes(t)?92:profile==='defense'&&['push','block','lob','dive'].includes(t)?92:profile==='balanced'?60:52;const affinity={fast:['drive','smash'],loop:['loop'],chop:['push','block','lob','dive']}[playStyle];return clamp(base+(affinity?(affinity.includes(t)?6:-3):0),0,100);};
// No blanket style multiplier: mastery and technique context supply the style differences.
function tacAttrs(style,enemy=false){return Object.fromEntries(tacticalKeys.map((k,i)=>[k,enemy?tacticalProfiles[style][i]:matchAttributes[k]]))}
function tacStyle(enemy){return $(enemy?'enemyProfile':'ownProfile').value||'balanced'}
function tacSituation(b,enemy,state=runtime.st){if(!b)return 'normal';let ac=access(b,enemy?state.opp:state.sta,enemy,state);return ac.level==='emergency'?'emergency':ac.level==='pressure'?'pressure':b.depth==='短球'?'short':b.height==='偏高'?'chance':'normal'}
function tacSide(b){return !b?'middle':b.pos==='反手大角'?'wideback':b.pos==='正手大角'?'widefront':b.pos.includes('反手')?'back':b.pos.includes('正手')?'front':'middle'}
function contextualWin(i,m,enemy,state){const b=outgoingBall(i,m),e=tacAttrs(tacStyle(!enemy),!enemy),sta=enemy?state.sta:state.opp;const win=TTTCombat.directWin(b,e,sta,state,!enemy,m.p);return {...m,win,point:Math.round(m.a*win)};}
function baseForecast(i,enemy=false,b=runtime.st.ball,choice=null,state=runtime.st){
 if(i>=5&&i<=8)return serveForecast(i,enemy,choice,state);
 const k=tacKeysByIndex[i],c=choice||{mod:'normal',foot:'normal',place:1};
 const style=tacStyle(enemy),a=tacAttrs(style,enemy),sta=enemy?state.opp:state.sta;
 const sameHand=MatchContext.hand==='right';const out=TTTCombat.target(c.place);
 const r=TTTCombat.execute({a,t:k,b,choice:{...c,contactX:out.x*(sameHand?-1:1)},sta,s:state,enemy,master:tacticalMastery(style,k,actualStyle(enemy))});
 return contextualWin(i,{...moves[i],p:Math.round(r.quality),a:Math.round(r.accuracy),c:r.energy,next:r.next,tactics:c},enemy,state);
}
// Shot descriptors are generated once by this model, shared by gameplay and forecast.
function outgoingBall(i,m){
 const c=m.serveChoice||m.tactics,positions=['反手大角','中路','正手大角','反手位','中路','正手位'];
 if(m.serveChoice)return {serveHand:c.tech==='backhand'?'backhand':'forehand',serveTechnique:c.tech==='backhand'||c.tech==='forehand'?'normal':c.tech,sideDirection:c.spin.includes('側')?(['reverse','backhand'].includes(c.tech)?'backhand':'forehand'):null,spin:c.spin==='不轉'?'不轉':({weak:'弱',normal:'中',strong:'強'}[c.mod])+c.spin,speed:m.ballSpeed??m.p,height:'偏低',zone:c.place,pos:positions[c.place],depth:c.place>=3?'短球':'長球',serve:true};
 if(i>=9)return {spin:'弱上旋',speed:i===9?24:18,zone:1,pos:'中路',depth:'長球',height:'偏高',serve:false};
 const spin=c.mod==='spin',power=c.mod==='power',short=c.place>=3;
 const speed=clamp(Math.round(m.p+(power?6:spin?-7:0)-(short?8:0)),15,99),height=m.p<24||i===4&&m.p<34?'偏高':'偏低';
 return {zone:c.place,pos:positions[c.place],depth:short?'短球':height==='偏高'?'半出台':'長球',spin:(spin||i===0?'強':power||i===1?'中':'弱')+(i===2?'下旋':'上旋'),speed,height,serve:false};
}
function nextScene(b,sta,enemy=false,state=runtime.st){const level=access(b,sta,enemy,state).level;return level!=='normal'?level:classify(b);}

function servePreset(i){return {i,tech:i===6?'reverse':'forehand',spin:i===5?'下旋':i===6?'側下旋':i===7?'上旋':'不轉',mod:i===8?'weak':'normal',foot:i===7?'fast':i===8?'slow':'normal',place:i===7?1:3}}
function serveForecast(i,enemy,choice,state=runtime.st){
 const c=choice||servePreset(i),a=tacAttrs(tacStyle(enemy),enemy),e=tacAttrs(tacStyle(!enemy),!enemy),sta=enemy?state.opp:state.sta,short=c.place>=3,angle=c.place%3!==1;
 const spin=c.spin==='不轉'?0:c.mod==='strong'?1:c.mod==='normal'?.55:.2,side=c.spin.includes('側'),under=c.spin.includes('下旋'),top=c.spin.includes('上旋'),fast=c.foot==='fast',slow=c.foot==='slow';
 const tech={forehand:[0,0,0],backhand:[2,1,-2],reverse:[7,5,1],hook:[6,4,0]}[c.tech];
 const profileFit=(c.tech==='backhand'&&tacStyle(enemy)==='backhand'||c.tech==='forehand'&&tacStyle(enemy)==='forehand')?3:0;const playStyle=actualStyle(enemy),styleFit=playStyle==='fast'&&fast||playStyle==='loop'&&spin>=.55&&top||playStyle==='chop'&&short&&under?2:0;const fit=profileFit+styleFit;
 const difficulty=tech[0]+spin*9+(side?2:0)+(fast?8:0)+(angle?5:0)+(short&&fast?16:0)-fit;
 const hit=Math.round(clamp(97-difficulty+(a.skill-60)*.22+(a.stable-60)*.2-(100-sta)*.15,8,99));
 const speed=Math.round(clamp((short?32:56)+(fast?23:slow?-12:0)+tech[2]+(a.attack-60)*.12,15,95));
 const p=Math.round(clamp(speed*.7+spin*18+(side?5:0)+tech[1]+(under&&short?5:0)+(top&&fast?3:0),15,95));
 const win=clamp(.024+spin*.035+(side?.012:0)+(fast?.055:0)+(angle?.012:0)+tech[1]*.002-(e.skill-60)*.0014-(short&&fast?.04:0),.005,.22);
 const cost=.2+spin*.12+(fast?.2:0)+(angle?.04:0);const next=Math.round((fast?14:slow?3:5)+spin*5+tech[0]*.5+(angle?3:0));
 return contextualWin(i,{...moves[i],n:choice?({forehand:'正手',backhand:'反手',reverse:'正手逆旋',hook:'正手勾手'}[c.tech]+'發球'):moves[i].n,p,a:hit,c:cost*STAMINA_RULES.costScale,win,point:Math.round(hit*win),next,serveChoice:c,ballSpeed:speed},enemy,state);
}
const styleNames={fast:'快打',loop:'弧圈',chop:'削球',all:'全能'},counters={fast:'chop',chop:'loop',loop:'fast'};
function actualStyle(enemy){return $(enemy?'enemyStyle':'ownStyle').value}
function advantage(enemy){return counters[actualStyle(enemy)]===actualStyle(!enemy)}
function resolveShot(i,m,force=false,forceWin=false){let fail=!force&&seededRandom()*100>=m.a,win=!fail&&(forceWin||!force&&seededRandom()<m.win);let kind=fail?(seededRandom()<(i===2||i===5?.68:i===3||i===7?.27:.5)?'net':'out'):win?'winner':'continue';return {fail,win,kind}}
function tacLegal(i){let k=tacKeysByIndex[i],c=runtime.st.ball?.serve?'normal':tacSituation(runtime.st.ball,false),side=tacSide(runtime.st.ball),m=[['normal','正常']],f=[['normal','正常站位']];if(!k)return {m,f,p:[1]};if(!['pressure','emergency'].includes(c)){if(['loop','drive','push'].includes(k))m.push(['spin','加轉']);if(['loop','drive','smash'].includes(k))m.push(['power','加力']);if(k==='loop'&&side.includes('back')&&c!=='short')f.push(['side','拼步側身'])}if(side.includes('wide')&&!['dive','lob'].includes(k))f.push(['reach','跨步']);return {m,f,p:['dive','lob'].includes(k)?[1]:k==='smash'?[0,1,2]:[0,1,2,3,4,5]}}



// TTT 0.64 — explicit ES module.
const US52={fast:{ids:[1,3],power:1.6,accuracy:16,win:.20},loop:{ids:[0],power:1.65,accuracy:16,win:.22},chop:{ids:[2,4,9,10],power:1.35,accuracy:25,win:.08},all:{ids:[0,1,2,3,4,9,10],power:1.4,accuracy:12,win:.12}};
const UltimateState=Object.freeze({full:100,eligible(i,enemy=false){return Number.isInteger(i)&&i>=0&&i<=10&&(enemy?(!MatchContext.isSpecial||MatchContext.us):options().includes(i));},candidate(){const ids=options();if(!ids.length)return null;if(custom&&ids.includes(c.i))return c.i;if(ids.includes(quickSelected))return quickSelected;const preferred=US52[actualStyle(false)].ids.find(i=>ids.includes(i));return preferred??ids[0]},ready(){return runtime.st.us>=this.full},usable(){return this.ready()&&this.candidate()!==null},interactive(){return this.ready()&&!paused&&!MatchPlay.blocked()}});const eligible52=(i,enemy=false)=>UltimateState.eligible(i,enemy);
const gauge52=enemy=>enemy?(runtime.st.usEnemy||0):(runtime.st.us||0);
function buff52(m,i,enemy,state){let u=US52[actualStyle(enemy)],defense=[2,4,9,10].includes(i),p=Math.min(160,Math.round(m.p*(defense?1.15:u.power))),a=Math.min(99,m.a+(defense?Math.max(20,u.accuracy):u.accuracy)),next=defense?Math.max(0,Math.round((m.next||0)*.55)):m.next;return contextualWin(i,{...m,n:usName53(i,enemy),p,a,next,us:true,...(m.serveChoice?{ballSpeed:Math.min(95,Math.round(m.ballSpeed*1.2))}:{})},enemy,state);}
function forecast(i,enemy=false,b=runtime.st.ball,choice=null,state=runtime.st){let m=baseForecast(i,enemy,b,choice,state);return eligible52(i,enemy)&&(enemy?state.usEnemy:state.us)>=100&&(enemy?runtime.boss52:runtime.armed52)?buff52(m,i,enemy,state):m}
const US_NAMES53={fast:{1:'疾風快擊',3:'雷霆一閃'},loop:{0:'破空弧旋'},chop:{2:'逆旋切擊',4:'不動之壁',9:'絕境反擊',10:'迴天救援'},all:{0:'極致弧旋',1:'瞬影快擊',2:'精準切擊',3:'破陣一擊',4:'無隙防守',9:'絕地救援',10:'逆境迴球'}};
function usName53(i,enemy=false){if(i>=5&&i<=8)return "魂能發球";return US_NAMES53[actualStyle(enemy)]?.[i]||([2,4,9,10].includes(i)?"魂能防守":"魂能反擊");}

// Opponent uses the same shot engine as the forecast. Weighted choice avoids perfect omniscient AI.
function enemyDecisionDistribution(ids,b,state){
 const candidates=ids.flatMap(i=>{const zones=b?([9,10].includes(i)?[1]:i===3?[0,1,2]:[0,1,2,3,4,5]):[0,1,2,3,4,5];return zones.map(place=>{const choice=b?{mod:'normal',foot:'normal',place}:{...servePreset(i),place};const m=forecast(i,true,b,choice,state),h=m.a/100,ball=outgoingBall(i,m),after=TTTCombat.after(state,m,true,b,ball),scene=nextScene(ball,after.sta,false,after),pressure=scene==='emergency'?1:scene==='pressure'?.6:scene==='chance'?-1:scene==='counter'?-.5:0;const continuation=h*(1-m.win);return {i,m,choice,value:h*m.win-(1-h)+.16*pressure*continuation-.008*m.c-.001*(m.next||0)};});});
 const top=Math.max(...candidates.map(c=>c.value)),focus=runtime.boss52?8:5;let sum=0;for(const c of candidates){c.weight=Math.exp((c.value-top)*focus);sum+=c.weight;}return candidates.map(c=>({...c,prob:c.weight/sum}));
}
function replyDistribution(b,state=runtime.st){return enemyDecisionDistribution(replyOptions(b,state.opp,true,state),b,state);}
function sampleDecision(d){let x=seededRandom();for(const c of d){x-=c.prob;if(x<=0)return c;}return d.at(-1);}
function chooseEnemy(b){return sampleDecision(replyDistribution(b));}
function chooseEnemyServe(){return sampleDecision(enemyDecisionDistribution([5,6,7,8],null,runtime.st));}
// Forecast and actual resolution use the exact same transition and weighted opponent policy.
function tacticalForecast(i,choice=null,m=forecast(i,false,runtime.st.ball,choice)){
 const s=runtime.st,b=outgoingBall(i,m),state=TTTCombat.after(s,m,false,s.scene==='serve'?null:s.ball,b);if(m.us)state.us=0;
 const h=m.a/100,ownWin=h*m.win,cont=h*(1-m.win);let win=ownWin,loss=1-h,initiative=0,neutral=0,pressure=0;
 for(const c of replyDistribution(b,state)){const e=c.m,eh=e.a/100,ew=eh*e.win,q=cont*c.prob;win+=q*(1-eh);loss+=q*ew;const next=outgoingBall(c.i,e),after=TTTCombat.after(state,e,true,b,next),weight=q*eh*(1-e.win),scene=nextScene(next,after.sta,false,after);if(scene==='emergency'||scene==='pressure')pressure+=weight;else if(scene==='chance'||scene==='counter')initiative+=weight;else neutral+=weight;}
 const total=initiative+neutral+pressure;const shares=total>1e-10?[initiative,neutral,pressure].map(x=>x/total):[0,0,0];return {win,loss,continuing:total,shares,utility:win-loss+.18*(initiative-pressure)-.006*m.c-.001*(m.next||0)};
}
function outcomePercentages(next){const raw=[next.win,...next.shares.map(x=>x*next.continuing),next.loss].map(x=>Math.max(0,x));const sum=raw.reduce((a,b)=>a+b,0)||1;const vals=raw.map(x=>100*x/sum),p=vals.map(Math.floor);let remaining=100-p.reduce((a,b)=>a+b,0);const order=vals.map((v,i)=>({i,f:v-p[i]})).sort((a,b)=>b.f-a.f||a.i-b.i);for(let k=0;k<remaining;k++)p[order[k].i]++;return p;}

const CARD_ART={"move-10":asset("9766f252355ac457"),"strength-normal":asset("6f89f9043be37cbd"),"serve-hook":asset("341fd91129ed5a2a"),"foot-side":asset("6a80e4ed1855043a"),"serve-backhand":asset("c01485632114e5ba"),"speed-normal":asset("c9e98fef33e395ee"),"move-9":asset("8df127583f02a30d"),"modifier-spin":asset("4e27234df750fe78"),"place-2":asset("366ea6e25eae6d5a"),"foot-reach":asset("91363d611551910d"),"modifier-power":asset("bc422d54c07679fc"),"move-4":asset("27235c91c6ddb390"),"place-3":asset("dd13f1eb61569022"),"move-3":asset("b6c6a0891c2ef51d"),"modifier-normal":asset("3f6eb4d3e888edd2"),"spin-top":asset("a4e68b04928d781e"),"serve-forehand":asset("528477c8e8006569"),"serve-reverse":asset("9244423f2e1b0116"),"foot-normal":asset("7b08e2fd38efc2c3"),"generic-technique":asset("0af2c20a813809c4"),"place-1":asset("1bf93988005602b3"),"spin-none":asset("1142231c514376e7"),"place-5":asset("ef5b8eb3f1ded5bb"),"move-1":asset("1d23f7cab964f921"),"strength-weak":asset("c477dca14d7b2be5"),"place-0":asset("047e67fc5d1f81dc"),"move-0":asset("d6e8b61ae96a17cb"),"speed-slow":asset("3f6eb4d3e888edd2"),"spin-under":asset("1478613ef82e10d9"),"speed-fast":asset("bc422d54c07679fc"),"spin-side":asset("d6a7de9964a8ffe0"),"spin-side-under":asset("87576f59f1e653c0"),"move-2":asset("5c818bc8051beaa3"),"place-4":asset("19d1aea15a211791"),"strength-strong":asset("c3e7dca7b6956434"),"spin-side-top":asset("4a9231376e4a8f33"),"quick-0":asset("d6e8b61ae96a17cb"),"quick-1":asset("291b0b0355fdc877"),"quick-2":asset("4329614a465691e2"),"quick-3":asset("9a8c7422cb1702d8"),"quick-4":asset("29be46f859e9b0b9"),"quick-5":asset("cae899f59f5863d3"),"quick-6":asset("91aad0af028d23e5"),"quick-7":asset("604ad994986f1446"),"quick-8":asset("fcdbdc1baeecbc59"),"quick-9":asset("29be46f859e9b0b9"),"quick-10":asset("a4e840f1dd450266")};
