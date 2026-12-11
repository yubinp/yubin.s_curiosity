// Site version shown in the footer. Bump it with every release (see README › Versioning).
const SITE_VERSION='2.6.0';
document.querySelectorAll('[data-site-version]').forEach(el=>{el.textContent='v'+SITE_VERSION;});
(()=>{
 const root=document.documentElement,theme=document.querySelector('.theme'),review=document.querySelector('.review-toggle');
 let language='en';
 const blocks=[...document.querySelectorAll('[data-en]')].map(el=>({el,ko:el.innerHTML,en:el.getAttribute('data-en')}));
 const accessible=[...document.querySelectorAll('[data-en-aria]')].map(el=>({el,ko:el.getAttribute('aria-label'),en:el.getAttribute('data-en-aria')}));
 const labels=()=>{
  const dark=root.classList.contains('dark'),show=document.body.classList.contains('review-mode');
  theme?.setAttribute('aria-label',language==='en'?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'라이트 모드로 전환':'다크 모드로 전환'));
  if(review){review.textContent=language==='en'?(show?'✦ Hide design rationale':'✦ Show design rationale'):(show?'✦ 설계 의도 숨기기':'✦ 설계 의도 보기');review.setAttribute('aria-pressed',String(show));}
 };
 function markWorkNotes(){
  const terms=/원본 자료로 교체|원본은 추가|추가해야 해|완성된 사례로 보기는 어려워|확인이 필요|추가 확인 필요|현재 확인되지|현재 자료로 확인되지|현재 없어|검증 자료는|실제 배포 화면은 아니|실제 배포 화면 아님|실제 제작한 Lottie 파일 아님|당시 제작 파일은 아니|실제 모델 수치와 변환식 아님|실제 대안 시안이 확인된 것은 아니|집계 기준 확인 전|측정 자료가 없어|not the original Lottie|not actual model values|not the deployed|not a production screen|need.*(check|confirm|replac|evidence)|additional verification|not currently (available|confirmed)|currently unavailable|no available evidence|no.*evidence.*available|not yet verified|not been verified|original assets should replace|not available in the current material|need to be added|is needed to substantiate|cannot.*complete.*case/i;
  document.querySelectorAll('.work-note').forEach(el=>{el.classList.remove('work-note');el.removeAttribute('data-work-note-label')});
  const mark=el=>{el.classList.add('work-note');el.setAttribute('data-work-note-label',language==='en'?'TODO · Review / replace':'TODO · 확인 / 교체');if(el.tagName==='DETAILS')el.open=true;};
  document.querySelectorAll('.evidence-needed').forEach(mark);
  document.querySelectorAll('.reading-detail').forEach(el=>{if(!el.closest('[data-public-note]')&&terms.test(el.textContent))mark(el)});
  document.querySelectorAll('main p, main figcaption').forEach(el=>{if(!el.closest('.work-note')&&!el.closest('[data-public-note]')&&terms.test(el.textContent))mark(el)});
 }
 function setLanguage(value,persist=false){
  language=value==='en'?'en':'ko';root.lang=language;
  blocks.forEach(b=>{b.el.innerHTML=b[language]});
  accessible.forEach(b=>b.el.setAttribute('aria-label',b[language]));
  document.querySelectorAll('.lang-option').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
  labels();
  markWorkNotes();
  if(persist){try{localStorage.setItem('yubin-language',language)}catch{}}
 }
 try{{const t=localStorage.getItem('yubin-theme-v2');root.classList.toggle('dark',t?t==='dark':true);}language=localStorage.getItem('yubin-language')==='ko'?'ko':'en'}catch{}
 setLanguage(language);
 document.querySelectorAll('.lang-option').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang,true)));
 theme?.addEventListener('click',()=>{root.classList.toggle('dark');labels();try{localStorage.setItem('yubin-theme-v2',root.classList.contains('dark')?'dark':'light')}catch{}});
 review?.addEventListener('click',()=>{document.body.classList.toggle('review-mode');labels()});
 addEventListener('storage',e=>{if(e.key==='yubin-language')setLanguage(e.newValue)});
 const chapters=[...document.querySelectorAll('.chapter')],links=[...document.querySelectorAll('.toc a')];
 if(chapters.length){
  const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(a=>{const active=a.hash==='#'+e.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-15% 0px -65% 0px'});
  chapters.forEach(s=>observer.observe(s));
  const progress=document.querySelector('.toc-line i'),story=document.querySelector('.story-layout');let scheduled=false;
  const update=()=>{scheduled=false;if(progress&&story){const r=story.getBoundingClientRect();progress.style.width=Math.max(0,Math.min(100,(125-r.top)/(r.height-innerHeight+125)*100))+'%'}};
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});update();
 }
})();

(()=>{const h=document.querySelector('.editorial-header'),b=h?.querySelector('.menu-toggle'),n=h?.querySelector('nav');if(!b||!n)return;const close=()=>{h.classList.remove('menu-open');b.setAttribute('aria-expanded','false')};b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';h.classList.toggle('menu-open',open);b.setAttribute('aria-expanded',String(open))});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('menu-open')){close();b.focus()}});document.addEventListener('click',e=>{if(!h.contains(e.target))close()});matchMedia('(min-width: 761px)').addEventListener('change',close)})();

(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced||!('IntersectionObserver'in window))return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-shown');o.unobserve(e.target)}}),{threshold:.2});document.querySelectorAll('.motion-reveal').forEach(el=>{el.classList.add('motion-ready');o.observe(el)});document.querySelectorAll('.ai-build-story').forEach(story=>{if(matchMedia('(max-width:650px)').matches)return;story.classList.add('build-enhanced');story.dataset.stage='0';const stages=new IntersectionObserver(es=>{es.filter(e=>e.isIntersecting).forEach(e=>story.dataset.stage=e.target.dataset.buildStep)},{rootMargin:'-25% 0px -35% 0px',threshold:0});story.querySelectorAll('.build-step').forEach(el=>stages.observe(el))})})();

/* Version annotations are editorial overlays only: normal portfolio visitors see no markers. */
(()=>{
 const page=(location.pathname.split('/').filter(Boolean).pop()||'index').replace(/\.html$/,'');
 const v12={
  index:['.home-intro h1','.projects .project:nth-child(1) .project-copy','.projects .project:nth-child(2) .project-copy','.projects .project:nth-child(3) .project-copy'],
  ctr:['.quick-read'],
  krust:['.quick-read'],
  system:['.quick-read'],
  info:['.simple-hero h1','.simple-hero p'],
  research:['.research-intro p']
 };
 const v13={
  index:['.projects .project:nth-child(1) .project-copy','.projects .project:nth-child(2) .project-copy'],
  ctr:['.case-hero','.quick-read','.chapter#overview','.chapter#brief','.chapter#first','.chapter#turn','.chapter#second','.chapter#experience','.chapter#outcome'],
  krust:['.case-hero','.case-overview','.quick-read','.chapter#overview','.chapter#context','.chapter#question','.chapter#signals','.chapter#loading','.chapter#outcome','.chapter#experience .chapter-heading']
 };
 // Mark prior versions, then override with approved v1.5 Hero edits.
 (v12[page]||[]).concat(['footer p']).forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.dataset.changeVersion='v1.2'));
 (v13[page]||[]).forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.dataset.changeVersion='v1.3'));
 if(page==='index')document.querySelectorAll('.v15-home-intro h1,.v15-hero-copy').forEach(el=>el.dataset.changeVersion='v1.5');
 // Versions are reviewed via ?versions=1; clean portfolio pages remain unchanged.
 const params=new URLSearchParams(location.search),query=params.get('versions');
 let stored=null;
 try{
  if(query==='1'||query==='0')sessionStorage.setItem('portfolio-version-overlays',query);
  stored=sessionStorage.getItem('portfolio-version-overlays');
 }catch{stored=(query==='1'||query==='0')?query:null}
 const eligible=(query==='1'||query==='0'||stored!==null);
 if(!eligible||!document.querySelector('[data-change-version]'))return;
 const button=document.createElement('button');
 button.type='button';button.className='version-toggle';
 const originalLinks=new Map();
 const syncReviewLinks=on=>{
  // Keep review mode when entering a case, including links opened in a new tab.
  document.querySelectorAll('a[href]').forEach(link=>{
   if(!originalLinks.has(link))originalLinks.set(link,link.getAttribute('href'));
   const raw=originalLinks.get(link);
   if(!raw||raw.startsWith('#'))return;
   try{
    const destination=new URL(raw,location.href);
    if(destination.origin!==location.origin)return;
    if(on)destination.searchParams.set('versions','1');
    else destination.searchParams.delete('versions');
    link.setAttribute('href',destination.pathname+destination.search+destination.hash);
   }catch{}
  });
 };
 const update=on=>{
  document.body.classList.toggle('version-compare',on);
  syncReviewLinks(on);
  button.setAttribute('aria-pressed',String(on));
  button.textContent=(document.documentElement.lang==='ko'?(on?'편집 표시 숨기기':'편집 표시 보기'):(on?'Hide edit marks':'Show edit marks'));
 };
 button.addEventListener('click',()=>{
  const on=!document.body.classList.contains('version-compare');
  update(on);try{sessionStorage.setItem('portfolio-version-overlays',on?'1':'0')}catch{}
 });
 document.body.appendChild(button);
 document.querySelectorAll('.lang-option').forEach(b=>b.addEventListener('click',()=>update(document.body.classList.contains('version-compare'))));
 update(query==='1'?true:query==='0'?false:stored==='1');
})();

// 1.6.5 · home question chips: one question lights up at a time; hovering one shows its case.
(()=>{const cloud=document.querySelector('[data-q-cloud]');if(!cloud)return;
 const chips=[...cloud.querySelectorAll('.q-chip')];let i=-1,paused=false;
 const card=c=>document.querySelector('.project a[href="'+c+'.html"]')?.closest('.project');
 const hint=c=>{chips.forEach(x=>x.classList.toggle('is-kin',!!c&&x.dataset.case===c));document.querySelectorAll('.project.is-hinted').forEach(p=>p.classList.remove('is-hinted'));if(c)card(c)?.classList.add('is-hinted');};
 chips.forEach(ch=>{ch.addEventListener('mouseenter',()=>{paused=true;chips.forEach(x=>x.classList.remove('is-on'));hint(ch.dataset.case)});ch.addEventListener('focus',()=>{paused=true;hint(ch.dataset.case)});});
 cloud.addEventListener('mouseleave',()=>{paused=false;hint(null)});cloud.addEventListener('focusout',()=>{paused=false;hint(null)});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const tick=()=>{if(paused||document.hidden)return;chips[i]?.classList.remove('is-on');i=(i+1)%chips.length;chips[i].classList.add('is-on');};
 if(!cloud.classList.contains('q-belt')){tick();setInterval(tick,2600);}
})();

// 1.6.6 · language: one globe button that switches EN <-> KR (EN is the default).
(()=>{document.querySelectorAll('.language-switch').forEach(sw=>{
  const opts=[...sw.querySelectorAll('.lang-option')];if(!opts.length)return;opts.forEach(o=>o.hidden=true);
  const b=document.createElement('button');b.type='button';b.className='lang-globe';
  const label=()=>b.setAttribute('aria-label',document.documentElement.lang==='ko'?'언어 바꾸기: 지금 한국어, 누르면 English':'Switch language: now English, press for Korean');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span class="lang-code" aria-hidden="true"></span>';
  b.addEventListener('click',()=>{(opts.find(o=>o.getAttribute('aria-pressed')==='false')||opts[0]).click();label();});
  sw.prepend(b);label();});})();
// 1.6.6 · hidden door: on the Korean About page, drag the footer name onto the logo to open the version list.
(()=>{if(!/(^|\/)info(\.html)?$/.test(location.pathname))return;
  const name=document.querySelector('footer .footer-id a'),logo=document.querySelector('.editorial-header .brand');if(!name||!logo)return;
  let armed=false;name.setAttribute('draggable','true');
  name.addEventListener('dragstart',()=>{armed=document.documentElement.lang==='ko';});
  name.addEventListener('dragend',()=>{armed=false;logo.classList.remove('is-door');});
  logo.addEventListener('dragover',ev=>{if(!armed)return;ev.preventDefault();logo.classList.add('is-door');});
  logo.addEventListener('dragleave',()=>logo.classList.remove('is-door'));
  logo.addEventListener('drop',ev=>{if(!armed)return;ev.preventDefault();location.href='versions.html';});
})();

/* v1.8.0 · the display title font is on by default; ?title=a turns it off in this tab (for comparing), ?title=b turns it back on */
(function(){try{const q=new URLSearchParams(location.search).get('title');if(q)sessionStorage.setItem('title-trial',q);if(sessionStorage.getItem('title-trial')==='a')document.documentElement.classList.add('title-a');}catch(e){}})();

/* v1.7.0 · two-layer case: folds open in the edit view and when a link points inside one */
(function(){const folds=[...document.querySelectorAll('details.fold')];if(!folds.length)return;
 const openFor=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));const f=t&&t.closest('details.fold');if(f){f.open=true;t.scrollIntoView();}};
 if(document.body.classList.contains('version-compare'))folds.forEach(f=>f.open=true);
 openFor();addEventListener('hashchange',openFor);addEventListener('beforeprint',()=>folds.forEach(f=>f.open=true));
})();

