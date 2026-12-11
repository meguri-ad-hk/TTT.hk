import { runtime } from './state.js?v=064';
import { $ } from './dom.js?v=064';
import { servePreset } from './battle-rules.js?v=064';
import { cinematicArt } from './character.js?v=064';
// TTT 0.64 — explicit ES module.
export function shouldCut39(i,m){if(m.us||runtime.showcase44)return true;let mode=$('cinFreq39').value;if(i===3)return true;let key=runtime.st.p>=runtime.st.target-1||runtime.st.o>=runtime.st.target-1;if(mode==='fast')return key&&(i===0||i>=9);if(mode==='full')return true;let probability=key?.95:i>=9?.9:i>=5?.65:m.p>=65?.65:.35;return ++runtime.cutCounter39%3===0||Math.random()<probability}
export const rotation50={};
export function alternate50(id,variants){const j=rotation50[id]||0;rotation50[id]=j+1;return variants[j%variants.length]}
export const plan50=(lines,duration,group='play',role='none')=>({lines,duration,group,role,serve:false});
export function pickVariant(key,variants){const a=(variants||[]).filter(Boolean);return a.length?alternate50(key,a):null;}
export function cutPlan48(i,key=false,celebration=false,shot=null){
 const c=cinematicArt(false),single=(src,duration,group='play')=>src?plan50([[0,src,'',false]],duration,group):null;
 if(celebration)return single(pickVariant('celebration',c.celebration),3000,'point-win');
 if(i>=5&&i<=8){const tech=shot?.serveChoice?.tech||servePreset(i).tech;const p=single(pickVariant('serve-'+tech,c.serveByTech?.[tech]||c.serve),3000);return p?{...p,serve:true}:null;}
 if(i===3){const pair=pickVariant('smash',c.smash)||[];const frames=[pickVariant('focus',c.focusVariants)||c.focus,...pair].filter((x,j,a)=>x&&a.indexOf(x)===j);if(!frames.length)return null;const starts=frames.length===3?[0,2000,4500]:frames.length===2?[0,2500]:[0];return plan50(frames.map((src,j)=>[starts[j],src,'',false]),frames.length===3?7000:frames.length===2?5000:2600,'key','hero');}
 if(i===0)return single(pickVariant('forehand',c.forehand),3200);
 if(i===1)return single(pickVariant('backhand',c.backhand),3000);
 if(i===9)return single(pickVariant('save',c.save),3200);
 if([2,4,10].includes(i)){const role={2:'push',4:'block',10:'lob'}[i];return single(pickVariant(role,c[role])||c.focus,2600);}
 return null;
}
