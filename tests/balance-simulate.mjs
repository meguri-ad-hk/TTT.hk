// v0.62 source formulas, headless adapter for the event-director match transitions.
// Run: node simulate.mjs (from any directory). No browser/animation/audio.
import fs from 'node:fs';
const root=new URL('.',import.meta.url);
const dom={};function elem(id){return dom[id]??=( {value:'',after(){},classList:{remove(){}},set innerHTML(v){}} );}
globalThis.document={getElementById:elem,createElement:()=>elem(Symbol())};
const R=await import('../js/battle-rules.js?v=064');
const S=await import('../js/skill-system.js?v=064');
const {runtime}=await import('../js/state.js?v=064');
const origRandom=Math.random;
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
const profiles=[['balanced','balanced',false],['balanced','forehand',false],['forehand','defense',false],['defense','backhand',false],['balanced','balanced',true]];
const styles=[['all','all'],['fast','chop'],['fast','loop'],['loop','loop'],['chop','all']];
const policies=process.env.POLICIES?.split(',')||['quick-greedy','quick-lookahead','custom-greedy','custom-lookahead'];
const serveChoices=[];for(const tech of ['forehand','backhand','reverse','hook'])for(const spin of ['下旋','上旋','側旋','側下旋','側上旋','不轉'])for(const mod of spin==='不轉'?['weak']:['weak','normal','strong'])for(const foot of ['slow','normal','fast'])for(let place=0;place<6;place++)serveChoices.push({i:5,tech,spin,mod,foot,place});
const util=m=>m.a/100*m.win-(1-m.a/100);
const counts={};const inc=(o,k,v=1)=>o[k]=(o[k]||0)+v;
function enemyDist(b){return S.replyDistribution(b).map(x=>x.i);}
function look(c){return S.tacticalForecast(c.i,c.c,c.m).utility;}
function candidates(policy){let ids=R.options();runtime.armed52=runtime.st.us>=100&&ids.some(i=>S.eligible52(i));if(runtime.armed52)ids=ids.filter(i=>S.eligible52(i));let quick=ids.map(i=>({i,c:null,m:S.forecast(i)}));if(policy.startsWith('quick'))return quick;let all=quick.slice();if(runtime.st.scene==='serve'){for(const c of serveChoices){all.push({i:c.i,c,m:S.forecast(c.i,false,null,c)});}}else for(const i of ids){const l=R.tacLegal(i);for(const [mod] of l.m)for(const [foot] of l.f)for(const place of l.p){if(mod==='normal'&&foot==='normal'&&place===1)continue;const c={i,mod,foot,place};all.push({i,c,m:S.forecast(i,false,runtime.st.ball,c)});}}return all;}
// Cache decisions by exact state attributes used in formula. Bound memory.
const cache=new Map();
function choose(policy){if(policy==='quick-random'){let q=candidates(policy);return q[Math.floor(Math.random()*q.length)];}
let s=runtime.st,b=s.ball;let key=JSON.stringify([policy,elem('ownStyle').value,elem('enemyStyle').value,elem('ownProfile').value,elem('enemyProfile').value,runtime.boss52,s.scene,s.sta,s.opp,s.recovery,s.enemyRecovery,s.us>=100,s.usEnemy>=100,b?.spin,b?.speed,b?.pos,b?.depth,b?.height,b?.serve,b?.sideDirection]);let found=cache.get(key);if(found){runtime.armed52=found.armed;return found.choice;}
let a=candidates(policy);let best=a[0];if(policy.endsWith('lookahead')){
// Screen top 16 immediate utility plus best candidate for each spin/depth/position/tech category.
// This is an approximate 2-shot policy, not an exhaustive optimal player.
let ranked=a.map(c=>({c,u:util(c.m)})).sort((x,y)=>y.u-x.u);let group=new Map();for(const x of ranked){let c=x.c.c,k=c?`${x.c.i}|${c.spin||c.mod}|${c.tech||c.foot}|${c.place}`:`quick${x.c.i}`;if(!group.has(k))group.set(k,x.c);}
let shortlist=new Set([...ranked.slice(0,16).map(x=>x.c),...a.filter(c=>!c.c)]);let bySpin=new Map();for(const c of group.values()){let x=c.c,k=x?`${c.i}|${x.spin||x.mod}|${x.place>=3?'short':'long'}`:`q${c.i}`;if(!bySpin.has(k))bySpin.set(k,c);}for(const c of bySpin.values())shortlist.add(c);let val=-Infinity;for(const c of shortlist){let u=look(c);if(u>val+1e-12){best=c;val=u;}}
}else {let val=-Infinity;for(const c of a){let u=util(c.m)-.006*c.m.c-.0008*(c.m.next||0);if(u>val+1e-12){val=u;best=c;}}}
if(cache.size>150000)cache.clear();cache.set(key,{armed:runtime.armed52,choice:best});return best;}
function match(policy,pr,st,seed,agg){Math.random=rng(seed);[elem('ownProfile').value,elem('enemyProfile').value,runtime.boss52]=pr;[elem('ownStyle').value,elem('enemyStyle').value]=st;runtime.armed52=false;runtime.st={p:0,o:0,sta:100,opp:100,r:0,target:Number(process.env.TTT_TARGET||5),scene:'serve',ball:null,recovery:0,enemyRecovery:0,us:0,usEnemy:0};let s=runtime.st,shots=0,points=0,maxRally=0;
function shot(i,m,enemy){shots++;let side=enemy?'enemy':'player',field=enemy?'usEnemy':'us';inc(agg.events,`${side}:${i}`);if(m.us){inc(agg.events,`${side}:us:${i}`);s[field]=0;if(!enemy)runtime.armed52=false;}if(enemy)s.opp=R.clamp?R.clamp(s.opp-m.c,0,100):Math.max(0,s.opp-m.c);else s.sta=Math.max(0,s.sta-m.c);let r=R.resolveShot(i,m);let b=R.outgoingBall(i,m);if(!r.fail&&!m.us&&(!enemy||runtime.boss52))s[field]=Math.min(100,s[field]+(i>=9?18:12));inc(agg.outcomes,`${side}:${r.kind}`);return {r,b};}
while(!(Math.max(s.p,s.o)>=s.target&&Math.abs(s.p-s.o)>=2)){if(points>=300)throw Error('match exceeded 300 points '+JSON.stringify({policy,pr,st,seed,s}));s.r=0;s.recovery=s.enemyRecovery=0;s.ball=null;s.scene='serve';let n=s.p+s.o,own=n>=2*(s.target-1)?n%2===0:Math.floor(n/2)%2===0;let winner=null;
if(!own){let i=S.chooseEnemyServe(),m=S.forecast(i,true,null),{r,b}=shot(i,m,true);s.enemyRecovery=m.next||0;if(r.fail||r.win)winner=r.fail;else{s.ball=b;s.scene='receive';}}
while(winner===null){if(s.r++>=300)throw Error('rally exceeded 300 player contacts');let c=choose(policy);inc(agg.choices,c.c?`custom:${c.i}`:`quick:${c.i}`);if(c.c){inc(agg.config,c.i>=5&&c.i<=8?`serve:${c.c.tech}:${c.c.spin}:${c.c.mod}:${c.c.foot}:${c.c.place}`:`response:${c.i}:${c.c.mod}:${c.c.foot}:${c.c.place}`);}
let {r,b}=shot(c.i,c.m,false);s.recovery=c.m.next||0;if(r.fail||r.win){winner=!r.fail;break;}let i=S.chooseEnemy(b);if(process.env.ENEMY_GREEDY==='1'){let best=-Infinity;for(const j of enemyDist(b)){let x=S.forecast(j,true,b),u=util(x)-.006*x.c-.0008*(x.next||0);if(u>best){best=u;i=j;}}}let m=S.forecast(i,true,b);s.enemyRecovery=m.next||0;let e=shot(i,m,true);if(e.r.fail||e.r.win){winner=e.r.fail;break;}s.ball=e.b;s.scene=R.nextScene(e.b,s.sta);}
if(winner)s.p++;else s.o++;points++;maxRally=Math.max(maxRally,s.r);s.sta=R.recoverBetweenPoints(s.sta);s.opp=R.recoverBetweenPoints(s.opp);}
agg.matches++;agg.wins+=s.p>s.o;agg.p+=s.p;agg.o+=s.o;agg.shots+=shots;agg.points+=points;agg.sta+=s.sta;agg.oppSta+=s.opp;agg.maxRally=Math.max(agg.maxRally,maxRally);return [s.p,s.o,shots,points,s.sta,s.opp,maxRally];}
function blank(){return {matches:0,wins:0,p:0,o:0,shots:0,points:0,sta:0,oppSta:0,maxRally:0,events:{},outcomes:{},choices:{},config:{}};}
let cells=[],rows=['policy,profile,style,seed,player_score,opponent_score,shots,points,player_sta,opponent_sta,max_player_contacts'];let start=Date.now();let N=Number(process.env.N||100);for(const policy of policies){for(let p=0;p<profiles.length;p++)for(let s=0;s<styles.length;s++){let a=blank();for(let k=0;k<N;k++){let seed=123456+p*50000+s*1000+k;let row=match(policy,profiles[p],styles[s],seed,a);rows.push([policy,p,s,seed,...row].join(','));}cells.push({policy,profile:profiles[p],style:styles[s],...a});}console.log(policy,((Date.now()-start)/1000).toFixed(1)+'s', 'cache',cache.size);}
Math.random=origRandom;fs.writeFileSync(new URL((process.env.TAG?process.env.TAG+'-':'')+'matches.csv',root),rows.join('\n')+'\n');fs.writeFileSync(new URL((process.env.TAG?process.env.TAG+'-':'')+'results.json',root),JSON.stringify({version:'0.64',seedBase:123456,N,serveConfigs:serveChoices.length,cells,elapsedSeconds:(Date.now()-start)/1000},null,2));
