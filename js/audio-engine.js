import { runtime } from './state.js?v=064';
import { $ } from './dom.js?v=064';
import { audioBank, IMPACT_POOLS, BGM_FILES } from './audio-bank.js?v=064';
// TTT 0.64 — explicit ES module.
runtime.crowdNode40 = null;
export function stopCrowd40(){try{runtime.crowdNode40?.stop()}catch{}runtime.crowdNode40=null}
export function context40(){if(!runtime.sound)return null;try{runtime.audio ||=new (window.AudioContext||window.webkitAudioContext)();runtime.audio.resume();return runtime.audio}catch{return null}}
export function crowd40(big){let a=context40();if(!a||$('mode').value==='quick')return;stopCrowd40();let sr=a.sampleRate,d=big?2.9:2.45,n=Math.floor(sr*d),b=a.createBuffer(2,n,sr);for(let c=0;c<2;c++){let v=b.getChannelData(c);for(let k=0;k<(big?145:98);k++){let at=Math.floor((.04+Math.random()*(d-.15))*sr),len=Math.floor((.025+Math.random()*.035)*sr),gain=(.07+Math.random()*.085)*(c===0?1:.95),prev=0;for(let j=0;j<len&&at+j<n;j++){let raw=Math.random()*2-1,high=raw-prev*.55;prev=raw;v[at+j]+=gain*high*Math.exp(-j/sr*100)*Math.min(1,j/12)}}for(let j=0;j<n;j++){let t=j/sr;v[j]=Math.tanh(v[j])*Math.min(1,t/.18,(d-t)/.38)*.48}}let s=a.createBufferSource();s.buffer=b;s.connect(a.destination);runtime.crowdNode40=s;s.onended=()=>{if(runtime.crowdNode40===s)runtime.crowdNode40=null};s.start()}
export const sound51=audioBank;
export function playSfx51(name,gain=.6,voice=false,rate=1){if(!runtime.sound||runtime.paused||!sound51[name])return;let a=context40();if(!a)return;try{let b=buffers51.get(name);if(!b){let d=sound51[name],raw=d.pcm,n=raw.length/2;b=a.createBuffer(1,n,d.rate);let v=b.getChannelData(0);for(let j=0;j<n;j++){let x=raw[j*2]|(raw[j*2+1]<<8);v[j]=(x>=32768?x-65536:x)/32768}buffers51.set(name,b)}let node=a.createBufferSource(),g=a.createGain();node.buffer=b;node.playbackRate.value=rate;g.gain.value=gain;node.connect(g);g.connect(a.destination);runtime.voiceNodes51.add(node);node.onended=()=>runtime.voiceNodes51.delete(node);node.start();runtime.audioCounts51[name]=(runtime.audioCounts51[name]||0)+1}catch(e){console.warn('SFX',name,e)}}
// Deterministic alternation: audio variations must not consume gameplay RNG.
const impactIndex = Object.create(null);
export function impact40(kind){const type=IMPACT_POOLS[kind]?kind:'hit',pool=IMPACT_POOLS[type],index=impactIndex[type]||0;impactIndex[type]=index+1;const rate=[1,.965,1.035,.985][index%4];const gain=type==='soft'?.28:type==='smash'?.82:type==='table'?.48:type==='net'?.36:.54;playSfx51(pool[index%pool.length],gain,false,rate);}
export function stopVoice51(){for(const n of runtime.voiceNodes51){try{n.stop()}catch{}}runtime.voiceNodes51.clear()}

export const buffers51=new Map();

let bgm=null,bgmKind=null,unlocked=false;
export function unlockBattleMusic(){unlocked=true;syncBattleMusic();}
export function syncBattleMusic(){const kind=runtime.boss52||runtime.st?.target===11?'boss':'normal';const active=unlocked&&runtime.sound&&!runtime.paused&&!document.hidden&&runtime.st&&!runtime.st.over;if(!active){bgm?.pause();return;}if(kind!==bgmKind||!bgm){bgm?.pause();bgm=new Audio(BGM_FILES[kind]);bgm.loop=true;bgm.preload='auto';bgmKind=kind;}bgm.volume=runtime.layerActive43?.10:.25;if(bgm.paused)bgm.play().catch(()=>{});}
export function resetBattleMusic(){if(bgm){bgm.pause();try{bgm.currentTime=0;}catch{}}}
export function battleMusicState(){return {kind:bgmKind,paused:bgm?.paused??true,volume:bgm?.volume??0,loop:bgm?.loop??false};}
