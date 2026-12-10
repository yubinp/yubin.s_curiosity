/* 2.4.0 · Home case sheets (index.html only).
   The sentence recedes on the first scroll; each case sheet grows in as it arrives
   and dims when the next one covers it; the sky takes the colour of the case on screen. */
(()=>{
const sheets=[...document.querySelectorAll('.home-sheet')];if(!sheets.length)return;
const hero=document.querySelector('.v15-home-intro'),head=hero&&hero.querySelector('.hero-head'),eyebrow=hero&&hero.querySelector(':scope>.eyebrow');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const tint=document.createElement('div');tint.className='home-tint';tint.setAttribute('aria-hidden','true');
(document.getElementById('space-layer')||document.body.firstChild).after(tint);
let ticking=false;
function frame(){ticking=false;const vh=innerHeight;
 if(head&&!reduce.matches){const p=Math.min(1,Math.max(0,scrollY/(vh*.7)));
  head.style.transform='translate3d(0,'+(-p*7).toFixed(2)+'vh,0) scale('+(1-p*.16).toFixed(3)+')';head.style.opacity=(1-p*.75).toFixed(3);
  if(eyebrow)eyebrow.style.opacity=(1-p).toFixed(3)}
 const ps=sheets.map(sh=>{const r=sh.getBoundingClientRect();return Math.min(1,Math.max(0,(vh-r.top)/(vh*.55)))});
 let active=null,best=0;
 sheets.forEach((sh,i)=>{const p=reduce.matches?1:ps[i],cover=reduce.matches?0:(ps[i+1]||0);
  sh.style.setProperty('--p',p.toFixed(3));sh.style.setProperty('--cover',cover.toFixed(3));
  const vis=p*(1-cover);if(vis>best){best=vis;active=sh}});
 if(active&&best>.35){document.documentElement.style.setProperty('--home-tint',getComputedStyle(active).getPropertyValue('--c'));tint.classList.add('on')}
 else tint.classList.remove('on')}
const uis=[...document.querySelectorAll('.home-crop-ui')];
const fit=()=>uis.forEach(u=>u.style.setProperty('--s',(u.clientWidth/580).toFixed(4)));
if(uis.length){fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(uis[0]);else addEventListener('resize',fit)}
const ask=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);frame();
})();
