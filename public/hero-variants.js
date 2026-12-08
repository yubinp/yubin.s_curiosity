/* hero-preview.html only · switches between first-screen variants.
   A = live home. B = one sentence + peek. C = constellation. D = landing.
   ?v=b in the address (or keys 1–4) opens a variant directly. */
(()=>{
const root=document.documentElement,VARIANTS=['a','b','c','d'];
const NOTES={
 a:'지금 라이브 (2.3.0). 문장 아래로 질문 띠와 소개 문단이 이어지고, 케이스는 스크롤해야 보여.',
 b:'첫 화면엔 문장만. 화면 바닥에 케이스 3개의 윗부분이 걸쳐서, 아래에 뭔가 있다는 걸 알려줘.',
 c:'문장 아래 우주에 케이스 3개가 별처럼 떠 있어. 스크롤 없이 보이지만 빡빡하지 않게. 마우스를 따라 깊이가 달라.',
 d:'첫 화면엔 문장만. 첫 스크롤에 문장이 멀어지고 케이스 3개가 날아와 한 줄로 착지해.'};
const hero=document.querySelector('.v15-home-intro'),copy=hero&&hero.querySelector('.v15-hero-copy'),projects=document.querySelector('.projects');
if(!hero||!copy||!projects)return;
const home=document.createComment('hero-copy');copy.before(home);
const below=document.createElement('section');below.className='hv-below';below.setAttribute('aria-label','About');projects.after(below);
const head=hero.querySelector('.hero-head'),eyebrow=hero.querySelector(':scope>.eyebrow');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');

/* switcher */
const ui=document.createElement('div');ui.className='hv-switch';
ui.innerHTML='<div class="hv-switch-bar" role="group" aria-label="첫 화면 시안"><span>첫 화면 시안</span>'+
 '<button type="button" data-v="a">A 현재</button><button type="button" data-v="b">B 문장+엿보기</button>'+
 '<button type="button" data-v="c">C 별자리</button><button type="button" data-v="d">D 착지</button></div><p class="hv-switch-note"></p>';
document.body.append(ui);
ui.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(b)set(b.dataset.v)});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,[contenteditable]'))return;const i='1234'.indexOf(e.key);if(i>-1)set(VARIANTS[i])});

/* C · constellation lines and depth */
const orbit=hero.querySelector('.hv-orbit'),stars=orbit?[...orbit.querySelectorAll('.hv-star')]:[],line=orbit&&orbit.querySelector('polyline');
let mx=0,my=0,cx=0,cy=0,raf=0;
function drawLines(){if(!line)return;const o=orbit.getBoundingClientRect();
 line.setAttribute('points',stars.map(s=>{const r=s.querySelector('i').getBoundingClientRect();return (r.left+r.width/2-o.left)+','+(r.top+r.height/2-o.top)}).join(' '))}
function tick(){cx+=(mx-cx)*.06;cy+=(my-cy)*.06;
 stars.forEach(s=>{const d=parseFloat(s.style.getPropertyValue('--d'))||1;s.style.setProperty('--px',(cx*d*28).toFixed(2)+'px');s.style.setProperty('--py',(cy*d*18).toFixed(2)+'px')});
 drawLines();if(root.dataset.hero==='c')raf=requestAnimationFrame(tick)}
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});

/* D · sentence recedes on scroll, cases land */
function recede(){if(root.dataset.hero!=='d'||reduce.matches)return;const p=Math.min(1,Math.max(0,scrollY/(innerHeight*.7)));
 head.style.transform='translate3d(0,'+(-p*7).toFixed(2)+'vh,0) scale('+(1-p*.16).toFixed(3)+')';head.style.opacity=(1-p*.75).toFixed(3);
 if(eyebrow)eyebrow.style.opacity=(1-p).toFixed(3)}
addEventListener('scroll',recede,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)projects.classList.add('hv-landed')}),{threshold:.12});

function set(v){if(!VARIANTS.includes(v))v='a';root.dataset.hero=v;
 if(v==='a'){home.after(copy)}else{below.append(copy)}
 ui.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));
 ui.querySelector('.hv-switch-note').textContent=NOTES[v];
 head.style.transform=head.style.opacity='';if(eyebrow)eyebrow.style.opacity='';
 projects.classList.remove('hv-landed');io.disconnect();
 cancelAnimationFrame(raf);if(v==='c'){drawLines();raf=requestAnimationFrame(tick)}
 if(v==='d'){if(reduce.matches)projects.classList.add('hv-landed');else io.observe(projects);recede()}
 const u=new URL(location.href);u.searchParams.set('v',v);history.replaceState(null,'',u);
 dispatchEvent(new Event('resize'))}
addEventListener('resize',()=>{if(root.dataset.hero==='c')drawLines()});
set(new URLSearchParams(location.search).get('v')||'a');
})();