/* v1.7.1 · question wheel: the card row drifts on its own, can be scrolled or dragged, loops, and curves away at the edges like a wheel */
(function(){const belt=document.querySelector('.q-belt'),track=belt&&belt.querySelector('.q-track');if(!track)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 belt.classList.add('is-wheel');let touchT=0;const rest=()=>{clearTimeout(touchT);touchT=setTimeout(()=>hold=false,1800)};
 belt.addEventListener('touchstart',()=>{clearTimeout(touchT);hold=true},{passive:true});belt.addEventListener('touchend',rest,{passive:true});belt.addEventListener('touchcancel',rest,{passive:true});const cards=[...track.children];let hold=false,drag=null,moved=0,pos=0;
 const half=()=>track.scrollWidth/2;
 let geo=[];const measure=()=>{geo=cards.map(c=>({c,x:c.offsetLeft+c.offsetWidth/2,w:c.offsetWidth}))};measure();addEventListener('resize',measure);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
 const shape=()=>{const W=belt.clientWidth,R=Math.max(W*1.05,430),mid=belt.scrollLeft+W/2;
  for(const g of geo){const x=g.x-mid;if(Math.abs(x)>W/2+g.w){g.c.style.opacity='0';continue;}
   const t=Math.max(-1.2,Math.min(1.2,x/R));
   g.c.style.transform='translateX('+(R*Math.sin(t)-x).toFixed(1)+'px) translateZ('+(R*(Math.cos(t)-1)).toFixed(1)+'px) rotateY('+(t*57.2958).toFixed(2)+'deg)';g.c.style.opacity=Math.max(0,1-Math.abs(t)*1.15).toFixed(3);}};
 const wrap=()=>{const h=half();if(pos>=h)pos-=h;else if(pos<=0)pos+=h;else return;belt.scrollLeft=pos;};
 const frame=()=>{if(Math.abs(belt.scrollLeft-pos)>1.5)pos=belt.scrollLeft;if(!hold&&!drag&&!document.hidden){pos+=.45;belt.scrollLeft=pos;}wrap();shape();requestAnimationFrame(frame);};
 belt.scrollLeft=pos=1;
 belt.addEventListener('mouseenter',()=>hold=true);belt.addEventListener('mouseleave',()=>{hold=false;drag=null;belt.classList.remove('is-drag')});
 belt.addEventListener('focusin',()=>hold=true);belt.addEventListener('focusout',()=>hold=false);
 belt.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,s:belt.scrollLeft};moved=0;});
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));if(moved>4){belt.classList.add('is-drag');belt.scrollLeft=drag.s-dx;}});
 addEventListener('pointerup',()=>{drag=null;belt.classList.remove('is-drag')});
 belt.addEventListener('click',e=>{if(moved>4){e.preventDefault();e.stopPropagation();moved=0;}},true);
 belt.addEventListener('dragstart',e=>e.preventDefault());
 requestAnimationFrame(frame);
})();

/* v1.8.2 · folds open as teasers: the first lines show and "Continue reading" reveals the rest. The question toggles between the two. Without JS they stay plain folds. */
(function(){const folds=[...document.querySelectorAll('details.fold')];if(!folds.length)return;
 const edit=document.body.classList.contains('version-compare'),cap=matchMedia('(max-width:760px)').matches?230:200;
 folds.forEach(d=>{d.open=true;d.classList.add('is-enhanced');const sum=d.querySelector('summary'),body=d.querySelector('.fold-body');
  if(edit||body.scrollHeight<=cap+80){d.classList.add('is-plain');sum.addEventListener('click',e=>e.preventDefault());return;}
  const btn=document.createElement('button');btn.type='button';btn.className='fold-more';btn.innerHTML='<span class="en">Continue reading</span><span class="ko">계속 읽기</span><span aria-hidden="true">↓</span>';
  const set=t=>{d.classList.toggle('is-teaser',t);btn.setAttribute('aria-expanded',String(!t));sum.setAttribute('aria-expanded',String(!t))};
  btn.addEventListener('click',()=>set(false));
  sum.addEventListener('click',e=>{e.preventDefault();const t=!d.classList.contains('is-teaser');set(t);if(t&&sum.getBoundingClientRect().top<0)sum.scrollIntoView({block:'start'})});
  d.appendChild(btn);set(true);d._expand=()=>set(false);
 });
 const reveal=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));const f=t&&t.closest('details.fold');if(f&&f._expand){f._expand();t.scrollIntoView()}};
 reveal();addEventListener('hashchange',reveal);addEventListener('beforeprint',()=>folds.forEach(f=>f._expand&&f._expand()));
})();

/* v2.0.5 · header: compact at the top; smaller and see-through once you scroll; after a sixth of the page it slips away while reading down, and returns at once on the way up.
   The header is fixed so its size changes never move the page; body keeps its space with --hdr-h. */
(function(){const r=document.documentElement,h=document.querySelector('header.editorial-header');if(!h)return;
 const setH=()=>{if(!r.classList.contains('hdr-scrolled'))r.style.setProperty('--hdr-h',h.offsetHeight+'px')};
 const veil=document.createElement('div');veil.className='hdr-veil';veil.setAttribute('aria-hidden','true');h.after(veil);
 r.classList.add('hdr-js','hdr-init');setH();requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.remove('hdr-init')));addEventListener('resize',setH);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setH);
 let last=scrollY,ticking=false;
 const on=()=>{ticking=false;const y=scrollY,busy=h.classList.contains('menu-open')||h.contains(document.activeElement);
  if(y>60)r.classList.add('hdr-scrolled');else if(y<20){r.classList.remove('hdr-scrolled','hdr-hidden');}
  const d=y-last,lim=document.querySelector('.home-sheets')?innerHeight*.5:Math.max(240,(r.scrollHeight-innerHeight)/6);
  if(d<-2){r.classList.remove('hdr-hidden');last=y}else if(d>6){r.classList.toggle('hdr-hidden',y>lim&&!busy);last=y}};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(on)}},{passive:true});
 h.addEventListener('focusin',()=>r.classList.remove('hdr-hidden'));on();
})();

/* v2.0.5 · while the header is see-through, its text checks what is underneath (background colour or image brightness)
   and switches between light and dark ink, with a short fade. No blending, so no colour shifts. */
(function(){const r=document.documentElement,h=document.querySelector('header.editorial-header');if(!h)return;
 const zones=[...h.querySelectorAll('.brand, nav > *, .menu-toggle')];
 const cache=new WeakMap(),cv=document.createElement('canvas');cv.width=cv.height=8;const cx=cv.getContext('2d',{willReadFrequently:true});
 const L=(R,G,B)=>(0.2126*R+0.7152*G+0.0722*B)/255;
 const imgLum=img=>{if(cache.has(img))return cache.get(img);let v=.85;try{if(img.complete&&img.naturalWidth){cx.clearRect(0,0,8,8);cx.drawImage(img,0,0,8,8);const d=cx.getImageData(0,0,8,8).data;let t=0;for(let i=0;i<d.length;i+=4)t+=L(d[i],d[i+1],d[i+2]);v=t/(d.length/4);cache.set(img,v)}}catch(e){cache.set(img,v)}return v};
 const under=(x,y)=>{for(const e of document.elementsFromPoint(x,y)){if(h.contains(e)||e.classList.contains('hdr-veil'))continue;if(e.tagName==='IMG')return imgLum(e);const m=getComputedStyle(e).backgroundColor.match(/rgba?\(([^)]+)\)/);if(m){const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);const a=p.length>3?p[3]:1;if(a>.4)return L(p[0],p[1],p[2])}}return r.classList.contains('dark')?.05:.95};
 let q=false;const check=()=>{q=false;const on=r.classList.contains('hdr-scrolled');for(const z of zones){if(!on||!z.getClientRects().length){z.classList.remove('ink-dark','ink-light');continue}const b=z.getBoundingClientRect(),y=b.top+b.height/2;let s=0,n=0;for(const f of [.2,.5,.8]){s+=under(b.left+b.width*f,y);n++}const lum=s/n;z.classList.toggle('ink-dark',lum>.55);z.classList.toggle('ink-light',lum<=.55)}};
 const ask=()=>{if(!q){q=true;requestAnimationFrame(check)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);new MutationObserver(ask).observe(r,{attributes:true,attributeFilter:['class']});ask();
})();

/* 2.0.7 · whole-card folds: a folded card opens from anywhere on it. An open card closes from its question or the Close button at its end,
   and with a mouse or trackpad from anywhere on it. A drag or a text selection never toggles a card. */
(function(){const folds=[...document.querySelectorAll('details.fold.is-enhanced:not(.is-plain)')];if(!folds.length)return;
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const skip=t=>t.closest('a,button,input,textarea,select,label,video,audio,[role=button]');
 folds.forEach(d=>{const sum=d.querySelector('summary');
  const close=document.createElement('button');close.type='button';close.className='fold-close';
  close.innerHTML='<span class="en">Close</span><span class="ko">접기</span><span aria-hidden="true">↑</span>';
  close.addEventListener('click',()=>{if(!d.classList.contains('is-teaser'))sum.click()});d.appendChild(close);
  let at=null;d.addEventListener('pointerdown',e=>{at={x:e.clientX,y:e.clientY}});
  d.addEventListener('click',e=>{const t=e.target;if(t.closest('summary')||skip(t))return;
   if((at&&Math.hypot(e.clientX-at.x,e.clientY-at.y)>6)||String(getSelection()).length)return;
   if(d.classList.contains('is-teaser')){d._expand&&d._expand();return}
   if(fine)sum.click();});
 });
})();

/* 2.0.7 · glass cursor (mouse and trackpad only), see cursor.js */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;const s=document.createElement('script');s.src='cursor.js';s.defer=true;document.head.append(s)})();


/* 2.0.8 · temporary selected background; alternatives remain at space-preview.html.
   Only dark mode changes. Preview frames own their background and skip this layer. */
