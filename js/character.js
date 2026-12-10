import { HARU_ART, HARU_CUTINS, LENA_POSES, TEAM_ART } from './assets.js?v=062r1';
// Character identity and presentation. Default preset art is not gameplay identity.
const $=id=>document.getElementById(id);
export const poseKeys=['forehand','backhand','push','smash','block','serveBackspin','serveTopspin','serveFast','serveShort','dive','lob'];
const defaults={
 player:{id:'haru-prototype',name:'HARU',defaultArt:HARU_ART.fallbackBody,portrait:HARU_ART.portrait,poses:{},actionThumbs:HARU_ART.actionThumbs,rearPoses:HARU_ART.rearPoses,cinematic:{focus:HARU_ART.focus,serve:[HARU_CUTINS['P01-A'],HARU_CUTINS['P01-B']],forehand:[HARU_CUTINS['P02-A'],HARU_CUTINS['P02-B']],backhand:[HARU_CUTINS['P03-A'],HARU_CUTINS['P03-B']],save:[HARU_CUTINS['P04-A']],smash:[[HARU_CUTINS['P06-A'],HARU_CUTINS['P05-A']],[HARU_CUTINS['P06-B'],HARU_CUTINS['P05-B']]],celebration:[HARU_CUTINS['R01-A']]},teamArt:TEAM_ART},
 opponent:{id:'lena-prototype',name:'LENA',defaultArt:LENA_POSES[2],portrait:LENA_POSES[0],arenaArt:LENA_POSES[1],poses:Object.fromEntries(poseKeys.map((key,i)=>[key,LENA_POSES[[4,9,10].includes(i)?3:2]])),cinematic:{focus:LENA_POSES[0],forehand:[LENA_POSES[2]],backhand:[LENA_POSES[2]],save:[LENA_POSES[3]],smash:[[LENA_POSES[2]]],celebration:[]}}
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
