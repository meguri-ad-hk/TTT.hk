// Shared identity registry. Missing expressions intentionally use same-identity art.
const roster={
 'char.haru.story.v01':{id:'haru',tier:'core',name:'Haru',mode:'body',neutral:'./assets/campaign/haru-idle.webp',expressions:{}},
 'char.nagi.story.v01':{id:'nagi',tier:'core',name:'Nagi',mode:'body',neutral:'./assets/campaign/nagi-idle.webp',expressions:{},expressionPortraits:{neutral:'./assets/characters/nagi/portrait-01.webp',calm:'./assets/characters/nagi/portrait-01.webp',curious:'./assets/characters/nagi/portrait-02.webp',smile:'./assets/characters/nagi/portrait-05.webp',happy:'./assets/characters/nagi/portrait-03.webp',determined:'./assets/characters/nagi/portrait-06.webp',surprised:'./assets/characters/nagi/portrait-04.webp'}},
 'char.uncle.story.v01':{id:'uncle',tier:'district',name:'電器叔',mode:'portrait',neutral:'./assets/story/uncle-portrait.webp',expressions:{},status:'concept-crop'},
 'char.taku.story.v01':{id:'taku',tier:'npc',name:'阿拓',mode:'body',neutral:'./assets/campaign/buzz-idle.webp',expressions:{},status:'temporary-identity'}
};
export function resolveStoryCharacter(id,emotion='neutral'){const p=roster[id];if(!p)throw Error('Unknown story character: '+id);return {...p,src:p.expressions[emotion]||p.neutral,face:p.expressionPortraits?.[emotion]||null,fallback:emotion!=='neutral'&&!p.expressions[emotion]&&!p.expressionPortraits?.[emotion]};}
export function registerStoryCharacter(id,profile){if(!id||!profile?.neutral||!profile?.name||!['body','portrait'].includes(profile.mode))throw Error('Invalid story character');roster[id]={...profile,expressions:{...profile.expressions}};}
export function characterAudit(){return Object.entries(roster).map(([id,p])=>({id,tier:p.tier,status:p.status||'existing-art',missing:['happy','curious','determined','surprised','disappointed'].filter(e=>!p.expressions[e]&&!p.expressionPortraits?.[e])}));}
