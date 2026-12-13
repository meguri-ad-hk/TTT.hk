/* Chapter Reaction System v1.0 — approved story assets; no combat hooks. */
const ChapterReactionSystem=(()=>{
 const assets=Object.freeze({
  "haru": {
    "neutral": "assets/characters/haru/chapter/neutral.webp",
    "smile": "assets/characters/haru/chapter/smile.webp",
    "determined": "assets/characters/haru/chapter/determined.webp",
    "surprised": "assets/characters/haru/chapter/surprised.webp",
    "angry": "assets/characters/haru/chapter/angry.webp",
    "embarrassed": "assets/characters/haru/chapter/embarrassed.webp",
    "thinking": "assets/characters/haru/chapter/thinking.webp",
    "sad": "assets/characters/haru/chapter/sad.webp",
    "relieved": "assets/characters/haru/chapter/relieved.webp",
    "victory": "assets/characters/haru/chapter/victory.webp"
  },
  "lena": {
    "neutral": "assets/characters/lena/chapter/neutral.webp",
    "smile": "assets/characters/lena/chapter/smile.webp",
    "determined": "assets/characters/lena/chapter/determined.webp",
    "surprised": "assets/characters/lena/chapter/surprised.webp",
    "angry": "assets/characters/lena/chapter/angry.webp",
    "embarrassed": "assets/characters/lena/chapter/embarrassed.webp",
    "thinking": "assets/characters/lena/chapter/thinking.webp",
    "sad": "assets/characters/lena/chapter/sad.webp",
    "relieved": "assets/characters/lena/chapter/relieved.webp",
    "victory": "assets/characters/lena/chapter/victory.webp"
  },
  "linn": {
    "neutral": "assets/characters/linn/chapter/neutral.webp",
    "smile": "assets/characters/linn/chapter/smile.webp",
    "determined": "assets/characters/linn/chapter/determined.webp",
    "surprised": "assets/characters/linn/chapter/surprised.webp",
    "angry": "assets/characters/linn/chapter/angry.webp",
    "thinking": "assets/characters/linn/chapter/thinking.webp",
    "sad": "assets/characters/linn/chapter/sad.webp",
    "relieved": "assets/characters/linn/chapter/relieved.webp",
    "victory": "assets/characters/linn/chapter/victory.webp",
    "impressed": "assets/characters/linn/chapter/impressed.webp"
  }
});
 Object.values(assets).forEach(Object.freeze);
 const eventRole=Object.freeze({greeting:'smile',dialogue:'neutral',resolve:'determined',unexpected:'surprised',conflict:'angry',reflection:'thinking',disappointment:'sad',relief:'relieved',celebration:'victory',awkward:'embarrassed',admiration:'impressed'});
 function resolve(character,role='neutral'){
  const id=String(character).toLowerCase();
  if(!Object.hasOwn(assets,id))throw new RangeError('Unknown chapter character: '+id);
  const set=assets[id];const requested=String(role).toLowerCase();const actual=Object.hasOwn(set,requested)?requested:requested==='embarrassed'&&id==='linn'?'neutral':requested==='impressed'&&id!=='linn'?'surprised':'neutral';
  return Object.freeze({character:id,requested,role:actual,src:set[actual],fallback:actual!==requested,anchor:Object.freeze({x:0.5,baselinePx:304}),width:384,height:320});
 }
 function forEvent(character,event){return resolve(character,Object.hasOwn(eventRole,event)?eventRole[event]:'neutral')}
 function render(img,character,role){const a=resolve(character,role);img.src=a.src;img.alt=a.character+' — '+a.role;img.dataset.reaction=a.role;return a;}
 return Object.freeze({version:'1.0',assets,resolve,forEvent,render});
})();
