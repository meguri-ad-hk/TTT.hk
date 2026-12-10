import { pick } from './game-config.js?v=062r1';
import { runtime } from './state.js?v=062r1';
import { access, actualStyle, baseForecast, moves, normalEnemyChoice } from './battle-rules.js?v=062r1';
// TTT 0.62 — explicit ES module.
export const US52={fast:{ids:[1,3],power:1.6,accuracy:16,win:.20},loop:{ids:[0],power:1.65,accuracy:16,win:.22},chop:{ids:[2,4,9,10],power:1.35,accuracy:25,win:.08},all:{ids:[0,1,2,3,4,9,10],power:1.4,accuracy:12,win:.12}};
export const eligible52=(i,enemy=false)=>US52[actualStyle(enemy)].ids.includes(i);
export const gauge52=enemy=>enemy?(runtime.st.usEnemy||0):(runtime.st.us||0);
export function buff52(m,i,enemy){let u=US52[actualStyle(enemy)];let p=Math.min(160,Math.round(m.p*u.power)),a=Math.min(99,m.a+u.accuracy),win=Math.min(.9,m.win+(i>=9?0:u.win));return {...m,n:usName53(i,enemy),p,a,win,point:Math.round(a*win),us:true};}
export function forecast(i,enemy=false,b=runtime.st.ball,choice=null){let m=baseForecast(i,enemy,b,choice);return eligible52(i,enemy)&&gauge52(enemy)>=100&&(enemy?runtime.boss52:runtime.armed52)?buff52(m,i,enemy):m}
export const US_NAMES53={fast:{1:'疾風快擊',3:'雷霆一閃'},loop:{0:'破空弧旋'},chop:{2:'逆旋切擊',4:'不動之壁',9:'絕境反擊',10:'迴天救援'},all:{0:'極致弧旋',1:'瞬影快擊',2:'精準切擊',3:'破陣一擊',4:'無隙防守',9:'絕地救援',10:'逆境迴球'}};
export function usName53(i,enemy=false){return US_NAMES53[actualStyle(enemy)]?.[i]||moves[i].n;}

export function chooseEnemy(b){let normal=normalEnemyChoice(b);if(!runtime.boss52||gauge52(true)<100)return normal;let legal=access(b,runtime.st.opp).level==='emergency'?[9,10]:access(b,runtime.st.opp).level==='pressure'?[4,9,10]:b.height==='偏高'?[3,0,1,4]:b.depth==='短球'?[2,1,4]:[0,1,3,4];let allowed=legal.filter(i=>eligible52(i,true));return allowed.length?pick(allowed):normal}