(()=>{
try{if(window.frameElement && /\/space-preview(?:\.html)?$/.test(parent.location.pathname))return;}catch{}
const frame={contentDocument:document,contentWindow:window};
const mode='color';let light=100,speed=100,paused=false;
const motionOptions=[
 ['original','00 · Original','현재 배경 · 모든 별이 오른쪽으로 이동'],
 ['drift','01 · Stellar drift','별마다 고유 방향 · 기존 속도 범위 유지'],
 ['depth','02 · Deep space','별의 깊이에 따른 이동 속도 차이'],
 ['curve','03 · Organic flow','방향이 천천히 바뀌는 부드러운 곡선'],
 ['hybrid','04 · Quiet universe','먼 별은 거의 고정 · 가까운 별만 독립적으로 부유'],
 ['spatial','A · Spatial Depth','먼 별 수백 개와 가까운 흐린 별을 서로 다른 깊이로 분리'],
 ['travel','B · Space Travel','별 사이를 이동하는 3D 관찰자 시점 · 원근과 짧은 잔상'],
 ['clusters','C · Stellar Clusters','텅 빈 공간과 별 무리를 대비 · 서로 다른 흐름'],
 ['starlight','D · Living Starlight','색온도·발광·반짝임이 서로 다른 별'],
 ['atmosphere','E · Cosmic Atmosphere','기존 색감에 미세한 성운과 우주 먼지의 층을 추가']
];
const motionParams=new URLSearchParams(location.search);
const motionPreview=motionParams.has('motion')||motionParams.has('celestial')||motionParams.has('spaceLab')||motionParams.has('background');
const spacePages=[['index','Work · Home'],['ctr','CTR Improvement'],['krust','Catalina AI'],['system','Admin'],['research','Lab'],['info','About']];
const spacePage=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')||'index';
const spacePageKey='yubin-space-lab-v1:'+spacePage;
const pageDefaults={
 index:{background:'atmosphere',atmospherePower:55,motion:'drift',celestial:'living',glowLight:100,glowHue:0},
 ctr:{background:'mix',atmospherePower:24,motion:'hybrid',celestial:'off',glowLight:32,glowHue:-15,glowTone:65},
 krust:{background:'atmosphere',atmospherePower:40,motion:'hybrid',celestial:'off'},
 system:{background:'color',motion:'hybrid',celestial:'off',glowLight:32,glowHue:25,glowTone:60},
 research:{background:'atmosphere',atmospherePower:48,motion:'spatial',celestial:'off'},
 info:{background:'mix',atmospherePower:28,motion:'hybrid',celestial:'off',glowLight:30,glowHue:10}
};
if(motionPreview&&motionParams.has('spaceLab')){
 let saved={};try{saved=JSON.parse(localStorage.getItem(spacePageKey)||'{}')||{}}catch{}
 const allowed=['background','atmospherePower','atmosphereSpeed','atmosphereScale','glowLight','glowSpeed','glowHue','glowTone','glowSaturation','glowSize','glowAmplitude','motion','starSpeed','intensity','celestial','planetOpacity','planetScale','planetX','planetY','orbitSpeed','orbitOrientation','orbitPitch','orbitSpread','trailLength','orbitOpacity','orbitLines','showStars','cosmicDrift','floatingPerspective','sharedParallax','livingAtlas'];
 const base={...(pageDefaults[spacePage]||pageDefaults.index),...saved};
 for(const k of allowed)if(!motionParams.has(k)&&base[k]!=null)motionParams.set(k,String(base[k]));
}
const celestialOptions=[
 ['off','00 · 없음','원본 배경과 별 효과만'],
 ['limb','A · Distant Earth','실제 지구 표면과 구름 · 멀리 보이는 지구와 달'],
 ['rings','B · Distant Saturn','토성 표면 지도와 가는 고리 · 멀리 보이는 작은 행성'],
 ['system','C · Orbital System','여러 천체가 서로 다른 타원 궤도를 따라 공전'],
 ['eclipse','D · Eclipse','항성 앞을 지나는 어두운 행성과 코로나'],
 ['moons','E · Distant Worlds','서로 다른 거리에 놓인 행성과 위성 · 궤도선 없는 공간감'],
 ['atlas','F · Celestial Atlas','비스듬한 궤도면과 미세한 항성 지도'],
 ['living','G · You Are Here','공전하는 태양계와 좌표계 → 클릭으로 태양·지구·달 및 런던 정보']
];
const readNum=(k,def,min,max)=>motionParams.has(k)&&Number.isFinite(Number(motionParams.get(k)))?Math.min(max,Math.max(min,Number(motionParams.get(k)))):def;
const backgroundModes=['color','atmosphere','mix','off'];
let backgroundMode=backgroundModes.includes(motionParams.get('background'))?motionParams.get('background'):motionParams.get('motion')==='atmosphere'?'mix':'color';
const atmosphere={power:readNum('atmospherePower',55,0,100)/100,speed:readNum('atmosphereSpeed',100,0,300)/100,scale:readNum('atmosphereScale',122,80,220)/100};
light=readNum('glowLight',100,0,100);speed=readNum('glowSpeed',100,0,300);
const celestial={mode:celestialOptions.some(x=>x[0]===motionParams.get('celestial'))?motionParams.get('celestial'):'off',opacity:readNum('planetOpacity',90,0,100)/100,scale:readNum('planetScale',48,10,300)/100,x:readNum('planetX',83,0,120)/100,y:readNum('planetY',27,-20,120)/100,speed:readNum('orbitSpeed',100,0,300)/100,spread:readNum('orbitSpread',30,0,100)/100,orientation:readNum('orbitOrientation',0,-90,90)/100,pitch:readNum('orbitPitch',18,0,90)/100,wake:readNum('trailLength',90,0,360)/100,orbitAlpha:readNum('orbitOpacity',12,0,100)/100,lines:motionParams.get('orbitLines')!=='0',stars:motionParams.get('showStars')!=='0'};
const livingFx={drift:readNum('cosmicDrift',0,0,100)/100,perspective:readNum('floatingPerspective',0,0,100)/100,parallax:readNum('sharedParallax',0,0,100)/100,atlas:readNum('livingAtlas',0,0,100)/100};
let orbitClock=0,sceneClock=0;
let livingHover=false,livingOpen=false,liveGlobe=null,liveHit=null,liveNav=null;
let livingStage=celestial.mode==='living'&&['earth','orbit'].includes(motionParams.get('stage'))?1:0;
let livingView=livingStage,livingFrame=0,livingHoverArmed=true,livingOrbitFreeze=null;
function setLivingStage(n){
 livingStage=n>0?1:0;livingOpen=livingStage>0;livingHover=false;if(!livingStage)livingOrbitFreeze=null;
 document.documentElement.classList.toggle('living-explore',livingOpen);
 if(liveNav){liveNav.hidden=!livingOpen;liveNav.querySelector('[data-live-stage]').textContent='02 / EARTH · SUN · MOON';liveNav.querySelector('button').textContent='← Deep space'}
 if(liveHit){liveHit.hidden=Boolean(livingStage);liveHit.setAttribute('aria-label','Enter the solar system');liveHit.querySelector('span').textContent='EXPLORE ↗'}
 const u=new URL(location.href);if(livingStage)u.searchParams.set('stage','orbit');else u.searchParams.delete('stage');history.replaceState(null,'',u);
}

const advancedModes=['spatial','travel','clusters','starlight','atmosphere'];
let motionIntensity=motionParams.has('intensity')&&Number.isFinite(Number(motionParams.get('intensity')))?Math.max(0,Math.min(1,Number(motionParams.get('intensity'))/100)):1;
let starMotion=motionOptions.some(x=>x[0]===motionParams.get('motion'))?motionParams.get('motion'):'original';
let starSpeed=motionPreview&&motionParams.has('starSpeed')&&Number.isFinite(Number(motionParams.get('starSpeed')))?Math.max(0,Math.min(3,Number(motionParams.get('starSpeed')))):1;
let starClock=0;
function starOffset(s,z,t){
 const a=s.p,v=(1+z)*5;
 if(starMotion==='original')return [v*t,0];
 if(starMotion==='drift')return [Math.cos(a)*v*t,Math.sin(a)*v*t];
 if(starMotion==='depth'){const k=.45+Math.pow(s.z,3)*17;return [Math.cos(a)*k*t,Math.sin(a)*k*t]}
 const omega=(s.x>.5?1:-1)*(.035+s.y*.04);
 const k=starMotion==='hybrid'?(s.z<.65?.12+s.z*.45:1+Math.pow((s.z-.65)/.35,2)*12):v;
 return [k*(Math.sin(a+omega*t)-Math.sin(a))/omega,k*(Math.cos(a)-Math.cos(a+omega*t))/omega];
}

const rad=Math.PI/180,wrapDegrees=x=>((x%360)+360)%360;
let astroPromise=null,astroMemo=null,astroError=false;
function loadAstronomy(){
 if(window.Astronomy)return;
 if(astroPromise)return;
 astroPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='assets/celestial/astronomy.browser.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s)}).catch(()=>{astroError=true;});
}
function astronomyState(date=new Date()){
 const A=window.Astronomy;if(!A){loadAstronomy();return null}
 if(astroMemo&&Math.abs(date.getTime()-astroMemo.date.getTime())<1000)return astroMemo;
 try{
  const e=A.Ecliptic(A.HelioVector('Earth',date)),m=A.EclipticGeoMoon(date),observer=new A.Observer(51.5074,-.1278,0);
  const sun=A.Equator('Sun',date,observer,true,true),alt=A.Horizon(date,observer,sun.ra,sun.dec,'normal').altitude;
  const phase=A.MoonPhase(date),illum=A.Illumination('Moon',date).phase_fraction;
  const geo=A.EquatorFromVector(A.RotateVector(A.Rotation_EQJ_EQD(date),A.GeoVector('Sun',date,true)));const sunLon=wrapDegrees(geo.ra*15-A.SiderealTime(date)*15+180)-180;
  const solarLon=wrapDegrees(e.elon+180),season=solarLon<90?'Spring':solarLon<180?'Summer':solarLon<270?'Autumn':'Winter';
  const planets={};for(const body of ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune']){const v=A.Ecliptic(A.HelioVector(body,date));planets[body]=v.elon}return astroMemo={date,earth:e.elon,moon:m.lon,moonLat:m.lat,phase,illum,decl:geo.dec,sunLon,alt,season,planets};
 }catch(err){astroError=true;return null}
}

function mountLivingExplore(){
 const st=document.createElement('style');st.textContent='#living-hit{position:fixed;z-index:98;transform:translate(-50%,-50%);border:0;border-radius:50%;background:transparent;color:#b7cbe3;min-width:48px;min-height:48px;cursor:pointer;pointer-events:auto;padding:0}#living-hit span{position:absolute;left:50%;top:100%;transform:translateX(-50%);white-space:nowrap;font:10px/1.4 system-ui;letter-spacing:.12em;opacity:0;transition:opacity .25s}#living-hit:hover span,#living-hit:focus-visible span{opacity:1}#living-hit:focus-visible{outline:1px solid #a5c1e3;outline-offset:3px}#living-hit[hidden],#living-nav[hidden]{display:none!important}#living-nav{position:fixed;z-index:2147483010;inset:0;pointer-events:none;color:#cbd9eb;font:11px/1.5 system-ui}#living-nav .living-nav-top{position:absolute;top:30px;left:clamp(18px,5vw,80px);right:clamp(18px,5vw,80px);display:flex;align-items:center;gap:18px}#living-nav button{pointer-events:auto;border:0;border-bottom:1px solid #a5b6cc66;border-radius:0;background:transparent;color:#dce8f7;padding:7px 0;font:12px system-ui;cursor:pointer}#living-nav [data-live-stage]{letter-spacing:.18em;color:#8ba1bf}#living-nav .living-exit{margin-left:auto}#living-nav .living-nav-foot{position:absolute;left:clamp(18px,5vw,80px);right:clamp(18px,5vw,80px);bottom:24px;color:#8294af;letter-spacing:.08em;font-size:9px;display:flex;justify-content:space-between;gap:12px}#living-nav a{pointer-events:auto;color:#9aacc5;text-decoration:underline}html.living-explore :is(main,header.editorial-header,footer,.hdr-veil,#motion-lab,#motion-restore){opacity:0!important;pointer-events:none!important;visibility:hidden!important}html.living-explore{overflow:hidden}html.living-explore body{overflow:hidden}html.cur-on #living-nav :is(button,a),html.cur-on #living-hit{cursor:pointer!important}html.living-explore #space-layer{display:block!important}';document.head.append(st);
 const hit=document.createElement('button');hit.id='living-hit';hit.type='button';hit.hidden=true;hit.setAttribute('aria-label','Enter the solar system');hit.innerHTML='<span>EXPLORE ↗</span>';document.body.append(hit);liveHit=hit;
 const nav=document.createElement('div');nav.id='living-nav';nav.hidden=true;nav.innerHTML='<div class="living-nav-top"><button type="button" class="living-back">← Deep space</button><span data-live-stage>02 / ORBITAL VIEW</span><button type="button" class="living-exit">Return to portfolio ×</button></div><div class="living-nav-foot"><span>YOU ARE HERE / LIVE EPHEMERIDES · NOT TO SCALE</span><a href="https://github.com/cosinekitty/astronomy" target="_blank" rel="noopener">Astronomy Engine · MIT</a></div>';document.body.append(nav);liveNav=nav;
 hit.onpointerenter=()=>{livingHover=true};hit.onpointerleave=()=>{livingHover=false;livingHoverArmed=true};hit.onfocus=()=>livingHover=true;hit.onblur=()=>livingHover=false;
 hit.onclick=()=>{if(celestial.mode==='living'&&!livingStage){setLivingStage(1);nav.querySelector('button').focus({preventScroll:true})}};
 nav.querySelector('.living-back').onclick=()=>{setLivingStage(livingStage-1);if(!livingStage)hit.focus({preventScroll:true})};
 nav.querySelector('.living-exit').onclick=()=>{setLivingStage(0);hit.focus({preventScroll:true})};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&livingStage>0){e.preventDefault();e.stopImmediatePropagation();setLivingStage(livingStage-1)}},true);
 if(livingStage)setLivingStage(livingStage);

 return {hit,dlg:nav};
}

