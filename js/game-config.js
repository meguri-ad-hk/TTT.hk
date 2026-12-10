import { $ } from './dom.js?v=062r1';
export const scenarios={emergency:["極限救球","DESPERATE SAVE","#ff5059"],serve:['發球','SERVICE','#9dadbf'],receive:['接發球','RECEIVE','#9dadbf'],chance:['機會球','CHANCE BALL','#ffd04f'],pressure:['被壓制','UNDER PRESSURE','#ff5059'],short:['下旋短球','SHORT BACKSPIN','#9dadbf'],counter:['反擊機會','COUNTER CHANCE','#ffd04f'],normal:['相持','RALLY','#9dadbf']};
export function getTargetScore(){return Math.max(5,parseInt($('formatSelect')?.value||'5',10)||5)}
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export const tacKeysByIndex=['loop','drive','push','smash','block',null,null,null,null,'dive','lob'];
export const tacPlaces=['反手大角','中路長球','正手大角','反手短球','中路短球','正手短球'];
export const scenes43=[['smash','機會球扣殺 · KEY 7s'],['serve','特殊發球 · SINGLE 3s'],['drive','正手強攻 · STANDARD'],['rescue','極限救球 · STANDARD'],['score','精彩得分 · 掌聲'],['fault','出界失分 · 裁判'],['key','決勝分 · KEY 7s'],['victory','團隊勝利 · Nagi'],['defeat','團隊落敗 · Nagi'],['growth','統一結算 · 成長']];
export const nagiEvents46=[
 {id:'nagiAnalysis',label:'Nagi · 戰術分析',type:'TACTICAL FOCUS',face:1,lead:'留意她的站位。',hero:'先觀察，再出手。',duration:3500,close:true},
 {id:'nagiWeak',label:'Nagi · 發現弱點',type:'TACTICAL INSIGHT',face:5,lead:'她的反手防守露出了空隙。',hero:'那就是突破口。',duration:4500,close:true,impact:true},
 {id:'nagiPressure',label:'Nagi · 面對壓力',type:'KEEP CALM',face:3,lead:'別被她的節奏牽著走。',hero:'穩住。',duration:4000,close:true},
 {id:'nagiEncourage',label:'Nagi · 決勝鼓勵',type:'MATCH POINT',face:4,lead:'相信自己。',hero:'你做得到。',duration:5000,impact:true},
 {id:'nagiWin',label:'Nagi · 勝利感言',type:'VICTORY',face:2,lead:'看到了嗎？',hero:'你的努力沒有白費。',manual:true},
 {id:'nagiLoss',label:'Nagi · 落敗感言',type:'KEEP GOING',face:0,lead:'記住今天的感覺。',hero:'下次，我們再贏回來。',manual:true}
];
