/* TTT public playtest progression model. */
(function(root){'use strict';
// Public match registry only; full story remains in the archived RC2 source.
const STAGES=[{id:'ssp01',location:'',title:'公開試玩',opponent:'Lena',style:'弧圈',match:{opponent:'npc',level:1,isSpecial:false,name:'Lena',style:'loop',profile:'balanced',hand:'right',us:false},xp:60,mp:2,conditions:[]}];
const betaProfile=Object.freeze({id:'public-beta2',match:Object.freeze({target:6,gamesToWin:1,shotsToCharge:3,serveRotation:2}),presentation:Object.freeze({profile:'manual',maxCut:3200,ordinaryCut:true,sharedUltimate:false}),audioDefault:true,urBonus:10});
const matchRules=betaProfile.match;
function nextCharge(before,used){if(used)return 0;const n=matchRules.shotsToCharge;return Math.round(100*Math.min(n,Math.round(before*n/100)+1)/n);}
const cfg={maxMP:10,xpPerLevel:100,trainingCost:2,trainingGain:1,firstWinTP:2,starter:{attack:60,defense:60,speed:60,skill:60,stable:60},equipment:{starter:{name:'初心球拍',attack:0,art:'unverified'},control:{name:'控制型球拍',attack:2,stable:2,art:'pending'},attack:{name:'進攻型球拍',attack:4,art:'pending'},ur:{name:'試煉之魂',attack:betaProfile.urBonus,defense:betaProfile.urBonus,speed:betaProfile.urBonus,skill:betaProfile.urBonus,stable:betaProfile.urBonus,art:'item-ur'}}};
const fresh=()=>({schema:1,level:1,xp:0,mp:10,tp:4,training:{...cfg.starter},equipment:'starter',urClaimed:false,cleared:[],stars:{},discovered:[],attempt:null,settled:[]});
const clone=s=>JSON.parse(JSON.stringify(s));
const unlocked=(s,i)=>i===0||s.cleared.includes(STAGES[i-1].id);
function addXP(s,n){s.xp+=n;while(s.xp>=cfg.xpPerLevel*s.level){s.xp-=cfg.xpPerLevel*s.level;s.level++;s.mp=cfg.maxMP;}return s;}
function train(s,k){if(!Object.hasOwn(cfg.starter,k)||s.tp<cfg.trainingCost||s.training[k]>=99)return false;s.tp-=cfg.trainingCost;s.training[k]+=cfg.trainingGain;return true;}
function claimUR(s){if(s.urClaimed)return false;s.urClaimed=true;return true;}
function equip(s,k){if(!Object.hasOwn(cfg.equipment,k)||(k==='ur'&&!s.urClaimed))return false;s.equipment=k;return true;}
function stats(s){let a={...s.training};for(const k of Object.keys(a))a[k]=Math.min(99,a[k]+(cfg.equipment[s.equipment][k]||0));return a;}
function start(s,i){if(!STAGES[i]||!unlocked(s,i)||s.mp<STAGES[i].mp||s.attempt)return false;s.mp-=STAGES[i].mp;s.attempt={id:STAGES[i].id,token:'review-'+(s.settled.length+1)};return true;}
function discover(s,id){if(STAGES.some(x=>x.id===id)&&!s.discovered.includes(id))s.discovered.push(id);}
function settle(s,r){if(!s.attempt||r.token!==s.attempt.token||s.settled.includes(r.token))return {ok:false};let stage=STAGES.find(x=>x.id===s.attempt.id),won=r.win===true,first=won&&!s.cleared.includes(stage.id);s.settled.push(r.token);s.attempt=null;if(won){const stars=1+Number(r.condition2===true)+Number(r.condition3===true);s.stars[stage.id]=Math.max(s.stars[stage.id]||0,stars);if(first){s.cleared.push(stage.id);s.tp+=cfg.firstWinTP;addXP(s,stage.xp);}}return {ok:true,first,xp:first?stage.xp:0,tp:first?cfg.firstWinTP:0};}
function validate(s){return s&&s.schema===1&&Number.isInteger(s.level)&&s.level>=1&&s.level<=10000&&Number.isInteger(s.xp)&&s.xp>=0&&s.xp<cfg.xpPerLevel*s.level&&Number.isInteger(s.mp)&&s.mp>=0&&s.mp<=cfg.maxMP&&Number.isInteger(s.tp)&&s.tp>=0&&Object.hasOwn(cfg.equipment,s.equipment)&&(s.equipment!=='ur'||s.urClaimed===true)&&Object.keys(cfg.starter).every(k=>Number.isInteger(s.training?.[k])&&s.training[k]>=60&&s.training[k]<=99)&&['cleared','discovered'].every(k=>Array.isArray(s[k])&&s[k].every(id=>STAGES.some(x=>x.id===id)))&&Array.isArray(s.settled)&&s.settled.every(x=>typeof x==='string')&&s.stars&&Object.values(s.stars).every(x=>Number.isInteger(x)&&x>=1&&x<=3)&&(!s.attempt||(STAGES.some(x=>x.id===s.attempt.id)&&typeof s.attempt.token==='string'));}
/* Candidate adaptation model only, never silently installed in R17. Last 6 non-serve actions; low cap. */
function adaptation(history,style,level='normal'){let h=history.slice(-6),count=h.filter(x=>x===style).length;let cap={normal:4,elite:7,boss:10}[level]||4;return Math.min(cap,Math.max(0,count-2)*cap/4);}
function outcome(acc,conditional){let a=Math.min(100,Math.max(0,acc))/100,b=Math.min(1,Math.max(0,conditional));return {win:a*b,continue:a*(1-b),fail:1-a};}
const api={STAGES,betaProfile,matchRules,nextCharge,cfg,fresh,clone,unlocked,addXP,train,claimUR,equip,stats,start,discover,settle,validate,adaptation,outcome};if(typeof module!=='undefined')module.exports=api;else root.TTT=api;
})(typeof window!=='undefined'?window:globalThis);