function mountMotionPreview(){
 if(!motionPreview)return;
 const robots=document.createElement('meta');robots.name='robots';robots.content='noindex,nofollow';document.head.append(robots);
 const panel=document.createElement('aside');panel.id='motion-lab';panel.setAttribute('aria-label','Star motion comparison');
 const style=document.createElement('style');
 style.textContent='#motion-lab{position:fixed;right:20px;bottom:20px;z-index:2147483005;width:min(330px,calc(100vw - 40px));max-height:calc(100dvh - 40px);overflow:auto;background:rgba(12,17,26,.94);backdrop-filter:blur(20px);border:1px solid #ffffff24;border-radius:16px;padding:16px;color:#e8edf5;font:13px/1.5 system-ui,sans-serif;box-shadow:0 12px 40px #0007;box-sizing:border-box}#motion-lab *{box-sizing:border-box;letter-spacing:normal}#motion-lab h2{font:600 18px/1.3 system-ui;margin:4px 0 6px;color:inherit}#motion-lab small{font:10px/1.5 monospace;letter-spacing:1.5px;color:#99a8bd}#motion-lab p{margin:8px 0;color:#aebbd0;font:12px/1.5 system-ui}#motion-lab .motion-options{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:12px 0}#motion-lab .motion-options button:first-child{grid-column:1/-1}#motion-lab .motion-options button:nth-child(n+6){border-color:#879bb65c}#motion-lab .motion-options button[aria-pressed=true]{border-color:#dbe7fa}#motion-lab button,#motion-restore{font:12px/1.4 system-ui;color:#e8edf5;background:#ffffff08;border:1px solid #ffffff25;border-radius:7px;padding:8px 10px;cursor:pointer;text-align:left}#motion-lab button[aria-pressed=true]{background:#dbe7fa;color:#101828;border-color:#dbe7fa}#motion-lab label{display:flex;align-items:center;gap:9px;margin:12px 0}#motion-lab input{width:100%;min-width:0;accent-color:#b9cdf4}#motion-lab output{min-width:38px;text-align:right;font-variant-numeric:tabular-nums}#motion-lab .motion-actions{display:flex;gap:6px;flex-wrap:wrap}#motion-restore{position:fixed;right:20px;bottom:20px;z-index:2147483005;background:#101827ee}#motion-lab button:focus-visible,#motion-restore:focus-visible{outline:2px solid #bdd7ff;outline-offset:2px}#motion-lab[hidden],#motion-restore[hidden]{display:none!important}';
 document.head.append(style);
 panel.innerHTML='<small>BACKGROUND / MOTION STUDY</small><h2>별의 움직임 비교</h2><p>실제 포트폴리오 · 다크 모드에서 비교</p><div class="motion-options"></div><p id="motion-description"></p><label>속도 <input id="motion-speed" type="range" min="0" max="3" step=".1" aria-label="별의 이동 속도"><output id="motion-value"></output></label><label id="motion-intensity-label">효과 강도 <input id="motion-intensity" type="range" min="0" max="100" step="5" aria-label="새 효과 강도"><output id="motion-intensity-value"></output></label><div class="motion-actions"><button id="motion-reset">초기 위치</button><button id="motion-hide">화면만 보기</button><button id="motion-copy">링크 복사</button></div><p id="motion-status" aria-live="polite">천체와 별은 독립 조절 가능. 별을 끄고 천체만 비교하거나 함께 합성해.</p>';
 panel.querySelector('h2').textContent='Space Lab · 통합 컨트롤러';
 const mainActions=panel.querySelector('.motion-actions');
 const topbar=document.createElement('div');topbar.id='motion-drag';topbar.innerHTML='<span>⋮⋮ 패널 이동</span><button type="button" id="motion-dock">오른쪽으로</button><button type="button" id="motion-minimize">−</button>';panel.prepend(topbar);
 const combined=document.createElement('div');combined.id='motion-combined';combined.innerHTML='<label class="celestial-check"><span>별 효과 켜기</span><input id="motion-stars-on" type="checkbox"></label><label class="celestial-check"><span>천체 레이어 켜기</span><input id="motion-sky-on" type="checkbox"></label><p id="motion-composition"></p>';panel.insertBefore(combined,panel.querySelector('.motion-options'));
 let lastSky=celestial.mode==='off'?'limb':celestial.mode;

 const pageRow=document.createElement('div');pageRow.innerHTML='<label>페이지 <select id="space-page" aria-label="미리볼 페이지"></select></label><div class="motion-actions"><button type="button" id="space-save">이 페이지 설정 저장</button><button type="button" id="space-default">페이지 기본값</button></div><p>페이지별 저장값은 이 브라우저에만 보존돼. 공개 사이트는 그대로.</p>';panel.insertBefore(pageRow,panel.querySelector('.motion-options'));
 const pageSelect=pageRow.querySelector('select');for(const [key,label] of spacePages){const option=document.createElement('option');option.value=key;option.textContent=label;pageSelect.append(option)}pageSelect.value=spacePages.some(x=>x[0]===spacePage)?spacePage:'index';
 pageSelect.onchange=()=>{location.href=pageSelect.value+'.html?spaceLab=1'};
 pageRow.querySelector('#space-default').onclick=()=>{try{localStorage.removeItem(spacePageKey)}catch{}location.href=location.pathname+'?spaceLab=1'};
 const starFields=document.createElement('details');starFields.open=false;starFields.innerHTML='<summary>02 · 별 효과</summary>';
 for(const selector of ['.motion-options','#motion-description','label:has(#motion-speed)','#motion-intensity-label']){const el=panel.querySelector(selector);if(el)starFields.append(el)}
 panel.insertBefore(starFields,mainActions);
 const skyFields=document.createElement('details');skyFields.open=false;skyFields.innerHTML='<summary>03 · 천체와 궤도</summary><div class="celestial-options"></div><p id="celestial-desc"></p><div id="celestial-controls"></div>';
 panel.insertBefore(skyFields,mainActions);
 const bgFields=document.createElement('details');bgFields.open=true;bgFields.innerHTML='<summary>01 · 배경 조명과 성운</summary><div class="celestial-options" id="bg-options"></div><div id="bg-controls"></div>';panel.insertBefore(bgFields,starFields);
 const bgOptions=bgFields.querySelector('#bg-options'),bgControls=bgFields.querySelector('#bg-controls');
 for(const [id,label] of [['color','기존 컬러 빛'],['atmosphere','E · 성운만'],['mix','빛 + 성운'],['off','배경 빛 OFF']]){const b=document.createElement('button');b.type='button';b.dataset.bg=id;b.textContent=label;b.onclick=()=>{backgroundMode=id;sync()};bgOptions.append(b)}
 const bgSpecs=[['glowLight','컬러 밝기',0,100,()=>light,v=>light=v,'color','%'],['glowSpeed','컬러 움직임',0,300,()=>speed,v=>speed=v,'color','%'],['glowHue','색상',-180,180,()=>extra.hue,v=>extra.hue=v,'color','°'],['glowTone','명도',20,180,()=>extra.tone,v=>extra.tone=v,'color','%'],['glowSaturation','채도',0,150,()=>extra.saturation,v=>extra.saturation=v,'color','%'],['glowSize','빛 크기',40,140,()=>extra.size,v=>extra.size=v,'color','%'],['glowAmplitude','이동 폭',0,100,()=>extra.amplitude,v=>extra.amplitude=v,'color','%'],['atmospherePower','성운 밝기',0,100,()=>atmosphere.power*100,v=>atmosphere.power=v/100,'atmosphere','%'],['atmosphereSpeed','성운 움직임',0,300,()=>atmosphere.speed*100,v=>atmosphere.speed=v/100,'atmosphere','%'],['atmosphereScale','성운 크기',80,220,()=>atmosphere.scale*100,v=>atmosphere.scale=v/100,'atmosphere','%']];
 for(const [key,label,min,max,get,set,group,unit] of bgSpecs){const el=document.createElement('label');el.innerHTML='<span>'+label+'</span><input type="range" min="'+min+'" max="'+max+'" step="1" aria-label="'+label+'"><output></output>';const input=el.querySelector('input');input.dataset.bgKey=key;input.oninput=()=>{set(Number(input.value));sync()};bgControls.append(el)}
 const fxFields=document.createElement('details');fxFields.open=true;fxFields.innerHTML='<summary>04 · 태양계 공간 움직임 (G)</summary><p>A–D 각각 0% = 끄기. 동시에 적용 가능.</p><div id="living-fx-presets" class="celestial-options"></div><div id="living-fx-controls"></div>';panel.insertBefore(fxFields,mainActions);
 const fxSpecs=[['drift','cosmicDrift','A · Cosmic Drift'],['perspective','floatingPerspective','B · Floating Perspective'],['parallax','sharedParallax','C · Shared Parallax'],['atlas','livingAtlas','D · Living Atlas']];
 const fxPresets=fxFields.querySelector('#living-fx-presets'),fxControls=fxFields.querySelector('#living-fx-controls');
 for(const [key,param,label] of fxSpecs){const b=document.createElement('button');b.type='button';b.textContent=label+' 단독';b.onclick=()=>{for(const k of Object.keys(livingFx))livingFx[k]=k===key?.65:0;celestial.mode='living';celestial.lines=true;lastSky='living';loadAstronomy();sync()};fxPresets.append(b);const el=document.createElement('label');el.innerHTML='<span>'+label+'</span><input type="range" min="0" max="100" step="1" aria-label="'+label+'"><output></output>';const input=el.querySelector('input');input.dataset.fx=key;input.oninput=()=>{livingFx[key]=Number(input.value)/100;sync()};fxControls.append(el)}
 for(const [label,values] of [['A+B+D 조합',{drift:.45,perspective:.45,parallax:0,atlas:.65}],['모두 OFF',{drift:0,perspective:0,parallax:0,atlas:0}]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{Object.assign(livingFx,values);if(label!=='모두 OFF'){celestial.mode='living';lastSky='living';celestial.lines=true;loadAstronomy()}sync()};fxPresets.append(b)}
 const extras=document.createElement('style');extras.textContent='#motion-lab details{margin:10px 0;border-top:1px solid #ffffff25;padding-top:8px}#motion-lab summary{cursor:pointer;font:600 13px/1.5 system-ui;padding:3px 0}#motion-lab .celestial-options{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:10px}#motion-lab .celestial-options button:first-child{grid-column:1/-1}#motion-lab label.celestial-check{justify-content:space-between}#motion-lab label.celestial-check input{width:auto;flex:none}#motion-lab #celestial-controls label{font-size:12px;margin:8px 0}#motion-lab #celestial-controls label>span{min-width:68px}#motion-lab #celestial-controls input[type=range]{flex:1}';document.head.append(extras);extras.textContent+='#motion-lab select{flex:1;min-width:0;background:#111927;color:#e8edf5;border:1px solid #ffffff30;border-radius:6px;padding:6px}#bg-controls label{font-size:12px;margin:8px 0}#bg-controls label>span{min-width:80px}';
 extras.textContent+='#motion-lab{left:16px;right:auto;bottom:16px;width:min(340px,calc(100vw - 32px));max-height:min(76dvh,700px);z-index:2147483005}#motion-drag{display:flex;align-items:center;gap:6px;margin-bottom:9px;touch-action:none;cursor:grab;font:11px system-ui;color:#aebbd0}#motion-drag span{flex:1}#motion-lab #motion-drag button{font-size:10px;padding:5px 7px}#motion-combined{padding:7px 9px;border:1px solid #ffffff20;border-radius:8px;margin:10px 0}#motion-combined label{margin:5px 0}#motion-combined p{font-size:10px;margin:4px 0}#motion-lab.is-compact{max-height:150px;overflow:hidden}#motion-lab.is-compact>*:not(#motion-drag):not(#motion-combined){display:none}#motion-restore{left:16px;right:auto}html.cur-on :is(#motion-lab,#motion-restore,#living-dialog),html.cur-on :is(#motion-lab,#motion-restore,#living-dialog) *{cursor:auto!important}html.cur-on :is(#motion-lab,#motion-restore,#living-dialog) :is(button,summary,input[type=range],input[type=checkbox],a),html.cur-on #motion-restore{cursor:pointer!important}html.cur-on #motion-drag,html.cur-on #motion-drag span{cursor:grab!important}html.cur-on #living-hit{cursor:pointer!important}html.motion-ui-pointer .cur>*{opacity:0!important}';
 const credit=document.createElement('p');credit.style.fontSize='10px';credit.innerHTML='표면 지도: <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener" style="color:#bfd2f2;text-decoration:underline">Solar System Scope</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" style="color:#bfd2f2">CC BY 4.0</a> · 구형 투영·조명 가공. <span id="celestial-asset-status"></span>';skyFields.append(credit);
 const celestialBtns=skyFields.querySelector('.celestial-options'),celestialControls=skyFields.querySelector('#celestial-controls');
 for(const [id,name] of celestialOptions){const b=document.createElement('button');b.type='button';b.dataset.celestial=id;b.textContent=name;b.onclick=()=>{celestial.mode=id;if(id!=='off')lastSky=id;orbitClock=0;if(id==='living'){celestial.lines=true;livingHoverArmed=true;loadAstronomy()}sync()};celestialBtns.append(b)}
 const specs=[['opacity','천체 불투명도',0,100,1],['scale','천체 크기',10,300,2],['x','가로 위치',0,120,1],['y','세로 위치',-20,120,1],['speed','공전 속도',0,300,5],['orientation','전체 궤도면 회전 (Roll)',-90,90,1],['pitch','궤도면 바라보는 각도',0,90,1],['spread','궤도 기울기 차이',0,100,5],['wake','꼬리 길이',0,360,5],['orbitAlpha','전체 궤도선 불투명도',0,100,1]];
 for(const [key,name,min,max,step] of specs){const label=document.createElement('label');label.innerHTML='<span>'+name+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+name+'"><output></output>';const input=label.querySelector('input');input.dataset.celestialControl=key;input.oninput=()=>{celestial[key]=Number(input.value)/100;sync()};celestialControls.append(label)}
 for(const [key,name] of [['lines','궤도선 표시']]){const label=document.createElement('label');label.className='celestial-check';label.innerHTML='<span>'+name+'</span><input type="checkbox" aria-label="'+name+'">';const input=label.querySelector('input');input.dataset.celestialControl=key;input.onchange=()=>{celestial[key]=input.checked;sync()};celestialControls.append(label)}
 const restore=document.createElement('button');restore.id='motion-restore';restore.textContent='모션 비교 열기';restore.hidden=true;
 document.body.append(panel,restore);
 const {hit:livingButton,dlg:livingDialog}=mountLivingExplore();
 for(const el of [panel,restore,livingDialog,livingButton]){el.addEventListener('pointerenter',()=>document.documentElement.classList.add('motion-ui-pointer'));el.addEventListener('pointerleave',()=>document.documentElement.classList.remove('motion-ui-pointer'))}
 let drag=null,dockRight=false;
 function dock(){panel.style.left=dockRight?'auto':'16px';panel.style.right=dockRight?'16px':'auto';panel.style.top='auto';panel.style.bottom='16px';panel.querySelector('#motion-dock').textContent=dockRight?'왼쪽으로':'오른쪽으로'}
 topbar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const b=panel.getBoundingClientRect();drag={x:e.clientX-b.left,y:e.clientY-b.top};topbar.setPointerCapture(e.pointerId)});
 topbar.addEventListener('pointermove',e=>{if(!drag)return;const b=panel.getBoundingClientRect();panel.style.left=Math.max(4,Math.min(innerWidth-b.width-4,e.clientX-drag.x))+'px';panel.style.top=Math.max(4,Math.min(innerHeight-b.height-4,e.clientY-drag.y))+'px';panel.style.right='auto';panel.style.bottom='auto'});
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])topbar.addEventListener(evt,()=>drag=null);
 panel.querySelector('#motion-dock').onclick=()=>{dockRight=!dockRight;dock()};
 panel.querySelector('#motion-minimize').onclick=()=>{const b=panel.classList.toggle('is-compact');panel.querySelector('#motion-minimize').textContent=b?'+':'−'};
 addEventListener('resize',dock);
 panel.querySelector('#motion-stars-on').onchange=e=>{celestial.stars=e.target.checked;sync()};
 panel.querySelector('#motion-sky-on').onchange=e=>{if(e.target.checked){celestial.mode=lastSky;if(lastSky==='living')loadAstronomy()}else{lastSky=celestial.mode;celestial.mode='off'}sync()};
 const opts=panel.querySelector('.motion-options'),slider=panel.querySelector('#motion-speed');
 function sync(){for(const [key,param,label] of fxSpecs){const input=fxControls.querySelector('[data-fx="'+key+'"]');input.value=Math.round(livingFx[key]*100);input.nextElementSibling.textContent=input.value+'%'}for(const b of bgOptions.children)b.setAttribute('aria-pressed',String(b.dataset.bg===backgroundMode));for(const [key,label,min,max,get,set,group,unit] of bgSpecs){const input=bgControls.querySelector('[data-bg-key="'+key+'"]');input.value=Math.round(get());input.nextElementSibling.textContent=Math.round(get())+unit;input.closest('label').style.display=(backgroundMode===group||backgroundMode==='mix')?'flex':'none'}panel.querySelector('#motion-stars-on').checked=celestial.stars;panel.querySelector('#motion-sky-on').checked=celestial.mode!=='off';panel.querySelector('#motion-composition').textContent=(celestial.stars?'★ '+motionOptions.find(x=>x[0]===starMotion)[1]:'별 OFF')+'  /  '+(celestial.mode==='off'?'천체 OFF':'◎ '+celestialOptions.find(x=>x[0]===celestial.mode)[1]);if(celestial.mode!=='living'&&livingStage)setLivingStage(0);if(liveHit)liveHit.hidden=celestial.mode!=='living'||livingStage===1;for(const b of opts.children)b.setAttribute('aria-pressed',String(b.dataset.motion===starMotion));panel.querySelector('#motion-description').textContent=motionOptions.find(x=>x[0]===starMotion)[2];slider.value=starSpeed;panel.querySelector('#motion-value').textContent=starSpeed.toFixed(1)+'×';const u=new URL(location.href);u.searchParams.set('spaceLab','1');for(const [key,param] of fxSpecs)u.searchParams.set(param,Math.round(livingFx[key]*100));u.searchParams.set('background',backgroundMode);for(const [key,label,min,max,get] of bgSpecs)u.searchParams.set(key,Math.round(get()));u.searchParams.set('motion',starMotion);u.searchParams.set('starSpeed',starSpeed);u.searchParams.set('intensity',Math.round(motionIntensity*100));panel.querySelector('#motion-intensity').value=Math.round(motionIntensity*100);panel.querySelector('#motion-intensity-value').textContent=Math.round(motionIntensity*100)+'%';panel.querySelector('#motion-intensity-label').style.display=advancedModes.includes(starMotion)?'flex':'none';u.searchParams.set('celestial',celestial.mode);
 for(const [key,param] of [['opacity','planetOpacity'],['scale','planetScale'],['x','planetX'],['y','planetY'],['speed','orbitSpeed'],['orientation','orbitOrientation'],['pitch','orbitPitch'],['spread','orbitSpread'],['wake','trailLength'],['orbitAlpha','orbitOpacity']])u.searchParams.set(param,Math.round(celestial[key]*100));
 u.searchParams.set('orbitLines',celestial.lines?'1':'0');u.searchParams.set('showStars',celestial.stars?'1':'0');
 for(const b of celestialBtns.children)b.setAttribute('aria-pressed',String(b.dataset.celestial===celestial.mode));
 skyFields.querySelector('#celestial-desc').textContent=celestialOptions.find(x=>x[0]===celestial.mode)[2];
 for(const input of celestialControls.querySelectorAll('input')){const key=input.dataset.celestialControl;if(input.type==='checkbox'){input.checked=celestial[key]}else{input.value=Math.round(celestial[key]*100);input.nextElementSibling.textContent=Math.round(celestial[key]*100)+(['wake','orientation','pitch'].includes(key)?'°':'%')}input.disabled=(celestial.mode==='off'&&key!=='stars')||(['orientation','pitch','spread','wake','orbitAlpha'].includes(key)&&celestial.mode!=='living');if(['orientation','pitch','spread','wake','orbitAlpha'].includes(key))input.closest('label').style.display=celestial.mode==='living'?'flex':'none'}
 history.replaceState(null,'',u);}
 for(const [id,label] of motionOptions){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.motion=id;b.onclick=()=>{starMotion=id;celestial.stars=true;if(id==='atmosphere'&&backgroundMode==='color')backgroundMode='mix';starClock=0;sync()};opts.append(b)}
 slider.oninput=()=>{starSpeed=Number(slider.value);sync()};
 panel.querySelector('#motion-intensity').oninput=e=>{motionIntensity=Number(e.target.value)/100;sync()};
 panel.querySelector('#motion-reset').onclick=()=>{starClock=0;orbitClock=0;sceneClock=0};
 panel.querySelector('#motion-hide').onclick=()=>{panel.hidden=true;restore.hidden=false;document.documentElement.classList.remove('motion-ui-pointer')};
 restore.onclick=()=>{panel.hidden=false;restore.hidden=true};
 panel.querySelector('#motion-copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);panel.querySelector('#motion-status').textContent='현재 페이지 설정 링크 복사 완료'}catch{panel.querySelector('#motion-status').textContent='주소창의 링크를 복사해줘.'}};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!livingOpen){panel.hidden=false;restore.hidden=true}});
 if(celestial.mode==='living')loadAstronomy();sync();
 pageRow.querySelector('#space-save').onclick=()=>{try{const settings=Object.fromEntries(new URLSearchParams(location.search));delete settings.stage;delete settings.spaceLab;localStorage.setItem(spacePageKey,JSON.stringify(settings));panel.querySelector('#motion-status').textContent='이 페이지 설정 저장 완료'}catch{panel.querySelector('#motion-status').textContent='브라우저 저장 실패 · 링크 복사 사용'}};
 for(const link of document.querySelectorAll('a[href]')){try{const u=new URL(link.href,location.href);const key=(u.pathname.split('/').pop()||'index').replace(/\.html$/,'');if(u.origin===location.origin&&spacePages.some(x=>x[0]===key)&&u.pathname!==location.pathname){u.searchParams.set('spaceLab','1');link.href=u.href}}catch{}}
}


