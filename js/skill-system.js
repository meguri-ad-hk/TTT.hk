import { runtime } from './state.js?v=064';
import { actualStyle, baseForecast, moves, replyOptions, outgoingBall, nextScene } from './battle-rules.js?v=064';
// TTT 0.64 — explicit ES module.
export const US52={fast:{ids:[1,3],power:1.6,accuracy:16,win:.20},loop:{ids:[0],power:1.65,accuracy:16,win:.22},chop:{ids:[2,4,9,10],power:1.35,accuracy:25,win:.08},all:{ids:[0,1,2,3,4,9,10],power:1.4,accuracy:12,win:.12}};
export const eligible52=(i,enemy=false)=>US52[actualStyle(enemy)].ids.includes(i);
export const gauge52=enemy=>enemy?(runtime.st.usEnemy||0):(runtime.st.us||0);
export function buff52(m,i,enemy){let u=US52[actualStyle(enemy)];let p=Math.min(160,Math.round(m.p*u.power)),a=Math.min(99,m.a+u.accuracy),win=Math.min(.9,m.win+(i>=9?0:u.win));return {...m,n:usName53(i,enemy),p,a,win,point:Math.round(a*win),us:true};}
export function forecast(i,enemy=false,b=runtime.st.ball,choice=null,state=runtime.st){let m=baseForecast(i,enemy,b,choice,state);return eligible52(i,enemy)&&gauge52(enemy)>=100&&(enemy?runtime.boss52:runtime.armed52)?buff52(m,i,enemy):m}
export const US_NAMES53={fast:{1:'疾風快擊',3:'雷霆一閃'},loop:{0:'破空弧旋'},chop:{2:'逆旋切擊',4:'不動之壁',9:'絕境反擊',10:'迴天救援'},all:{0:'極致弧旋',1:'瞬影快擊',2:'精準切擊',3:'破陣一擊',4:'無隙防守',9:'絕地救援',10:'逆境迴球'}};
export function usName53(i,enemy=false){return US_NAMES53[actualStyle(enemy)]?.[i]||moves[i].n;}

// Opponent uses the same shot engine as the forecast. Weighted choice avoids perfect omniscient AI.
function enemyDecisionDistribution(ids,b,state){
 const candidates=ids.map(i=>{const m=forecast(i,true,b,null,state),h=m.a/100,ball=outgoingBall(i,m),scene=nextScene(ball,state.sta),pressure=scene==='emergency'?1:scene==='pressure'?.6:scene==='chance'?-1:scene==='counter'?-.5:0;
  const continuation=h*(1-m.win),intent=(runtime.boss52?.24:.15)*pressure*continuation;
  return {i,m,value:h*m.win-(1-h)+intent-.008*m.c-.001*(m.next||0)};});
 const top=Math.max(...candidates.map(c=>c.value)),focus=runtime.boss52?8:5;let sum=0;for(const c of candidates){c.weight=Math.exp((c.value-top)*focus);sum+=c.weight;}return candidates.map(c=>({...c,prob:c.weight/sum}));
}
export function replyDistribution(b,state=runtime.st){
 let ids=replyOptions(b,state.opp);if(runtime.boss52&&gauge52(true)>=100){const pool=ids.filter(i=>eligible52(i,true));if(pool.length)ids=pool;}
 return enemyDecisionDistribution(ids,b,state);
}
function sampleDecision(d){let x=Math.random();for(const c of d){x-=c.prob;if(x<=0)return c.i;}return d.at(-1).i;}
export function chooseEnemy(b){return sampleDecision(replyDistribution(b));}
export function chooseEnemyServe(){return sampleDecision(enemyDecisionDistribution([5,6,7,8],null,runtime.st));}
// Probabilities before animation. Immediate WIN is already unconditional; next-ball shares are conditional on a continuing rally.
export function tacticalForecast(i,choice=null,m=forecast(i,false,runtime.st.ball,choice)){
 const s=runtime.st,state={...s,sta:Math.max(0,s.sta-m.c),recovery:m.next||0};const h=m.a/100,ownWin=h*m.win,cont=h*(1-m.win);let win=ownWin,loss=1-h,initiative=0,neutral=0,pressure=0;
 const b=outgoingBall(i,m);for(const c of replyDistribution(b,state)){const e=c.m,eh=e.a/100,ew=eh*e.win,q=cont*c.prob;win+=q*(1-eh);loss+=q*ew;const next=outgoingBall(c.i,e),weight=q*eh*(1-e.win),scene=nextScene(next,state.sta);if(scene==='emergency'||scene==='pressure')pressure+=weight;else if(scene==='chance'||scene==='counter')initiative+=weight;else neutral+=weight;}
 const total=initiative+neutral+pressure;const shares=total>1e-10?[initiative,neutral,pressure].map(x=>x/total):[0,0,0];return {win,loss,continuing:total,shares,utility:win-loss+.18*(initiative-pressure)-.006*m.c-.001*(m.next||0)};
}

export function outcomePercentages(next){const raw=[next.win,...next.shares.map(x=>x*next.continuing),next.loss].map(x=>Math.max(0,x));const sum=raw.reduce((a,b)=>a+b,0)||1;const vals=raw.map(x=>100*x/sum),p=vals.map(Math.floor);let remaining=100-p.reduce((a,b)=>a+b,0);const order=vals.map((v,i)=>({i,f:v-p[i]})).sort((a,b)=>b.f-a.f||a.i-b.i);for(let k=0;k<remaining;k++)p[order[k].i]++;return p;}
