import { runtime } from './state.js?v=064';
import { $, clamp } from './dom.js?v=064';
import { tacKeysByIndex } from './game-config.js?v=064';
// TTT 0.64 — explicit ES module.
// Stamina values are expressed in HUD units for all shot families and both sides.
export const STAMINA_RULES=Object.freeze({costScale:1.8,betweenPoints:0.35});
export function recoverBetweenPoints(sta){return clamp(sta+STAMINA_RULES.betweenPoints,0,100);}
export const moves=[{n:'正手拉球',p:76,a:86,c:.5,e:'強上旋',i:'spin',art:0},{n:'反手快撥',p:60,a:93,c:.2,e:'快攻',i:'fast',art:1},{n:'搓球',p:29,a:97,c:.2,e:'下旋限制',i:'back',art:2},{n:'扣殺',p:91,a:72,c:.8,e:'直接得分',i:'up',art:3},{n:'擋球',p:38,a:96,c:.1,e:'穩定回球',i:'shield',art:4},{n:'下旋發球',p:48,a:94,c:.2,e:'限制進攻',i:'back',art:5},{n:'逆旋發球',p:64,a:89,c:.3,e:'搶攻',i:'spin',art:6},{n:'快長發球',p:72,a:85,c:.4,e:'壓縮反應',i:'fast',art:7},{n:'短球發球',p:31,a:97,c:.1,e:'限制進攻',i:'shield',art:8},{n:"極限救球",p:18,a:54,c:1.2,e:"勉強到枱",i:"shield",art:4},{n:"高球救援",p:12,a:72,c:.6,e:"高吊回球",i:"up",art:4}];
export function classify(b){if(b.serve)return 'receive';if(b.height==='偏高')return 'chance';if(b.depth==='短球'&&b.spin.includes('下旋'))return 'short';if(b.speed>=75||b.pos.includes('大角')&&b.speed>=58)return 'pressure';if(b.speed<50&&!b.spin.includes('強'))return 'counter';return 'normal'}
export function access(b,sta){if(!b||b.serve)return {level:'normal',winner:0};let q=b.speed+(b.pos.includes('大角')?18:0)+(b.height==='偏低'?8:-20)+(b.spin.includes('強')?8:0)+(100-sta)*.26;return {level:q>=102?'emergency':q>=78?'pressure':'normal',winner:clamp((q-94)*.012,0,.65)}}
export function options(){return runtime.st.scene==='serve'?[5,6,7,8]:runtime.st.scene==='emergency'?[9,10]:runtime.st.scene==='pressure'?[4,9,10]:runtime.st.scene==='short'?[0,1,2,4]:[0,1,2,3]}
export function replyOptions(b,sta){const level=access(b,sta).level;if(level==='emergency')return [9,10];if(level==='pressure')return [4,9,10];if(b.height==='偏高')return [0,1,3,4];if(b.depth==='短球')return [0,1,2,4];return [0,1,2,3,4];}
export const tacticalProfiles={balanced:[60,60,60,60,60],forehand:[88,48,80,86,65],backhand:[72,58,88,77,81],defense:[48,90,72,88,85]}, tacticalKeys=['attack','defense','speed','skill','stable'], tacticalNames=['攻擊','防守','速度','技巧','穩定'];
export const tacticalMoves={loop:['正手拉球',86,72,.5,.20,22],drive:['反手快撥',93,60,.2,.14,9],push:['搓球',97,30,.2,.025,5],smash:['扣殺',74,88,.8,.40,28],block:['擋球',94,38,.1,.035,4],dive:['極限救球',54,18,1.2,0,35],lob:['高球救援',72,12,.6,0,18]};
export const tacticalMastery=(profile,t,playStyle='all')=>{const base=profile==='forehand'&&['loop','smash'].includes(t)?92:profile==='backhand'&&['drive','block'].includes(t)?92:profile==='defense'&&['push','block','lob','dive'].includes(t)?92:profile==='balanced'?60:52;const affinity={fast:['drive','smash'],loop:['loop'],chop:['push','block','lob','dive']}[playStyle];return clamp(base+(affinity?(affinity.includes(t)?6:-3):0),0,100);};
export function tacticalCalc(a,e,t,c,s,m,f,p,st,rec,master,style,enemySt){let [n,base,pow,cost,kill,recBase]=tacticalMoves[t];let difficulty={normal:0,chance:-12,short:12,pressure:18,emergency:12}[c];let wide=s.includes('wide'), back=s.includes('back'), short=p>=3, angle=p===0||p===2, spin=m==='spin',power=m==='power',step=f==='side',reach=f==='reach';let fit=(c==='short'&&t==='push'?15:0)+(c==='chance'&&t==='smash'?8:0)+(back&&t==='drive'?4:0)-(back&&t==='loop'&&!step?12:0)-(s.includes('front')&&t==='drive'?9:0)-(c==='short'&&t==='loop'?13:0);let special=(master-60)*.27;let penalty=(spin?15*(1-a.skill/150):0)+(power?17*(1-a.attack/170):0)+(step?21*(1-a.speed/150):0)+(reach?8*(1-a.speed/150):0)+(angle?16*(1-a.skill/150):0)+(short?13*(1-a.skill/150):0)+(short&&['smash','dive','lob'].includes(t)?24:0)+(wide&&!reach&&!step?8:0);let accuracy=clamp(base-difficulty+fit+special+(a.stable-60)*.24+(a.skill-60)*.17+(['block','dive','lob'].includes(t)?(a.defense-60)*.35:0)-penalty-rec*.25-(100-st)*.18,5,99);let quality=clamp(pow+(a.attack-60)*.28+special*.6+(spin?10:0)+(power?15:0)+(step?10:0)+(angle?8:0)-(short?12:0)-difficulty*.25,5,100);let conditional=kill+(quality-pow)*.004+(angle?.07:0)+(spin?.035:0)+(power?.06:0)-(e.defense-60)*.0025-(e.speed-60)*.0018+(100-enemySt)*.0015;if(['dive','lob'].includes(t))conditional=0;conditional=clamp(conditional,0,.85);let energy=(cost+(spin?.2:0)+(power?.3:0)+(step?.6:0)+(reach?.3:0)+(angle||short?.1:0))*clamp(1-(master-60)*.007,.65,1.3);let next=clamp(recBase+(step?28:0)+(reach?12:0)+(power?10:0)+(spin?5:0)-(a.speed-60)*.45-(master-60)*.24,0,85);return {accuracy,quality,conditional,point:accuracy*conditional,energy,next}}
export function tacAttrs(style,enemy=false){let mult=advantage(enemy)?1.1:1;return Object.fromEntries(tacticalKeys.map((k,i)=>[k,Math.round(tacticalProfiles[style][i]*mult*10)/10]))}
export function tacStyle(enemy){return $(enemy?'enemyProfile':'ownProfile').value||'balanced'}
export function tacSituation(b,enemy,state=runtime.st){if(!b)return 'normal';let ac=access(b,enemy?state.opp:state.sta);return ac.level==='emergency'?'emergency':ac.level==='pressure'?'pressure':b.depth==='短球'?'short':b.height==='偏高'?'chance':'normal'}
export function tacSide(b){return !b?'middle':b.pos==='反手大角'?'wideback':b.pos==='正手大角'?'widefront':b.pos.includes('反手')?'back':b.pos.includes('正手')?'front':'middle'}
export function baseForecast(i,enemy=false,b=runtime.st.ball,choice=null,state=runtime.st){
 if(i>=5&&i<=8)return serveForecast(i,enemy,choice,state);
 const k=tacKeysByIndex[i],c=choice||{mod:'normal',foot:'normal',place:1};
 const style=tacStyle(enemy),opp=tacStyle(!enemy),a=tacAttrs(style,enemy),e=tacAttrs(opp,!enemy),sta=enemy?state.opp:state.sta,enemySta=enemy?state.sta:state.opp,rec=enemy?state.enemyRecovery||0:state.recovery||0;
 const situation=tacSituation(b,enemy,state),r=tacticalCalc(a,e,k,situation,tacSide(b),c.mod,c.foot,c.place,sta,rec,tacticalMastery(style,k,actualStyle(enemy)),style,enemySta);
 // Continuous spin and pace pressure, including ordinary rallies; defense is less sensitive to raw pace.
 const strength=b?.spin?.startsWith('強')?1:b?.spin?.startsWith('中')?.55:b?.spin==='不轉'?0:.25;
 const sidespin=b?.spin?.includes('側')?1:0,under=b?.spin?.includes('下旋')?1:0,pace=clamp(((b?.speed||40)-45)/55,0,1);
 const precision=clamp(1-(a.skill-60)/100,.6,1.3);
 const sideFit=b?.serve&&sidespin&&b.sideDirection?(b.sideDirection==='backhand'&&['drive','block'].includes(k)||b.sideDirection==='forehand'&&k==='loop'?-1.5:1.5)*strength*precision:0;
 const receive=sideFit+(strength*(under?(k==='push'?1:k==='loop'?4:k==='smash'?12:7):k==='block'?2:4)+sidespin*5)*precision+pace*(['block','dive','lob'].includes(k)?2:5);
 const hit=Math.round(clamp(r.accuracy-receive-(b?.serve&&b.depth==='短球'&&k!=='push'?4:0),5,99));
 const p=Math.round(r.quality);return {...moves[i],p,a:hit,c:r.energy*STAMINA_RULES.costScale,win:r.conditional,point:Math.round(hit*r.conditional),next:r.next,tactics:c};
}
// Shot descriptors are generated once by this model, shared by gameplay and forecast.
export function outgoingBall(i,m){
 const c=m.serveChoice||m.tactics,positions=['反手大角','中路','正手大角','反手位','中路','正手位'];
 if(m.serveChoice)return {serveHand:c.tech==='backhand'?'backhand':'forehand',serveTechnique:c.tech==='backhand'||c.tech==='forehand'?'normal':c.tech,sideDirection:c.spin.includes('側')?(['reverse','backhand'].includes(c.tech)?'backhand':'forehand'):null,spin:c.spin==='不轉'?'不轉':({weak:'弱',normal:'中',strong:'強'}[c.mod])+c.spin,speed:m.ballSpeed??m.p,height:'偏低',pos:positions[c.place],depth:c.place>=3?'短球':'長球',serve:true};
 if(i>=9)return {spin:'弱上旋',speed:i===9?24:18,pos:'中路',depth:'長球',height:'偏高',serve:false};
 const spin=c.mod==='spin',power=c.mod==='power',short=c.place>=3;
 const speed=clamp(Math.round(m.p+(power?6:spin?-7:0)-(short?8:0)),15,99),height=m.p<24||i===4&&m.p<34?'偏高':'偏低';
 return {pos:positions[c.place],depth:short?'短球':height==='偏高'?'半出台':'長球',spin:(spin||i===0?'強':power||i===1?'中':'弱')+(i===2?'下旋':'上旋'),speed,height,serve:false};
}
export function nextScene(b,sta){const level=access(b,sta).level;return level!=='normal'?level:classify(b);}