/* Visual studies: seeded particles, perspective projection, clustered distributions,
   star optics and a cached procedural dust field. No external assets. */
function createSpaceStudies(doc){
 let seed=126891;
 const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const tau=Math.PI*2,wrap=(x,n)=>((x%n)+n)%n;
 const normal=()=>Math.sqrt(-2*Math.log(Math.max(1e-9,rnd())))*Math.cos(tau*rnd());
 const pts=Array.from({length:760},(_,i)=>({x:rnd(),y:rnd(),z:rnd(),a:rnd()*tau,p:rnd()*tau,v:rnd(),c:rnd(),n:normal(),m:normal(),g:i%5}));
 const centers=[[.12,.26],[.76,.16],[.86,.73],[.37,.88],[.57,.39]];
 const dust=doc.createElement('canvas');dust.width=440;dust.height=280;
 const dc=dust.getContext('2d');
 function hash(x,y){let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
 function noise(x,y){let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);let a=hash(i,j)*(1-u)+hash(i+1,j)*u,b=hash(i,j+1)*(1-u)+hash(i+1,j+1)*u;return a*(1-v)+b*v}
 function fbm(x,y){let s=0,a=.5;for(let j=0;j<6;j++){s+=a*noise(x,y);x=x*2.03+11.5;y=y*2.01+9.3;a*=.5}return s}
 if(dc){const im=dc.createImageData(dust.width,dust.height);for(let y=0;y<dust.height;y++)for(let x=0;x<dust.width;x++){
  const u=x/dust.width,v=y/dust.height,q=fbm(u*5+12,v*4+20),r=fbm(u*7+q*3,v*6+q*2);
  const ridge=Math.exp(-Math.pow((v-(.77-.50*u+.12*Math.sin(u*9)))*4.2,2));
  const cloud=Math.max(0,(r-.32)*2.8)*ridge;
  const i=(y*dust.width+x)*4,c=fbm(u*2+2,v*3+9);
  im.data[i]=Math.round(64+110*c);im.data[i+1]=Math.round(87+65*(1-c));im.data[i+2]=Math.round(158+63*c);im.data[i+3]=Math.min(130,Math.round(cloud*140));
 }dc.putImageData(im,0,0)}
 function dot(ctx,x,y,r,col,a,halo=0,spike=false){
  if(a<=.005||r<=0)return;
  ctx.globalAlpha=Math.min(1,a);
  if(halo>0){const g=ctx.createRadialGradient(x,y,0,x,y,halo);g.addColorStop(0,'rgba('+col+',.65)');g.addColorStop(.24,'rgba('+col+',.20)');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(x-halo,y-halo,halo*2,halo*2)}
  ctx.fillStyle='rgb('+col+')';ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  if(spike){ctx.globalAlpha=a*.48;ctx.strokeStyle='rgb('+col+')';ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(x-halo*.83,y);ctx.lineTo(x+halo*.83,y);ctx.moveTo(x,y-halo);ctx.lineTo(x,y+halo);ctx.stroke()}
 }
 function draw(ctx,w,h,t,px,py,scroll,mode,I,moving){
 const base=Math.min(w,h),cX=w*.5,cY=h*.48;
 ctx.save();
 
 for(let i=0;i<pts.length;i++){
  const s=pts[i],z=s.z,near=Math.pow(z,3),col=s.c<.17?'255,215,174':s.c>.78?'166,201,255':'221,232,249';
  let x,y,r,alpha,halo=0,spike=false;
  if(mode==='spatial'){
   const v=.25+near*24;x=wrap(s.x*w+Math.cos(s.a)*v*t+px*near*75,w);y=wrap(s.y*h+Math.sin(s.a)*v*t+py*near*65-scroll*.022*near,h);
   r=.22+near*1.05;alpha=.14+near*.52;
   if(z>.965){halo=6+near*8*I;r=.8+near*.55;alpha=.50}
   if(i>=Math.round(320+440*I))continue;
  }else if(mode==='travel'){
   if(i>=Math.round(240+280*I))continue;
   const depth=1-wrap(s.z+t*(.012+.015*I),1)*.96;
   const f=.7/depth;const dx=(s.x-.5)*w,dy=(s.y-.5)*h;
   x=cX+dx*f-px*45*f;y=cY+dy*f-py*45*f;
   if(x<0||x>w||y<0||y>h)continue;
   const fade=Math.min(1,depth*14, (1-depth)*20);
   r=.25+Math.min(2.3,.17/depth);alpha=(.20+Math.min(.65,.09/depth))*fade;
   if(I>.05&&depth<.65){const len=Math.min(35,Math.pow(1/depth,1.6)*1.7)*I;const a=Math.atan2(y-cY,x-cX);ctx.globalAlpha=alpha*.55;const tx=x-Math.cos(a)*len,ty=y-Math.sin(a)*len,g=ctx.createLinearGradient(tx,ty,x,y);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(1,'rgba('+col+',.85)');ctx.strokeStyle=g;ctx.lineWidth=Math.max(.35,r*.65);ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke()}
   halo=depth<.18?5*I:0;
  }else if(mode==='clusters'){
   if(i>=Math.round(260+400*I))continue;
   const group=s.g,center=centers[group],a=group*1.7+1;
   const mix=I*(i%7===0?.15:1),sx=s.x*(1-mix)+(center[0]+s.n*(.055+.025*group/4))*mix,sy=s.y*(1-mix)+(center[1]+s.m*(.075+.018*group))*mix;
   x=wrap(sx*w+Math.cos(a)*t*(1+group*.65)+Math.cos(s.a)*t*.45+px*near*25,w);y=wrap(sy*h+Math.sin(a)*t*(1+group*.65)+Math.sin(s.a)*t*.45+py*near*20,h);
   r=.22+near*1.05;alpha=.12+near*.65;halo=z>.97?6*I:0;
  }else if(mode==='starlight'){
   if(i>=Math.round(240+210*I))continue;
   const v=.6+near*8;x=wrap(s.x*w+Math.cos(s.a)*t*v+px*near*22,w);y=wrap(s.y*h+Math.sin(s.a)*t*v+py*near*20,h);
   const blink=.64+.36*Math.sin(t*(.6+s.v*1.8)+s.p);
   r=.28+near*1.35;alpha=(.20+near*.72)*(1-I+I*blink);
   if(z>.91){halo=(5+near*11)*I;spike=z>.982&&I>.4;alpha=Math.max(.25,alpha)}
  }else{
   if(i>=Math.round(300+460*I))continue;
   const v=.15+near*5;
   x=wrap(s.x*w+Math.cos(s.a)*t*v+px*near*36,w);y=wrap(s.y*h+Math.sin(s.a)*t*v+py*near*28,h);
   r=.16+near*.85;alpha=.09+near*.60;
   if(z>.976){halo=5*I;r=1.1;alpha=.68}
  }
  dot(ctx,x,y,r,col,alpha,halo,spike);
 }
 ctx.restore();
 }
 function drawAtmosphere(ctx,w,h,t,px,py,power,scale){if(power<=0)return;ctx.save();ctx.globalAlpha=power;ctx.globalCompositeOperation='screen';ctx.drawImage(dust,w*(1-scale)/2+Math.sin(t*.025)*w*.035+px*15,h*(1-scale)/2+Math.cos(t*.021)*h*.025+py*10,w*scale,h*scale);ctx.restore()}
 return {draw,drawAtmosphere};
}


