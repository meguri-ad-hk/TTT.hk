
export const $=id=>document.getElementById(id), clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const paths={...{pow:'<path d="M13 2 4 13h7l-1 9 10-12h-7z" fill="currentColor" stroke="none"/>',acc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',sta:'<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M6 9v6m4-6v6m4-6v6"/>',spin:'<path d="M20 8a9 9 0 1 0 1 8M20 2v7h-7"/>',back:'<path d="M4 8a9 9 0 1 1-1 8M4 2v7h7"/>',speed:'<path d="M3 18a9 9 0 1 1 18 0M12 15l5-6"/><circle cx="12" cy="15" r="1"/>',pos:'<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',fast:'<path d="m3 5 9 7-9 7zm10 0 9 7-9 7z"/>',shield:'<path d="M12 2 3 6v7c0 4 5 8 9 9 4-1 9-5 9-9V6z"/>',up:'<path d="m3 18 7-7 4 4 7-10m-6 0h6v6"/>'}, ...{pow:'<path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="currentColor" stroke="none"/>',spin:'<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M20 9a9 9 0 1 0 0 7m0-13v6h-6"/>',back:'<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M4 9a9 9 0 1 1 0 7M4 3v6h6"/>',pos:'<path d="M12 22s-8-8-8-13a8 8 0 0 1 16 0c0 5-8 13-8 13z"/><circle cx="12" cy="9" r="3"/>',sta:'<path d="M7 3h10v4l3 3v10H4V10l3-3z"/><path d="M8 13h8m-8 3h8"/>'}};
export function ico(k,cls=''){return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${paths[k]||paths.acc}</svg>`}
export function log(t){$('log').textContent=t+'\n'+$('log').textContent.slice(0,1800)}
export function facts(b){return b?[b.spin,b.pos,b.depth,b.height].map(v=>`<span>${v}</span>`).join(''):''}
export const ballCamera=$('sceneCamera'),ballEl=$('roundBall'),ballSvg=$('ball');
export const stage26=$('stage');
export const select43=$('event43');
export const layer43=$('layer43'),frame43=$('frame43'),words43=$('words43');
export const nc46=document.createElement('div');
export const judge49=document.createElement('div');
export const usDock52=$('usDock52'),usBtn52=$('usBtn52');
export function meter52(id){let e=document.createElement('div');e.className='meter52';e.innerHTML='<span>US</span><i><b></b></i><span class="val52">0</span>';$(id).after(e);return e}
export const meterP52=null,meterE52=meter52('ost');
export const svg52=(path)=>'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"/></svg>';

export function hideNagi39(){$('nagi39').classList.remove('on');$('nagi39').dataset.idle='no'}
