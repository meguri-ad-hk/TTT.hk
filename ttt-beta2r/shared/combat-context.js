/* TTT Contextual Combat Engine v1.0 — deterministic, renderer-independent model. */
(function(root){'use strict';
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
const home=()=>({x:0,z:.55});
const zone=b=>Number.isInteger(b?.zone)&&b.zone>=0&&b.zone<6?b.zone:((b?.pos||'').includes('反手')?0:(b?.pos||'').includes('正手')?2:1)+(b?.depth==='短球'?3:0);
// Coordinates are receiver-relative (forehand positive), for either handedness. Renderer maps these to screen.
const target=z=>({x:[-.78,0,.78][z%3],z:z>=3?.08:.85});
const position=(s,enemy)=>s?.[enemy?'enemyPosition':'ownPosition']||home();
const history=(s,enemy)=>s?.[enemy?'enemyHistory':'ownHistory']||[];
const spinOf=b=>({strength:b?.spin==='不轉'?0:b?.spin?.startsWith('強')?1:b?.spin?.startsWith('中')?.6:.25,under:!!b?.spin?.includes('下旋'),side:!!b?.spin?.includes('側')});
const distance=(a,b)=>Math.hypot(a.x-b.x,(a.z-b.z)*1.05);
function anticipated(s,enemy){const p=position(s,enemy),h=history(s,!enemy).slice(-6);if(h.length<3)return p;const counts=Array(6).fill(0);h.forEach(z=>counts[z]++);const n=Math.max(...counts),t=target(counts.indexOf(n)),w=clamp((n-2)*.055,0,.22);return {x:p.x+(t.x-p.x)*w,z:p.z+(t.z-p.z)*w};}
function pressure(b,a,sta,s,enemy){if(!b)return {level:'normal',load:0,travel:0};const t=target(zone(b)),p=anticipated(s,enemy),travel=distance(p,t),spin=spinOf(b),pace=clamp((b.speed||40)/100,0,1),rec=s?.[enemy?'enemyRecovery':'recovery']||0;const mobility=clamp(.72+(a.speed-60)*.012-(100-sta)*.003-rec*.003,.35,1.3);const time=clamp(1.15-pace*.58+(b.height==='偏高'?.22:0),.48,1.35);const load=clamp(travel/(mobility*time)*.48+pace*.32+spin.strength*.09+(spin.side?.06:0),0,2.2);return {load,travel,level:load>1.30?'emergency':load>.94?'pressure':'normal'};}
const traits={loop:{power:72,acc:88,cost:.5,rec:20,side:.55,under:3,top:1,short:12},drive:{power:60,acc:92,cost:.25,rec:10,side:-.55,under:11,top:2,short:8},push:{power:30,acc:96,cost:.2,rec:5,side:0,under:0,top:8,short:-4},smash:{power:88,acc:76,cost:.8,rec:28,side:.35,under:18,top:5,short:20},block:{power:38,acc:96,cost:.12,rec:5,side:0,under:10,top:0,short:4},dive:{power:20,acc:75,cost:1.1,rec:32,side:0,under:5,top:3,short:3},lob:{power:17,acc:83,cost:.65,rec:18,side:0,under:5,top:3,short:4}};
function execute({a,t,b,choice,sta,s,enemy,master}){const v=traits[t],z=choice.place,short=z>=3,edge=z%3!==1,inc=target(zone(b)),out=target(z),pr=pressure(b,a,sta,s,enemy),sp=spinOf(b),high=b?.height==='偏高',low=b?.height==='偏低',shortIn=b?.depth==='短球',def=['block','dive','lob','push'].includes(t),power=choice.mod==='power',spin=choice.mod==='spin',step=choice.foot==='side',reach=choice.foot==='reach';
 // Contact direction in striker-local coordinates; opposite-end receiver coordinates are mirrored for same handedness by adapter.
 const cross=Math.abs(inc.x-(choice.contactX??-out.x));const sideMismatch=Math.abs(inc.x-v.side);const control=clamp(1-(a.skill-60)*.009,.65,1.35),footHelp=step?.27:reach?.18:0;
 const effort=Math.max(0,pr.load-footHelp-(def?.23:0));
 const spinPenalty=sp.strength*(sp.under?v.under:v.top)+(sp.side?5*sp.strength:0);
 const placementPenalty=(edge?4:0)+(short?3:0)+cross*(short?4.5:3.2)+((short&&power)?12:0)+((short&&t==='smash')?18:0);
 const timing=(high&&t==='smash'?-13:low&&t==='smash'?11:0)+(shortIn?v.short:0)+sideMismatch*(v.side===0?1.5:6)*(step?.5:1);
 const accuracy=clamp(v.acc+(a.stable-60)*.34+(a.skill-60)*.26+(master-60)*.16+(def?(a.defense-60)*.32:0)-((effort*11+Math.max(0,effort-.9)*17)+spinPenalty+placementPenalty+timing+(power?9:0)+(spin?6:0))*control-(100-sta)*.15,5,99);
 const quality=clamp(v.power+(a.attack-60)*.47+(master-60)*.12+(power?13:0)+(spin?3:0)-(short?15:0)-effort*8-(100-sta)*.06+(high&&t==='smash'?6:0),5,100);
 const energy=(v.cost+pr.travel*.23+(power?.3:0)+(spin?.15:0)+(step?.45:0)+(reach?.25:0))*1.8;
 const next=clamp(v.rec+pr.travel*15+(step?16:0)+(reach?7:0)+(power?8:0)-(a.speed-60)*.40,0,85);
 return {accuracy,quality,energy,next};}
function directWin(b,e,sta,s,enemy,power){const pr=pressure(b,e,sta,s,enemy),sp=spinOf(b);const stress=pr.load;const hazard=-4.1+stress*2.35+(power-45)*.020+sp.strength*.32-(e.defense-60)*.025-(e.skill-60)*.013+(100-sta)*.008-(b.height==='偏高'?.65:0);return clamp(1/(1+Math.exp(-hazard)),.008,.68);}
function after(s,m,enemy,incoming,outgoing){const k=enemy?'enemyPosition':'ownPosition',h=enemy?'enemyHistory':'ownHistory',rec=enemy?'enemyRecovery':'recovery',sta=enemy?'opp':'sta',p=incoming?target(zone(incoming)):home(),retain=clamp(.30+(m.next||0)*.009,.3,.88);return {...s,[k]:{x:p.x*retain,z:home().z+(p.z-home().z)*retain},[h]:[...history(s,enemy),zone(outgoing)].slice(-6),[rec]:m.next||0,[sta]:clamp(s[sta]-m.c,0,100)};}
function resetPoint(s,resetHistory=false){s.ownPosition=home();s.enemyPosition=home();if(resetHistory){s.ownHistory=[];s.enemyHistory=[];}return s;}
root.TTTCombat=Object.freeze({version:'context-v1',home,zone,target,position,pressure,execute,directWin,after,resetPoint,traits,anticipated});
})(typeof globalThis!=='undefined'?globalThis:this);