/* Celestial study: procedural image textures rasterized once, independently
   composited between the original light field and foreground star particles. */
function createCelestialLayer(doc){
 const layer=doc.createElement('canvas'),ctx=layer.getContext('2d');
 const tau=Math.PI*2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 function hash(x,y){let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295}
 function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v}
 function fbm(x,y){let sum=0,a=.5;for(let k=0;k<5;k++){sum+=noise(x,y)*a;x=x*2.07+13.8;y=y*2.03+7.1;a*=.5}return sum}
 const cache={};
 function proceduralTexture(kind){
  if(cache[kind])return cache[kind];
  const cv=doc.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d'),im=c.createImageData(300,300);
  for(let y=0;y<300;y++)for(let x=0;x<300;x++){
   const nx=(x-149.5)/148,ny=(y-149.5)/148,r2=nx*nx+ny*ny;if(r2>1.012)continue;
   const z=Math.sqrt(Math.max(0,1-r2)),u=Math.atan2(nx,z)/Math.PI+.5,v=Math.asin(clamp(ny,-1,1))/Math.PI+.5;
   const n=fbm(u*10+9,v*8+2),detail=fbm(u*33+21,v*30+7),swirl=fbm(u*8+10,v*14+9);
   let rgb;
   if(kind==='gas'){
    const band=.5+.5*Math.sin(v*105+swirl*10+detail*1.4);
    rgb=[92+band*93+n*25,78+band*65+n*28,72+band*36+n*33];
   }else if(kind==='ocean'){
    const land=n>.50,cloud=clamp((fbm(u*13+30,v*15+swirl*3)-.54)*4);
    rgb=land?[44+detail*76,68+detail*79,65+detail*53]:[16+detail*23,39+detail*38,74+detail*66];
    rgb=rgb.map((p,i)=>p*(1-cloud)+[167,183,197][i]*cloud);
   }else if(kind==='rock'){
    rgb=[86+n*80+detail*32,65+n*62+detail*28,65+n*50+detail*21];
   }else if(kind==='ice'){
    rgb=[52+n*71+detail*32,74+n*83+detail*33,103+n*89+detail*39];
   }else{
    rgb=[225+n*29,94+n*95+detail*30,27+n*45+detail*23];
   }
   const lit=kind==='sun'?.67+z*.33:Math.pow(clamp(nx*-.72+ny*-.36+z*.53+.04),.85)*.94+.045;
   const rim=kind==='sun'?0:Math.pow(1-z,5)*clamp(-nx*.8-ny*.3+.15)*.65;
   const p=(y*300+x)*4;for(let j=0;j<3;j++)im.data[p+j]=clamp(rgb[j]*lit+rim*[60,99,150][j],0,255);
   im.data[p+3]=Math.round(clamp((1.012-r2)*100)*255);
  }
  c.putImageData(im,0,0);cache[kind]=cv;return cv;
 }

 const maps={ocean:'earth',gas:'jupiter',saturn:'saturn',rock:'moon',ice:'neptune',sun:'sun',mercury:'mercury',venus:'venus',mars:'mars',uranus:'uranus'};
 const imagery={},pending={},errors=new Set(),photoCache={};
 const updateStatus=()=>{const el=doc.getElementById('celestial-asset-status');if(el)el.textContent=Object.keys(pending).length?'이미지 로딩 중…':errors.size?'일부 지도 로딩 실패 · 대체 그래픽 사용':Object.keys(imagery).length?'이미지 준비됨':''};
 function loadMap(name){
  if(imagery[name]||pending[name]||errors.has(name))return;
  pending[name]=true;updateStatus();
  fetch(new URL('assets/celestial/'+name+'.b64',doc.baseURI)).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.text()}).then(async b64=>{
   const im=new Image();im.src='data:image/jpeg;base64,'+b64.trim();await im.decode();
   const cv=doc.createElement('canvas');cv.width=1024;cv.height=512;const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,1024,512);
   imagery[name]=c.getImageData(0,0,1024,512).data;
   if(name==='clouds'||name==='earth')delete photoCache.ocean;
  }).catch(()=>errors.add(name)).finally(()=>{delete pending[name];updateStatus()});
 }
 function texture(kind){
  const name=maps[kind]||maps.gas;loadMap(name);if(kind==='ocean')loadMap('clouds');
  if(!imagery[name])return proceduralTexture(({saturn:'gas',mercury:'rock',venus:'gas',mars:'rock',uranus:'ice'})[kind]||kind);
  if(photoCache[kind])return photoCache[kind];
  const pixels=imagery[name],clouds=kind==='ocean'?imagery.clouds:null,N=512,center=(N-1)/2,R=center-1;
  const cv=doc.createElement('canvas');cv.width=cv.height=N;const c=cv.getContext('2d'),im=c.createImageData(N,N);
  function sample(data,u,v,j){const x=((u%1+1)%1)*1023,y=clamp(v)*511,ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ix1=(ix+1)%1024,iy1=Math.min(511,iy+1);return (data[(iy*1024+ix)*4+j]*(1-fx)+data[(iy*1024+ix1)*4+j]*fx)*(1-fy)+(data[(iy1*1024+ix)*4+j]*(1-fx)+data[(iy1*1024+ix1)*4+j]*fx)*fy}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const nx=(x-center)/R,ny=(y-center)/R,q=nx*nx+ny*ny;
   if(q>1.005)continue;
   const z=Math.sqrt(Math.max(0,1-q));
   const u=.52+Math.atan2(nx,z)/tau+(kind==='gas'?.10:kind==='sun'?.2:0),v=.5+Math.asin(clamp(ny,-1,1))/Math.PI;
   const p=(y*N+x)*4,dot=nx*-.73+ny*-.28+z*.62,lit=kind==='sun'?.82+.18*z:.035+.965*Math.pow(clamp((dot+.035)/1.035),.72);
   const rim=kind==='ocean'?Math.pow(1-z,4)*clamp(-nx*.65-ny*.22+.25)*.27:0;
   const cloud=clouds?clamp((sample(clouds,u,v,0)-25)/215)*.82:0;
   for(let j=0;j<3;j++){let val=sample(pixels,u,v,j);val=val*(1-cloud)+[231,237,241][j]*cloud;im.data[p+j]=clamp(val*lit+rim*[65,133,245][j],0,255)}
   im.data[p+3]=Math.round(clamp((1.005-q)*N)*255);
  }
  c.putImageData(im,0,0);photoCache[kind]=cv;return cv;
 }

 function glow(x,y,r,col,alpha){if(r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+alpha+')');g.addColorStop(.24,'rgba('+col+','+(alpha*.48)+')');g.addColorStop(.63,'rgba('+col+','+(alpha*.11)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
 function sphere(kind,x,y,r,atm=0){
  if(r<=0)return;
  if(atm){glow(x-r*.09,y-r*.07,r*1.14,kind==='gas'||kind==='saturn'?'226,181,138':'102,162,243',atm*.20)}
  ctx.drawImage(texture(kind),x-r,y-r,r*2,r*2);
  if(atm){
   const g=ctx.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'rgba(153,199,255,'+(atm*.75)+')');g.addColorStop(.43,'rgba(109,165,235,'+(atm*.24)+')');g.addColorStop(.75,'rgba(100,160,240,0)');
   ctx.strokeStyle=g;ctx.lineWidth=Math.max(.35,r*.008);ctx.beginPath();ctx.arc(x,y,r*.985,0,tau);ctx.stroke();
  }
 }
 function orbit(x,y,rx,ry,tilt,col,alpha,dashed=false){
  ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,tau);ctx.strokeStyle='rgba('+col+','+alpha+')';ctx.lineWidth=.5;if(dashed)ctx.setLineDash([2,6]);ctx.stroke();ctx.restore();
 }
 // Keep the coordinate frame screen-aligned, independent of the projected orbital plane.
 function atlasAxes(x,y,r,bright=1){
  ctx.save();ctx.translate(x,y);ctx.lineWidth=.55;ctx.strokeStyle='rgba(132,164,211,'+(.29*bright)+')';
  const axes=[['X',1.16,0],['Y',0,-.85],['Z',-.68,.56]];
  for(const [label,dx,dy] of axes){
   const len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,px=-uy,py=ux,ex=r*dx,ey=r*dy;
   ctx.beginPath();ctx.moveTo(-ex,-ey);ctx.lineTo(ex,ey);ctx.stroke();
   for(let i=-5;i<=5;i++){if(!i)continue;const k=i/5;ctx.beginPath();ctx.moveTo(ex*k-px*2,ey*k-py*2);ctx.lineTo(ex*k+px*2,ey*k+py*2);ctx.stroke()}
   ctx.beginPath();ctx.moveTo(ex-ux*5+px*2.5,ey-uy*5+py*2.5);ctx.lineTo(ex,ey);ctx.lineTo(ex-ux*5-px*2.5,ey-uy*5-py*2.5);ctx.stroke();
   ctx.font='8px monospace';ctx.textAlign='center';ctx.fillStyle='rgba(173,199,233,'+(.64*bright)+')';ctx.fillText(label,ex+ux*9,ey+uy*9+3);
  }
  ctx.restore();
 }
 // 90-degree curved wake ending exactly at the moving body; taper opacity and width.
 function orbitalWake(x,y,rx,ry,tilt,a,direction=1,alpha=.62,degrees=90){
  if(degrees<=0||alpha<=0)return;const segments=Math.max(4,Math.ceil(degrees/3)),span=degrees*Math.PI/180;
  ctx.save();ctx.lineCap='round';
  for(let i=0;i<segments;i++){
   const u=i/segments,v=(i+1)/segments,ang0=a-direction*span*(1-u),ang1=a-direction*span*(1-v);
   const p0=position(x,y,rx,ry,tilt,ang0),p1=position(x,y,rx,ry,tilt,ang1);
   ctx.strokeStyle='rgba(156,195,241,'+(alpha*Math.pow(v,1.65))+')';ctx.lineWidth=.28+.7*v;
   ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.stroke();
  }
  ctx.restore();
 }
 function position(x,y,rx,ry,tilt,a){const u=rx*Math.cos(a),v=ry*Math.sin(a);return [x+u*Math.cos(tilt)-v*Math.sin(tilt),y+u*Math.sin(tilt)+v*Math.cos(tilt)]}
 function rings(x,y,r,tilt,front){
  ctx.save();ctx.translate(x,y);ctx.rotate(tilt);
  for(let k=0;k<43;k++){const q=1.24+k*.035;if(q>1.78&&q<1.93)continue;const alpha=(.10+.31*hash(k,15))*(front?1:.62);ctx.strokeStyle='rgba(195,177,148,'+alpha+')';ctx.lineWidth=Math.max(.25,r*.025);ctx.beginPath();ctx.ellipse(0,0,r*q,r*q*.29,0,front?0:Math.PI,front?Math.PI:tau);ctx.stroke()}
  ctx.restore();
 }
 function sun(x,y,r,t,bright=1){
  glow(x,y,r*4.1,'255,151,65',.22*bright);glow(x,y,r*1.7,'255,193,107',.65*bright);
  sphere('sun',x,y,r,0);
  ctx.save();ctx.translate(x,y);for(let k=0;k<76;k++){
   const a=k*tau/76+.006*Math.sin(t*.4+k),len=r*(1.02+hash(k,7)*.20),g=ctx.createLinearGradient(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a)*len,Math.sin(a)*len);
   g.addColorStop(0,'rgba(255,189,99,.20)');g.addColorStop(1,'rgba(255,174,75,0)');ctx.strokeStyle=g;ctx.lineWidth=Math.max(.5,r*.012);ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.97,Math.sin(a)*r*.97);ctx.quadraticCurveTo(Math.cos(a+.025)*r*1.15,Math.sin(a+.025)*r*1.15,Math.cos(a)*len,Math.sin(a)*len);ctx.stroke();
  }ctx.restore();
 }
 
 function drawLiveGlobe(cv,a){
  loadMap('earth');loadMap('clouds');
  const c=cv.getContext('2d'),N=cv.width,R=N*.48,C=N/2,lat0=18*rad,slat=a.decl*rad,slon=a.sunLon*rad,im=c.createImageData(N,N),data=imagery.earth,clouds=imagery.clouds;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const nx=(x-C)/R,ny=(C-y)/R,q=nx*nx+ny*ny;if(q>1)continue;
   const z=Math.sqrt(1-q),lat=Math.asin(clamp(ny*Math.cos(lat0)+z*Math.sin(lat0),-1,1)),lon=Math.atan2(nx,z*Math.cos(lat0)-ny*Math.sin(lat0));
   const ix=Math.floor(((lon/(Math.PI*2)+.5)%1+1)%1*1023),iy=Math.min(511,Math.max(0,Math.floor((.5-lat/Math.PI)*511))),k=(iy*1024+ix)*4,p=(y*N+x)*4;
   const cosSun=Math.sin(lat)*Math.sin(slat)+Math.cos(lat)*Math.cos(slat)*Math.cos(lon-slon),lit=.018+.982*Math.pow(clamp(cosSun),.73),cloud=clouds?clamp((clouds[k]-30)/210)*.76:0;
   for(let j=0;j<3;j++)im.data[p+j]=clamp(((data?data[k+j]:[26,66,108][j])*(1-cloud)+[226,232,239][j]*cloud)*lit+Math.pow(1-z,5)*clamp(cosSun)*[25,48,90][j]+(cosSun<0?[1,3,7][j]:0),0,255);
   im.data[p+3]=Math.round(clamp((1-q)*N)*255);
  }
  c.clearRect(0,0,N,N);c.putImageData(im,0,0);
  return true;
 }
 liveGlobe=drawLiveGlobe;
 const liveEarthCanvas=doc.createElement('canvas');liveEarthCanvas.width=liveEarthCanvas.height=512;let globeStamp=0,globeReady=false;
 const ease=x=>x*x*(3-2*x),mix=(a,b,p)=>a+(b-a)*p;

 const phaseCanvas=doc.createElement('canvas');phaseCanvas.width=phaseCanvas.height=128;let phaseKey='';
 function drawMoonPhase(x,y,r,a){
  loadMap('moon');const key=Math.round(a.phase*10)+'/'+Boolean(imagery.moon);
  if(key!==phaseKey){const N=128,R=62,C=63.5,m=phaseCanvas.getContext('2d'),im=m.createImageData(N,N),data=imagery.moon;
   const sx=(a.phase<180?1:-1)*Math.sqrt(Math.max(0,1-(2*a.illum-1)**2)),sz=2*a.illum-1;
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){const nx=(i-C)/R,ny=(C-j)/R,q=nx*nx+ny*ny;if(q>1)continue;const z=Math.sqrt(1-q),dot=nx*sx+z*sz,lit=.025+.975*Math.pow(clamp(dot),.7),u=Math.floor((.5+Math.atan2(nx,z)/tau)*1023),v=Math.floor((.5-Math.asin(clamp(ny,-1,1))/Math.PI)*511),k=(v*1024+u)*4,p=(j*N+i)*4;for(let ch=0;ch<3;ch++)im.data[p+ch]=clamp((data?data[k+ch]:180)*lit+2,0,255);im.data[p+3]=Math.round(clamp((1-q)*N)*255)}
   m.clearRect(0,0,N,N);m.putImageData(im,0,0);phaseKey=key}
  ctx.drawImage(phaseCanvas,x-r,y-r,r*2,r*2)
 }
 function moonPhaseName(phase){return phase<10||phase>=350?'NEW MOON':phase<80?'WAXING CRESCENT':phase<100?'FIRST QUARTER':phase<170?'WAXING GIBBOUS':phase<190?'FULL MOON':phase<260?'WANING GIBBOUS':phase<280?'LAST QUARTER':'WANING CRESCENT'}


 function render(w,h,t,px,py,settings){
  if(liveHit&&settings.mode!=='living')liveHit.hidden=true;
  if(!ctx||settings.mode==='off'||settings.opacity<=0){if(liveHit)liveHit.hidden=true;return null}
  const ratio=Math.min(1.5,window.devicePixelRatio||1),ww=Math.max(1,Math.round(w*ratio)),hh=Math.max(1,Math.round(h*ratio));
  if(layer.width!==ww||layer.height!==hh){layer.width=ww;layer.height=hh}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const base=Math.min(w,h)*settings.scale,x=w*settings.x+px*12,y=h*settings.y+py*10,tilt=-.35;
  if(settings.mode==='living'){
   const now=performance.now(),dt=livingFrame?Math.min(.07,(now-livingFrame)/1000):0;livingFrame=now;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)livingView=livingStage;else livingView+=(livingStage-livingView)*(1-Math.exp(-dt*3.3));
   if(Math.abs(livingView-livingStage)<.003)livingView=livingStage;
   const p=ease(clamp(livingView)),a=astronomyState(),small=Math.min(w,h),portrait=w<h*.85,spread=settings.spread,tail=settings.wake*100,full=settings.orbitAlpha,fx=1-p,ft=sceneClock,viewRatio=Math.max(.015,Math.sin(clamp(settings.pitch*100+Math.sin(ft*.16)*12*livingFx.perspective*fx,0,90)*rad));
   const outerR=Math.min(base*.40,w*.13,h*.19),dx0=clamp(x+Math.sin(ft*.11)*w*.055*livingFx.drift+px*w*.075*livingFx.parallax,outerR*1.12,w-outerR*1.12),dy0=clamp(y+Math.sin(ft*.083+1.1)*h*.05*livingFx.drift+py*h*.075*livingFx.parallax,outerR*.65+22,h-outerR*.65-22);
   const ox=mix(dx0,w*(portrait?.5:.31),p),oy=mix(dy0,h*(portrait?.33:.47),p),orbitR=mix(outerR*.35,small*(portrait?.24:.29),p),orbitY=orbitR*mix(viewRatio,.55,p),angle=mix(settings.orientation*100*rad+Math.sin(ft*.13)*.19*livingFx.perspective,-.25,p),moonTilt=angle+mix(.77*spread,.06,p),moonRatio=mix(clamp(viewRatio+(.38-.47)*spread,.015,1),.55,p),sunR=mix(Math.max(3,outerR*.055),small*.062,p);
   if(!livingStage)livingOrbitFreeze=null;else if(livingOrbitFreeze===null)livingOrbitFreeze=t;
   const demoTime=livingOrbitFreeze??t,earthAngle=a?-a.earth*rad+(1-p)*demoTime*.055:0,moonAngle=a?-a.moon*rad+(1-p)*demoTime*.19:0;
   const ep=a?position(ox,oy,orbitR,orbitY,angle,earthAngle):[ox+orbitR,oy],moonR=mix(outerR*.062,small*.095,p),mp=a?position(ep[0],ep[1],moonR,moonR*moonRatio,moonTilt,moonAngle):[ep[0]+moonR,ep[1]];
   const eRadius=mix(Math.max(2,outerR*.021),small*.055,p),moonRadius=mix(Math.max(.8,outerR*.007),small*.015,p);
   if(liveHit){liveHit.hidden=Boolean(livingStage)||!document.documentElement.classList.contains('dark');liveHit.style.left=ox+'px';liveHit.style.top=oy+'px';liveHit.style.width=Math.max(74,outerR*2.2)+'px';liveHit.style.height=Math.max(74,outerR*1.5)+'px'}
   const atlasFade=mix(1,1-livingFx.atlas*.85+livingFx.atlas*.85*(livingHover?1:0),1-p);function path(x,y,rx,ry,tilt,an,direction,alpha){if(full>0)orbit(x,y,rx,ry,tilt,'149,185,235',full*atlasFade);orbitalWake(x,y,rx,ry,tilt,an,direction,alpha*mix(1,atlasFade,.52),tail)}
   if(a&&p<.999){
    ctx.save();ctx.globalAlpha=1-p;
    const planets=[['Mercury','mercury',.15,.012,.228,-.78,.52],['Venus','venus',.25,.019,.089,.47,.38],['Mars','mars',.45,.014,.029,-.53,.60],['Jupiter','gas',.59,.040,.0046,.23,.32],['Saturn','saturn',.72,.034,.0019,-.47,.50],['Uranus','uranus',.86,.024,.00065,.62,.43],['Neptune','ice',1,.023,.00033,-.14,.60]];
    if(settings.lines){const bright=livingHover?1.4:1;atlasAxes(ox,oy,outerR,bright*atlasFade);
     for(const [name,kind,dist,sz,rate,tilt,ratio] of planets){const rx=outerR*dist*(1+p*.5);path(ox,oy,rx,rx*clamp(viewRatio+(ratio-.47)*spread,.015,1),angle+(tilt+.25)*spread,-a.planets[name]*rad+demoTime*rate,1,.58*bright)}}
    for(let i=0;i<planets.length;i++){const [name,kind,dist,sz,rate,tilt,ratio]=planets[i],rx=outerR*dist*(1+p*.5),ry=rx*clamp(viewRatio+(ratio-.47)*spread,.015,1),point=position(ox,oy,rx,ry,angle+(tilt+.25)*spread,-a.planets[name]*rad+demoTime*rate),r=Math.max(1.25,outerR*sz);if(name==='Saturn'){rings(point[0],point[1],r,-.38,false);sphere(kind,point[0],point[1],r,.12);rings(point[0],point[1],r,-.38,true)}else sphere(kind,point[0],point[1],r,.10);if(settings.lines){ctx.font='7px monospace';ctx.fillStyle='rgba(177,202,237,'+(.48*atlasFade)+')';ctx.fillText(String(i<2?i+1:i+2).padStart(2,'0'),point[0]+r+3,point[1]-3)}}
    if(livingHover){ctx.font='9px monospace';ctx.fillStyle='#b3c9e7';ctx.textAlign='center';ctx.fillText('SOL SYSTEM / CLICK TO EXPLORE',ox,oy+outerR*.81+15);ctx.textAlign='left'}ctx.restore();
   }
   if(a&&settings.lines){if(p>.01){ctx.save();ctx.globalAlpha=p;atlasAxes(ox,oy,orbitR,1);ctx.restore()}path(ox,oy,orbitR,orbitY,angle,earthAngle,p>.98?-1:1,.68);path(ep[0],ep[1],moonR,moonR*moonRatio,moonTilt,moonAngle,p>.98?-1:1,.56)}
   sun(ox,oy,sunR,t,.65);
   if(a){
    if(!globeReady||Date.now()-globeStamp>1000){globeReady=drawLiveGlobe(liveEarthCanvas,a);globeStamp=Date.now()}
    glow(ep[0],ep[1],eRadius*1.08,'85,151,235',.045);
    const sz=eRadius/.48;ctx.drawImage(liveEarthCanvas,ep[0]-sz/2,ep[1]-sz/2,sz,sz);
    drawMoonPhase(mp[0],mp[1],moonRadius,a);
    if(p>.1){ctx.save();ctx.globalAlpha=p;ctx.font='10px system-ui';ctx.fillStyle='rgba(185,205,230,.9)';ctx.fillText('SUN',ox+sunR+7,oy);ctx.fillText('EARTH',ep[0]-eRadius,ep[1]+eRadius+14);ctx.fillText('MOON',mp[0]+moonRadius+5,mp[1]-5);ctx.restore()}
    if(p>.55){
     ctx.save();ctx.globalAlpha=clamp((p-.55)/.45);
     const lat=51.5074*rad,lon=-.1278*rad,lat0=18*rad,lx=ep[0]+eRadius*Math.cos(lat)*Math.sin(lon),ly=ep[1]-eRadius*(Math.sin(lat)*Math.cos(lat0)-Math.cos(lat)*Math.cos(lon)*Math.sin(lat0));
     const tx=portrait?Math.max(20,w*.09):w*.66,ty=portrait?Math.max(h*.62,ep[1]+eRadius+32):Math.max(100,h*.34),lineY=ty-11;
     ctx.strokeStyle='rgba(190,217,246,.74)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(lx,ly,5,0,tau);ctx.stroke();ctx.fillStyle='#edf7ff';ctx.beginPath();ctx.arc(lx,ly,1.8,0,tau);ctx.fill();
     ctx.beginPath();ctx.moveTo(lx,ly);if(portrait){ctx.lineTo(lx+25,ly+18);ctx.lineTo(lx+25,lineY);ctx.lineTo(tx,lineY)}else{ctx.lineTo(tx-25,lineY);ctx.lineTo(Math.min(w-18,tx+170),lineY)}ctx.stroke();
     const fmt=o=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',...o}).format(a.date);
     ctx.textAlign='left';ctx.fillStyle='#8ba4c2';ctx.font='10px monospace';ctx.fillText('CURRENT LOCATION',tx,ty-17);
     ctx.fillStyle='#edf3fb';ctx.font=(portrait?'22':'29')+'px system-ui';ctx.fillText('London, UK',tx,ty+22);
     ctx.font='10px monospace';ctx.fillStyle='#8ba4c2';ctx.fillText('51.5074° N / 0.1278° W',tx,ty+42);
     ctx.font=(portrait?'29':'38')+'px monospace';ctx.fillStyle='#e7f1ff';ctx.fillText(fmt({hour:'2-digit',minute:'2-digit',second:'2-digit'}),tx,ty+83);
     ctx.font='10px monospace';ctx.fillStyle='#9cb0cc';ctx.fillText(fmt({day:'2-digit',month:'short',year:'numeric',timeZoneName:'short'}).toUpperCase(),tx,ty+103);
     ctx.fillText((a.alt>=0?'LOCAL DAY':'LOCAL NIGHT')+' / SUN '+a.alt.toFixed(1)+'°',tx,ty+121);
     ctx.fillText(a.season.toUpperCase()+' (ASTRONOMICAL)',tx,ty+138);
     ctx.fillText(moonPhaseName(a.phase)+' · '+(a.illum*100).toFixed(1)+'%',tx,ty+155);
     if(!imagery.earth){ctx.fillStyle='#849ab5';ctx.fillText(errors.has('earth')?'EARTH MAP UNAVAILABLE · LIGHTING LIVE':'EARTH MAP LOADING · LIGHTING LIVE',tx,ty+173)}
     ctx.restore();
    }
   }else{ctx.font='10px system-ui';ctx.fillStyle='#adc1da';ctx.fillText(astroError?'Ephemerides unavailable':'Calculating…',ox+sunR+7,oy)}
  }else if(settings.mode==='limb'){
   const r=base*.105,xx=x,yy=y;
   if(settings.lines)orbit(xx,yy,r*3.6,r*1.7,-.56,'132,172,225',.18);
   sphere('ocean',xx,yy,r,.9);
   const a=t*.016+2.9,p=position(xx,yy,r*3.6,r*1.7,-.56,a);sphere('rock',p[0],p[1],r*.27,.10);
  }else if(settings.mode==='rings'){
   const r=base*.085,angle=-.38+Math.sin(t*.025)*.045;
   if(settings.lines)orbit(x,y,r*2.95,r*.88,angle,'160,190,227',.28);
   rings(x,y,r,angle,false);sphere('saturn',x,y,r,.16);rings(x,y,r,angle,true);
   const p=position(x,y,r*2.95,r*.88,angle,t*.035+3.8);sphere('ice',p[0],p[1],base*.011,.08);
  }else if(settings.mode==='system'||settings.mode==='atlas'){
   const atlas=settings.mode==='atlas',r=base*(atlas?.021:.028);
   const sizes=[.10,.19,.30,.43],specs=[['rock',.006,.12],['ocean',.010,.075],['gas',.018,.04],['ice',.009,.024]];
   if(atlas&&settings.lines){
    for(let i=0;i<3;i++)orbit(x,y,base*.43,base*(.11+i*.048),tilt+i*.61,'113,161,224',.21,true);
    ctx.strokeStyle='rgba(128,169,219,.22)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-base*.49,y);ctx.lineTo(x+base*.49,y);ctx.moveTo(x,y-base*.38);ctx.lineTo(x,y+base*.38);ctx.stroke();
   }
   sun(x,y,r,t,.8);
   for(let i=0;i<4;i++){
    const rx=base*sizes[i],ry=rx*(atlas?.49:.39),a=t*specs[i][2]+i*1.71+1.2,ang=tilt+(atlas?i*.13:0);
    if(settings.lines)orbit(x,y,rx,ry,ang,'149,185,235',atlas?.37:.22,atlas&&i%2===0);
    const p=position(x,y,rx,ry,ang,a);sphere(specs[i][0],p[0],p[1],base*specs[i][1],.28);
    if(atlas&&settings.lines){ctx.fillStyle='rgba(177,202,237,.55)';ctx.font='9px monospace';ctx.fillText('0'+(i+1),p[0]+base*specs[i][1]+6,p[1]-5)}
   }
  }else if(settings.mode==='eclipse'){
   const r=base*.064,xx=x,yy=y;
   glow(xx,yy,r*3.4,'254,135,72',.27);
   sun(xx,yy,r,t,1.1);
   const offset=(.08+Math.sin(t*.027)*.075)*r;
   ctx.fillStyle='#050811';ctx.beginPath();ctx.arc(xx+offset,yy+r*.025,r*.99,0,tau);ctx.fill();
   if(settings.lines){orbit(xx,yy,r*1.85,r*.60,-.58,'205,166,125',.21);const p=position(xx,yy,r*1.85,r*.60,-.58,t*.03+2.4);sphere('rock',p[0],p[1],base*.008,.10)}
  }else if(settings.mode==='moons'){
   sphere('gas',x+base*.13,y+base*.16,base*.092,.18);
   sphere('ice',x-base*.29,y-base*.23,base*.028,.28);
   sphere('rock',x-base*.05,y-base*.27,base*.012,.08);
   const p=position(x+base*.13,y+base*.16,base*.40,base*.18,-.43,t*.027+3.5);
   if(settings.lines)orbit(x+base*.13,y+base*.16,base*.40,base*.18,-.43,'139,177,229',.15);
   sphere('ocean',p[0],p[1],base*.015,.20);
  }
  return layer;
 }
 return {render};
}

