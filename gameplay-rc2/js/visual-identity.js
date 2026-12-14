/* RC3 Visual Identity: shared vector numerals, command lettering, event art and technical object registry.
   Original numeric shapes; CJK glyphs adapted from licensed existing outline sources. No runtime network. */
const VisualIdentity=(()=>{
 const ns='http://www.w3.org/2000/svg';
 // Athletic block digits: clipped corners, heavy stems, open counters. Same advance across HUD/results.
 const digits=['M13 0H43L54 11V65L43 76H11L0 65V11ZM17 15V61H37V15Z','M19 0H37V61H51V76H6V61H19V18L7 24V9Z','M11 0H43L54 11V34L17 61H54V76H0V55L37 28V15H17V25H0V11Z','M10 0H43L54 11V30L45 38L54 46V65L43 76H10L0 65V54H17V61H37V46H18V31H37V15H17V22H0V11Z','M29 0H47V46H54V61H47V76H30V61H0V45ZM30 20L13 46H30Z','M0 0H54V15H17V30H43L54 41V65L43 76H11L0 65V54H17V61H37V45H0Z','M11 0H43L54 11V22H37V15H17V31H43L54 42V65L43 76H11L0 65V11ZM17 46V61H37V46Z','M0 0H54V14L26 76H7L35 15H0Z','M11 0H43L54 11V30L45 38L54 46V65L43 76H11L0 65V46L9 38L0 30V11ZM17 15V30H37V15ZM17 46V61H37V46Z','M11 0H43L54 11V65L43 76H11L0 65V54H17V61H37V45H11L0 34V11ZM17 15V30H37V15Z'];
 const number=v=>{const a=String(v).replace(/\D/g,'')||'0';return `<svg class="vi-number" viewBox="-2 -2 ${a.length*61+1} 80" role="img" aria-label="${a}">${[...a].map((n,i)=>`<path fill="currentColor" fill-rule="evenodd" d="${digits[+n]}" transform="translate(${i*61} 0)"/>`).join('')}</svg>`};
 const mark=()=>`<svg viewBox="0 0 118 72" class="vi-vs" role="img" aria-label="VS"><path d="M9 11H28L32 49 53 11H73L39 63H17Z" fill="#ffe5a2" stroke="#0c192a" stroke-width="3"/><path d="M77 11H108L115 19 109 30H92L96 23H83L78 33H96L103 41 94 55 84 63H54L49 55 57 44H74L69 51H81L87 41H69L62 33 70 19Z" fill="#fff0c6" stroke="#0c192a" stroke-width="3"/><path d="M3 63L113 4" stroke="#f5c468" stroke-width="2" opacity=".8"/></svg>`;
 const technical=new Set(['spin-top','spin-side-top','spin-side','spin-under','spin-side-under','spin-none','strength-weak','strength-normal','strength-strong','speed-slow','speed-normal','speed-fast']);
 const thumbnail=key=>technical.has(key)?'assets/presentation/'+key+'.svg':null;
 const styleIcon=id=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="vi-style">${id==='fast'?'<path d="M13 1 3 13H10L8 23 21 9H14Z"/>':id==='loop'?'<path d="M4 18C0 5 20 1 21 12S9 24 6 14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M2 11 8 12 5 19Z"/>':id==='chop'?'<path d="M3 6 20 17 17 21 1 10Z M18 2 23 5 13 13 10 11Z"/>':'<path d="M12 1 23 12 12 23 1 12Z M12 6 6 12 12 18 18 12Z" fill-rule="evenodd"/>'}</svg>`;
 function command(label){
  const base=CommandLettering.render(label),chars=Array.from(label.replace(/[ ·・]/g,''));
  if(base.includes('<svg'))return base.replace('class="command-lettering"','class="command-lettering vi-command-ink"').replace('<path d="','<path stroke-linejoin="bevel" paint-order="stroke fill" d="');
  if(!chars.length||!chars.every(c=>MangaGlyphs[c]&&MangaBounds[c]))return base;
  let x=0;const paths=chars.map((c,i)=>{const [l,b,rr,t]=MangaBounds[c],d=`<path d="${MangaGlyphs[c]}" transform="translate(${x-l} ${870+(i%2?16:0)}) scale(1 -1)"/>`;x+=rr-l+65;return d}).join('');
  return `<svg class="command-lettering vi-command-ink" viewBox="-30 -25 ${x} 1040" aria-hidden="true">${paths}</svg><span class="command-readable">${htmlText(label)}</span>`;
 }
 // Purpose-specific lettering artwork composed from the licensed CJK contour library.
 // Individual glyph placement and broad ink layers provide a distinct visual family, no italic body text.
 const roles={ultimate:{gap:65,offset:62,scale:1.08},outcome:{gap:70,offset:24,scale:1},scenario:{gap:75,offset:23,scale:1},command:{gap:75,offset:15,scale:1}};
 function letter(el,label,role='command'){
  if(!el||!label)return;const r=roles[role]||roles.command,chars=Array.from(label.replace(/[ ·・]/g,''));el.dataset.letterRole=role;el.setAttribute('aria-label',label);el.classList.add('vi-letter');
  if(!chars.length||!chars.every(c=>MangaGlyphs[c]&&MangaBounds[c])){el.innerHTML=command(label);return}
  const nodes=[];let x=0;
  chars.forEach((c,i)=>{const [l,b,rr,t]=MangaBounds[c],w=rr-l;const y=930+(i%2?r.offset:0);const sx=(role==='ultimate'&&i===chars.length-1)?1.06:1;nodes.push(`<path d="${MangaGlyphs[c]}" transform="translate(${x-l*sx} ${y}) scale(${sx} -${r.scale})"/>`);x+=w*sx+r.gap;});
  const paths=nodes.join(''),w=x+200;const signature=role==='ultimate'?(label.includes('雷')||label.includes('疾')?'<path class="vi-signature" d="M30 45L350 -60 290 85 560 6 300 250 338 112Z"/>':label.includes('旋')?'<path class="vi-signature" d="M0 95Q180 -125 440 5Q530 60 340 155Q195 210 118 155Q275 160 355 82Q390 20 240 25Z"/>':'<path class="vi-signature" d="M0 85L420 -65 265 115 80 160Z"/>'):'';el.innerHTML=`<svg class="vi-letter-art" viewBox="-100 -130 ${w} 1290" aria-hidden="true"><g class="vi-letter-depth" transform="translate(18 47)">${paths}</g><g class="vi-letter-edge">${paths}</g><g class="vi-letter-ink">${paths}</g>${signature}<path class="vi-letter-slash" d="M-55 1090L${w-100} 980 ${w-155} 1045 -55 1140Z"/></svg>`;
  if(role==='ultimate'||role==='outcome'||role==='scenario'){
   let advance=0;const crafted=chars.map((c,i)=>{const [l,b,rr,t]=MangaBounds[c];const sx=role==='ultimate'?[.96,1.00,.97,1.05][i%4]:1,sy=role==='ultimate'?[1.02,1.06,1.01,1.10][i%4]:1.02;const width=(rr-l)*sx,offset=role==='ultimate'?[22,-15,28,-12][i%4]:0;const node=`<g transform="translate(${advance} ${offset}) skewX(-5)"><path d="${MangaGlyphs[c]}" transform="translate(${-l*sx} 930) scale(${sx} -${sy})"/></g>`;advance+=width+(role==='ultimate'?95:75);return node}).join('');
   const ww=advance+300,id='art'+Math.random().toString(36).slice(2,9),isUS=role==='ultimate';
   el.insertAdjacentHTML('beforeend',`<svg class="vi-letter-art vi-crafted" style="display:none" viewBox="-150 -200 ${ww} 1450" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#fff9de"/><stop offset=".40" stop-color="#fff0c1"/><stop offset=".70" stop-color="#efc477"/><stop offset="1" stop-color="#d29a46"/></linearGradient></defs><g transform="translate(0 60)" fill="#081521" stroke="#081521" stroke-width="155" stroke-linejoin="bevel">${crafted}</g><g fill="#a16c37" stroke="#a16c37" stroke-width="82" stroke-linejoin="bevel">${crafted}</g><g fill="url(#${id})" stroke="#ffebbb" stroke-width="8" stroke-linejoin="bevel">${crafted}</g><path fill="#d5a659" d="M-110 1120L${advance+25} 1010 ${advance-100} 1068 200 1160Z"/><path fill="#fff0c8" d="M-80 1098L${advance-180} 1025 ${advance-300} 1049 10 1120Z"/>${isUS?`<path fill="#ffdf96" d="M-90 25L430 -120 323 -17 705 -88 443 80 466 24 6 115Z"/><path fill="#66b3db" d="M${advance-500} 1110L${advance+125} 972 ${advance-130} 1138Z"/>`:''}</svg>`);
  }
 }
 const hudNumber=v=>{const a=String(v).replace(/\D/g,'')||'0',left=a[0]==='1'?6:0,right=(a.length-1)*61+(a.at(-1)==='1'?51:54),width=right-left;return `<svg class="vi-number" viewBox="${left-2} -2 ${width+4} 80" role="img" aria-label="${a}">${[...a].map((n,i)=>`<path fill="currentColor" fill-rule="evenodd" d="${digits[+n]}" transform="translate(${i*61} 0)"/>`).join('')}</svg>`};
 function scoreboard(root,header,names,served,g,p){
  root.setAttribute('aria-label',`${header}；${names.map((n,i)=>`${n}，局數 ${g[i]}，分數 ${p[i]}${served===i?'，發球':''}`).join('；')}`);
  const before=root.dataset.score;root.dataset.score=p.join(':');root.classList.toggle('vi-score-change',!!before&&before!==root.dataset.score);
  root.innerHTML=`<div class="vi-hud-status"><span>${htmlText(header)}</span><span>G</span><span>PTS</span></div><div class="vi-hud-pair">${names.map((name,i)=>`<div class="vi-hud-side ${i?'rival':'own'}" data-served="${served===i}" data-changed="${!!before&&before.split(':')[i]!==String(p[i])}"><div class="vi-hud-name"><span class="hud-name-text">${htmlText(name)}</span><i class="vi-serve-dot" ${served===i?'aria-label="發球"':'aria-hidden="true"'}></i></div><div class="vi-hud-games" aria-label="局數 ${g[i]}">${hudNumber(g[i])}</div><div class="vi-hud-point">${hudNumber(p[i])}</div></div>`).join('')}</div>`;
 }
 return Object.freeze({number,mark,thumbnail,styleIcon,command,letter,scoreboard});
})();
