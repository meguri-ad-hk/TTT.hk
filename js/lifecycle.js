import { runtime } from './state.js?v=062r1';
import { $ } from './dom.js?v=062r1';
export function timing(n){return $('mode').value==='quick'?Math.min(180,n):$('mode').value==='standard'?Math.round(n*.72):n}
export function wait(ms,t,sk=true){return new Promise(resolve=>{if(t!==runtime.token)return resolve();let remaining=timing(ms),last=performance.now(),timer;function done(){clearInterval(timer);if(runtime.pending===done)runtime.pending=null;resolve()}timer=setInterval(()=>{let now=performance.now();if(t!==runtime.token)return done();if(!runtime.paused&&!document.hidden)remaining-=now-last;last=now;if(remaining<=0)done()},20);runtime.pending=done})}

export function invalidateLifecycle(){
 runtime.token++;runtime.flightSerial++;const pending=runtime.pending;runtime.pending=null;pending?.();
 return runtime.token;
}