const extra={saturation:readNum('glowSaturation',32,0,150),size:readNum('glowSize',54,40,140),amplitude:readNum('glowAmplitude',100,0,100),stars:100,hue:readNum('glowHue',0,-180,180),tone:readNum('glowTone',74,20,180),planetLight:81,planetX:127,planetY:72};
let dispose=()=>{};
function adjustColor(hex,hue,saturation,tone){const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255),max=Math.max(...rgb),min=Math.min(...rgb),delta=max-min;let h=0,l=(max+min)/2,s=delta===0?0:delta/(1-Math.abs(2*l-1));if(delta){const [r,g,b]=rgb;h=(max===r?((g-b)/delta)%6:max===g?(b-r)/delta+2:(r-g)/delta+4)*60}h=((h+hue)%360+360)%360;s=Math.min(1,s*saturation/100);l=Math.min(1,l*tone/100);const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,sector=Math.floor(h/60),parts=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][sector];return 'rgb('+parts.map(v=>Math.round((v+m)*255)).join(',')+')'}
function build(){dispose();dispose=()=>{};const d=frame.contentDocument,wnd=frame.contentWindow;if(!d?.body||mode==='original')return;const style=d.createElement('style');style.textContent='html.dark{--bg:#03050b;--muted:#b1bbcf}html.dark body::before,html.dark body::after{content:none!important}html.dark .bg-field{display:none!important}html.dark body{isolation:isolate}#space-layer{position:fixed;inset:0;z-index:-1;pointer-events:none;width:100%;height:100%}html:not(.dark) #space-layer{display:none}';d.head.append(style);const c=d.createElement('canvas');c.id='space-layer';c.setAttribute('aria-hidden','true');d.body.prepend(c);const planet=d.createElement('canvas');const ctx=c.getContext('2d');if(!ctx){c.remove();style.remove();return}let safeBoxes=[],w,h,raf,t=0,atmosphereClock=0,last=0,px=0,py=0,tx=0,ty=0,seed=946;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},stars=Array.from({length:240},()=>({x:rnd(),y:rnd(),z:rnd(),p:rnd()*6.28})),reduce=wnd.matchMedia('(prefers-reduced-motion:reduce)');
const resize=()=>{w=wnd.innerWidth;h=wnd.innerHeight;const ratio=Math.min(wnd.devicePixelRatio||1,1.5);c.width=w*ratio;c.height=h*ratio;planet.width=c.width;planet.height=c.height;ctx.setTransform(ratio,0,0,ratio,0,0)},pointer=e=>{tx=e.clientX/w-.5;ty=e.clientY/h-.5};
function glow(x,y,r,col){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
const measure=()=>{safeBoxes=[...d.querySelectorAll('h1,h2,h3,.hero-questions,.v15-hero-intro,.v15-hero-method,.project-copy,.q-belt')].map(e=>e.getBoundingClientRect()).filter(b=>b.bottom>0&&b.top<h)};wnd.addEventListener('scroll',measure,{passive:true});
const studies=createSpaceStudies(d),celestialLayer=createCelestialLayer(d);
const palette=getComputedStyle(d.documentElement),colors=['--g1','--g2','--g3','--g4'].map((key,i)=>palette.getPropertyValue(key).trim()||['#36d1b0','#4f7dff','#c38bff','#ffb08a'][i]);
function render(now){const dt=last?Math.min((now-last)/1000,.05):0;last=now;const moving=!paused&&!reduce.matches&&!d.hidden;if(moving){t+=dt*speed/100;atmosphereClock+=dt*atmosphere.speed;sceneClock+=dt;starClock+=dt*starSpeed;orbitClock+=dt*celestial.speed;px+=(tx-px)*.025;py+=(ty-py)*.025}ctx.globalAlpha=1;ctx.fillStyle='#03050b';ctx.fillRect(0,0,w,h);ctx.globalAlpha=light/100;if(backgroundMode==='color'||backgroundMode==='mix'){const scale=extra.size/100,amp=extra.amplitude/100,base=Math.max(w,h),lights=[[colors[0],.10,.16,.45,0],[colors[1],.92,.26,.43,2],[colors[2],.72,.94,.46,4],[colors[3],.16,.86,.36,6]];ctx.save();for(const [col,x,y,r,phase] of lights){glow(w*x+Math.sin(t*.23+phase)*base*.14*amp,h*y+Math.cos(t*.19+phase)*base*.12*amp,base*r*scale,adjustColor(col,extra.hue,extra.saturation,extra.tone))}ctx.restore();}
if(mode==='nebula'){glow(w*.72+Math.sin(t*.06)*w*.025,h*.32,w*.52,'#15274a');glow(w*.26,h*.78,w*.43,'#201330');glow(w*.63,h*.58,w*.26,'#0b2630')}else if(mode==='deep')glow(w*.77,h*.25,w*.52,'#0a1729');else if(mode==='orbit'){ctx.globalAlpha=light/100;const r=Math.max(w,h)*.63,x=w*extra.planetX/100,y=h*extra.planetY/100;ctx.save();ctx.translate(px*4,py*4);const g=ctx.createRadialGradient(x-r*.6,y-r*.7,0,x,y,r);g.addColorStop(0,'#0d1b2f');g.addColorStop(.65,'#060b14');g.addColorStop(1,'#020308');ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.fillStyle=g;ctx.fill();ctx.globalAlpha=light/100*extra.planetLight/100;ctx.shadowColor='#7aafff';ctx.shadowBlur=13;ctx.strokeStyle='#315279';ctx.lineWidth=1.3;ctx.stroke();ctx.restore()}
if(mode==='edge'||mode==='shadow'){const layer=planet;const lc=layer.getContext('2d');lc.setTransform(1,0,0,1,0,0);lc.clearRect(0,0,layer.width,layer.height);lc.globalCompositeOperation='source-over';lc.filter='none';lc.shadowBlur=0;lc.setTransform(c.width/w,0,0,c.height/h,0,0);const r=Math.max(w,h)*.72,x=w*.86+r,y=h*.63;lc.beginPath();lc.arc(x,y,r,0,6.283);const g=lc.createRadialGradient(x-r*.7,y-r*.55,0,x,y,r);g.addColorStop(0,'#132337');g.addColorStop(.7,'#040810');g.addColorStop(1,'#010207');lc.fillStyle=g;lc.fill();if(mode==='edge'){lc.strokeStyle='#537aa0';lc.lineWidth=.7;lc.shadowColor='#8fbaff';lc.shadowBlur=12;lc.stroke()}else{lc.shadowBlur=60;lc.shadowColor='#5480ad';lc.strokeStyle='#172b40';lc.lineWidth=18;lc.stroke()}lc.globalCompositeOperation='destination-in';const mask=lc.createLinearGradient(w*.82,0,w,0);mask.addColorStop(0,'transparent');mask.addColorStop(.7,'#000');mask.addColorStop(1,'#000');lc.fillStyle=mask;lc.fillRect(0,0,w,h);/* Fade around visible text, including after scrolling. */lc.globalCompositeOperation='destination-out';lc.filter='blur(24px)';lc.fillStyle='#000';for(const box of safeBoxes){lc.fillRect(box.left-35,box.top-25,box.width+70,box.height+50)}ctx.globalAlpha=light/100;ctx.drawImage(layer,0,0,w,h)}
if(backgroundMode==='atmosphere'||backgroundMode==='mix')studies.drawAtmosphere(ctx,w,h,atmosphereClock,px,py,atmosphere.power,atmosphere.scale);
const sky=celestialLayer.render(w,h,orbitClock,px,py,celestial);if(sky){ctx.globalAlpha=celestial.mode==='living'&&livingStage>0?1:celestial.opacity;ctx.drawImage(sky,0,0,w,h);ctx.globalAlpha=1}
if(celestial.stars&&advancedModes.includes(starMotion)){studies.draw(ctx,w,h,starClock,px,py,wnd.scrollY,starMotion,motionIntensity,moving)}else if(celestial.stars)for(const s of stars){const z=.15+s.z*s.z,offset=starOffset(s,z,starClock),x=((s.x*w+offset[0]+px*z*16)%w+w)%w,y=((s.y*h+offset[1]+py*z*12-wnd.scrollY*.012*z)%h+h)%h;ctx.globalAlpha=(['color','edge','shadow'].includes(mode)?extra.stars/100:1)*(.18+z*.55)*(moving?.84+Math.sin(t*.65+s.p)*.16:1);ctx.fillStyle='#c1d0e8';ctx.beginPath();ctx.arc(x,y,.25+s.z*.85,0,6.283);ctx.fill()}ctx.globalAlpha=1;raf=wnd.requestAnimationFrame(render)}resize();measure();const onResize=()=>{resize();measure()};wnd.addEventListener('resize',onResize);wnd.addEventListener('pointermove',pointer,{passive:true});raf=wnd.requestAnimationFrame(render);dispose=()=>{wnd.cancelAnimationFrame(raf);wnd.removeEventListener('scroll',measure);wnd.removeEventListener('resize',onResize);wnd.removeEventListener('pointermove',pointer);c.remove();style.remove()}}
try{mountMotionPreview()}catch(err){console.error('Space Lab controls:',err);const b=document.createElement('button');b.textContent='Space Lab 다시 열기';b.style.cssText='position:fixed;left:16px;bottom:16px;z-index:2147483647;padding:12px;background:#15243a;color:white';b.onclick=()=>location.href=location.pathname+'?spaceLab=1';document.body.append(b)}try{build()}catch(err){console.error('Space renderer:',err);const status=document.getElementById('motion-status');if(status)status.textContent='그래픽 초기화 오류 · 콘솔 확인'}addEventListener('pagehide',()=>dispose());
})();



