import { NAGI_PORTRAITS } from './assets.js?v=062r1';
import { teamArt } from './character.js?v=062r1';
import { runtime } from './state.js?v=062r1';
import { $ } from './dom.js?v=062r1';
import { nagiEvents46, pick } from './game-config.js?v=062r1';
import { crowd40, stopCrowd40 } from './audio-engine.js?v=062r1';
import { narrativeCut46, run53 } from './cinematic.js?v=062r1';
import { dispatch } from './commands.js?v=062r1';
// TTT 0.62 — explicit ES module.
let campaignSettlement=null;
export function setCampaignSettlement(hooks){campaignSettlement=hooks;}
export async function postMatch(win){
 if(runtime.teamFlow47)return;
 campaignSettlement?.record(win);
 runtime.teamFlow47=true;const t=runtime.token,el=$('result'),team=$('team41'),src=teamArt(win);
 el.dataset.win=win?'yes':'no';$('resultTitle').textContent=win?'勝利！':'敗北';$('resultStats').innerHTML='';$('again').textContent='比賽結算';team.dataset.win=win?'yes':'no';$('teamArt41').src=src;
 $('teamScore41').textContent=(win?'VICTORY':'DEFEAT')+'  '+runtime.st.p+' : '+runtime.st.o;
 const hide=()=>{team.classList.remove('on');team.setAttribute('aria-hidden','true');stopCrowd40();};
 await run53({kind:win?'match-win':'match-loss',t,eventKey:`${t}:${runtime.pointSerial54}:team-result`,assets:[src],beats:[$('mode').value==='quick'?400:5000],skippable:$('mode').value!=='quick',onStart:()=>{team.classList.add('on');team.setAttribute('aria-hidden','false');if(win)crowd40(true);},onFinish:hide});
 if(t!==runtime.token)return;
 const d={...nagiEvents46[win?4:5],lead:win?'我們做到了。':'今天先到這裡。',hero:win?'下一站，一起走吧。':'下次，我們再贏回來。'};
 await narrativeCut46(d,t);if(t!==runtime.token)return;
 runtime.teamFlow47=false;advancePost();$('result').classList.add('on');
}
export function advancePost(){if(campaignSettlement?.render())return;if(!$('result').dataset.win){dispatch('reset');return;}let win=$('result').dataset.win==='yes', xp=win?60:25,old=win?75:65,final=(old+xp)%100,up=old+xp>=100;$('resultTitle').textContent='比賽結算';$('resultStats').innerHTML=`<div class="resultScore">${runtime.st.p} : ${runtime.st.o}</div><div class="resultGrid"><div><small>最長來回</small><b>${runtime.st.max}</b></div><div><small>平均來回</small><b>${runtime.st.points?(runtime.st.total/runtime.st.points).toFixed(1):'—'}</b></div><div><small>回球命中</small><b>${runtime.st.attempts?Math.round(100*runtime.st.hits/runtime.st.attempts)+'%':'—'}</b></div><div><small>剩餘體力</small><b>${runtime.st.sta.toFixed(1)}</b></div></div><div class="reward43"><div><small>EXP</small><b id="xp43">+0</b></div><div><small>GP</small><b id="gp43">+0</b></div><div><small>TP</small><b id="tp43">+0</b></div></div><div class="growth43"><span>角色等級</span><b id="lv43">Lv. 04</b><span>EXP</span><b id="exp43">${old} / 100</b></div><div class="expTrack"><b id="bar43" style="width:${old}%"></b></div><div class="growth43" style="margin-top:12px"><span>攻擊</span><b id="atk43">42</b><span>技術</span><b id="tech43">40</b><span>MP</span><b id="mp43">20 / 30</b></div><small>展示用模擬數值 · 非正式 RPG 獎勵公式</small>`;$('again').textContent='下一項測試';$('again').onclick=()=>{if(runtime.showcase44)dispatch('showcase',runtime.event43+1);else{dispatch('reset');$('again').onclick=advancePost}};let start=performance.now(),tok=runtime.token;function count(now){if(tok!==runtime.token||!$('xp43'))return;let f=Math.min(1,(now-start)/1100);$('xp43').textContent='+'+Math.round(xp*f);$('gp43').textContent='+'+Math.round((win?120:40)*f);$('tp43').textContent='+'+Math.round((win?3:1)*f);if(f<1)requestAnimationFrame(count);else{$('bar43').style.width='100%';setTimeout(()=>{if(tok!==runtime.token||!$('lv43'))return;$('lv43').textContent=up?'Lv. 05':'Lv. 04';$('exp43').textContent=final+' / 100';$('bar43').style.width=final+'%';if(up){$('atk43').textContent='44  (+2)';$('tech43').textContent='42  (+2)';$('mp43').textContent='30 / 30'}},800)}}requestAnimationFrame(count)}
export const nagiLibrary39={serve:[0,'發球',['從發球開始，建立自己的節奏。','先觀察對手的站位。']],receive:[1,'接發球',['留意旋轉，選擇合適的回球。','先控制來球，再尋找進攻時機。']],normal:[1,'相持',['耐心尋找進攻時機。','改變落點，打亂對手的節奏。']],short:[1,'下旋短球',['來球偏短，注意旋轉。','先控制球的高度。']],chance:[2,'機會球',['回球偏高，這是進攻的好機會！','把握時機，發揮擅長的技術。']],counter:[2,'反擊機會',['對手露出空隙，可以主動反擊。']],pressure:[3,'被壓制',['來球很急，先穩住這一球。','注意站位，避免勉強進攻。']],emergency:[3,'極限救球',['仍有機會！先設法將球回擊。']],lost:[4,'失分',['別讓這一分影響下一球的判斷。','重新掌握節奏，機會仍在。']],won:[2,'得分',['漂亮的一擊！','保持這樣的節奏。']],key:[5,'關鍵分',['相信自己的判斷，把握眼前的一球。']]};
export function showNagi39(sc,b){let d=nagiLibrary39[sc]||nagiLibrary39.normal,el=$('nagi39');let key=runtime.st&&!['won','lost'].includes(sc)&&(runtime.st.p>=runtime.st.target-1||runtime.st.o>=runtime.st.target-1)&&!['chance','pressure','emergency'].includes(sc);$('nagiFace39').src=NAGI_PORTRAITS[key?5:d[0]];$('nagiLine39').replaceChildren();let tag=document.createElement('span');tag.className='inlineScene40';tag.textContent=key?'關鍵分':d[1];$('nagiLine39').append(tag,document.createTextNode('　'+(key?pick(nagiLibrary39.key[2]):pick(d[2]))));$('nagiFacts39').textContent=b?[b.spin,b.pos,b.depth,b.height].join(' · '):'';el.dataset.mood=['chance','counter','won'].includes(sc)?'good':['pressure','emergency','lost'].includes(sc)?'danger':'neutral';el.dataset.idle='no';el.classList.add('on')}

export function clearPresentation40(){ stopCrowd40(); }
export async function narrative40(text,face,mood,t,ms){if(t!==runtime.token)return;const good=mood==='good';return narrativeCut46({face,close:true,lead:good?'漂亮的一球。':'別急。',hero:good?'保持自己的節奏。':'下一球，重新開始。',duration:$('mode').value==='quick'?1500:Math.min(ms||3000,3200)},t);}