export function servePreset(i){return {i,tech:i===6?'reverse':'forehand',spin:i===5?'下旋':i===6?'側下旋':i===7?'上旋':'不轉',mod:i===8?'weak':'normal',foot:i===7?'fast':i===8?'slow':'normal',place:i===7?1:3}}
export function serveForecast(i,enemy,choice,state=runtime.st){
 const c=choice||servePreset(i),a=tacAttrs(tacStyle(enemy),enemy),e=tacAttrs(tacStyle(!enemy),!enemy),sta=enemy?state.opp:state.sta,short=c.place>=3,angle=c.place%3!==1;
 const spin=c.spin==='不轉'?0:c.mod==='strong'?1:c.mod==='normal'?.55:.2,side=c.spin.includes('側'),under=c.spin.includes('下旋'),top=c.spin.includes('上旋'),fast=c.foot==='fast',slow=c.foot==='slow';
 const tech={forehand:[0,0,0],backhand:[2,1,-2],reverse:[7,5,1],hook:[6,4,0]}[c.tech];
 const profileFit=(c.tech==='backhand'&&tacStyle(enemy)==='backhand'||c.tech==='forehand'&&tacStyle(enemy)==='forehand')?3:0;const playStyle=actualStyle(enemy),styleFit=playStyle==='fast'&&fast||playStyle==='loop'&&spin>=.55&&top||playStyle==='chop'&&short&&under?2:0;const fit=profileFit+styleFit;
 const difficulty=tech[0]+spin*9+(side?2:0)+(fast?8:0)+(angle?5:0)+(short&&fast?16:0)-fit;
 const hit=Math.round(clamp(97-difficulty+(a.skill-60)*.22+(a.stable-60)*.2-(100-sta)*.15,8,99));
 const speed=Math.round(clamp((short?32:56)+(fast?23:slow?-12:0)+tech[2]+(a.attack-60)*.12,15,95));
 const p=Math.round(clamp(speed*.7+spin*18+(side?5:0)+(angle?4:0)+tech[1]+(under&&short?5:0)+(top&&fast?3:0),15,95));
 const win=clamp(.024+spin*.035+(side?.012:0)+(fast?.055:0)+(angle?.012:0)+tech[1]*.002-(e.skill-60)*.0014-(short&&fast?.04:0),.005,.22);
 const cost=.2+spin*.12+(fast?.2:0)+(angle?.04:0);const next=Math.round((fast?14:slow?3:5)+spin*5+tech[0]*.5+(angle?3:0));
 return {...moves[i],n:choice?({forehand:'正手',backhand:'反手',reverse:'正手逆旋',hook:'正手勾手'}[c.tech]+'發球'):moves[i].n,p,a:hit,c:cost*STAMINA_RULES.costScale,win,point:Math.round(hit*win),next,serveChoice:c,ballSpeed:speed};
}
export const styleNames={fast:'快打',loop:'弧圈',chop:'削球',all:'全能'},counters={fast:'chop',chop:'loop',loop:'fast'};
export function actualStyle(enemy){return $(enemy?'enemyStyle':'ownStyle').value}
export function advantage(enemy){return counters[actualStyle(enemy)]===actualStyle(!enemy)}
export function resolveShot(i,m,force=false,forceWin=false){let fail=!force&&Math.random()*100>=m.a,win=!fail&&(forceWin||!force&&Math.random()<m.win);let kind=fail?(Math.random()<(i===2||i===5?.68:i===3||i===7?.27:.5)?'net':'out'):win?'winner':'continue';return {fail,win,kind}}
export function flightGeometry(from,q,enemy,i,r){
 const x=from.x,y=from.y,mid=(x+q.x)/2,arc=i===10?95:45,serve=i>=5&&i<=8,ownY=enemy?193:294,netY=223;let prefix=`M${x} ${y}`;const marks=[];
 if(serve){prefix+=` Q${(x+mid)/2} ${Math.min(y,ownY)-22} ${mid} ${ownY}`;marks.push({path:prefix,kind:'table'});}
 const sx=serve?mid:x,sy=serve?ownY:y;
 if(r.kind==='net'){let nx=Math.max(90,Math.min(270,(sx+q.x)/2)),endY=enemy?188:302;const touch=prefix+` Q${(sx+nx)/2} ${Math.min(sy,netY)-35} ${nx} ${netY-12}`;marks.push({path:touch,kind:'net'});return {x:nx,y:endY,path:touch+` Q${nx+(enemy?-12:12)} ${netY+9} ${nx} ${endY}`,marks};}
 if(r.kind==='out'){let ex=q.x<180?-22:382,ey=enemy?348:125;return {x:ex,y:ey,path:prefix+` Q${(sx+ex)/2} ${Math.min(sy,ey)-60} ${ex} ${ey}`,marks};}
 const p=prefix+` Q${(sx+q.x)/2} ${Math.min(sy,q.y)-arc} ${q.x} ${q.y}`;marks.push({path:p,kind:'table'});
 if(r.win){let ex=Math.max(-15,Math.min(375,q.x+(q.x<180?-48:48))),ey=enemy?355:132;return {x:ex,y:ey,path:p+` Q${q.x} ${q.y-42} ${ex} ${ey}`,marks};}
 return {x:q.cx,y:q.cy,path:p+` Q${q.x+(enemy?4:-4)} ${q.y-25} ${q.cx} ${q.cy}`,marks};
}

export function tacLegal(i){let k=tacKeysByIndex[i],c=runtime.st.ball?.serve?'normal':tacSituation(runtime.st.ball,false),side=tacSide(runtime.st.ball),m=[['normal','正常']],f=[['normal','正常站位']];if(!k)return {m,f,p:[1]};if(!['pressure','emergency'].includes(c)){if(['loop','drive','push'].includes(k))m.push(['spin','加轉']);if(['loop','drive','smash'].includes(k))m.push(['power','加力']);if(k==='loop'&&side.includes('back')&&c!=='short')f.push(['side','拼步側身'])}if(side.includes('wide')&&!['dive','lob'].includes(k))f.push(['reach','跨步']);return {m,f,p:['dive','lob'].includes(k)?[1]:k==='smash'?[0,1,2]:[0,1,2,3,4,5]}}
