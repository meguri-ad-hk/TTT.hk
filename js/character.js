import { ASSETS, art43, art51, lena43, nearPoses, teamAssets41 } from './assets.js?v=061';
// Character identity and presentation. Default preset art is not gameplay identity.
const $=id=>document.getElementById(id);
export const poseKeys=['forehand','backhand','push','smash','block','serveBackspin','serveTopspin','serveFast','serveShort','dive','lob'];
const defaults={
 player:{id:'haru-prototype',name:'HARU',defaultArt:ASSETS.haru,portrait:ASSETS.head,poses:{},actionThumbs:ASSETS.poses,rearPoses:nearPoses,cinematic:{focus:art43[0],serve:[art51['P01-A'],art51['P01-B']],forehand:[art51['P02-A'],art51['P02-B']],backhand:[art51['P03-A'],art51['P03-B']],save:[art51['P04-A']],smash:[[art51['P06-A'],art51['P05-A']],[art51['P06-B'],art51['P05-B']]],celebration:[art51['R01-A']]},teamArt:teamAssets41},
 opponent:{id:'lena-prototype',name:'LENA',defaultArt:lena43[2],portrait:lena43[0],arenaArt:lena43[1],poses:Object.fromEntries(poseKeys.map((key,i)=>[key,lena43[[4,9,10].includes(i)?3:2]])),cinematic:{focus:lena43[0],forehand:[lena43[2]],backhand:[lena43[2]],save:[lena43[3]],smash:[[lena43[2]]],celebration:[]}}
};
function copy(p){return {...p,poses:{...(p.poses||{})},cinematic:{...(p.cinematic||{})},rearPoses:[...(p.rearPoses||[])],actionThumbs:[...(p.actionThumbs||[])]};}
export const battleCharacters={player:copy(defaults.player),opponent:copy(defaults.opponent)};
export function playerName(enemy=false){return battleCharacters[enemy?'opponent':'player'].name;}
export function poseArt(enemy,i,ready=false){const p=battleCharacters[enemy?'opponent':'player'];return (ready?p.arenaArt:p.poses[poseKeys[i]])||p.arenaArt||p.defaultArt;}
export function rearArt(i){const p=battleCharacters.player;return p.rearPoses[i]||p.arenaArt||p.defaultArt;}
export function thumbArt(i){const p=battleCharacters.player;return p.actionThumbs[i]||p.defaultArt;}
export function cinematicArt(enemy=false){return battleCharacters[enemy?'opponent':'player'].cinematic;}
export function teamArt(win){const p=battleCharacters.player;return p.teamArt?.[win?'win':'loss']||p.portrait||p.defaultArt;}
export function characterNamesToDOM(){for(const side of ['player','opponent']){const c=battleCharacters[side],enemy=side==='opponent';$(enemy?'rhead':'hhead').src=c.portrait||c.defaultArt;if(enemy)$('ren').src=poseArt(true,0,true);else $('nearPlayer').src=rearArt(0);document.querySelectorAll('.person .name')[enemy?1:0].textContent=c.name;}}
export const TTTCharacterPresentation={register(side,profile){if(!['player','opponent'].includes(side)||!profile||typeof profile.defaultArt!=='string'||!profile.name)throw new Error('Invalid character profile');battleCharacters[side]=copy({...profile,id:profile.id||'custom'});characterNamesToDOM();},get(side){return copy(battleCharacters[side]);},reset(side){if(!defaults[side])throw Error('Unknown side');battleCharacters[side]=copy(defaults[side]);characterNamesToDOM();}};
