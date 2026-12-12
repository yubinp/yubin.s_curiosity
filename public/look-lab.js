/* Look lab (preview branch only). ?look=a|b|c|d or keys 0–4 switch the look in place. */
(()=>{
  const LOOKS={'':'Original',a:'A · Precise dark',b:'B · Studio',c:'C · Lab notes',d:'D · Tactile'};
  const root=document.documentElement;
  const inFrame=window.self!==window.top;
  const fromUrl=new URLSearchParams(location.search).get('look');
  let stored='';try{stored=localStorage.getItem('yubin-look')||''}catch(e){}
  let current=(fromUrl!==null?fromUrl:stored).toLowerCase();
  if(!(current in LOOKS))current='';

  /* split two-part headlines so a look can style the second part */
  const split=el=>{
    if(!el||el.querySelector('.lk-l2'))return;
    const html=el.innerHTML;const br=html.search(/<br\s*\/?>(?![\s\S]*<br)/i);
    if(br!==-1){const m=html.slice(br).match(/^<br\s*\/?>/i);el.innerHTML=html.slice(0,br+m[0].length)+'<span class="lk-l2">'+html.slice(br+m[0].length)+'</span>';return}
    if(el.closest('.home-intro')){const i=html.indexOf(', ');if(i!==-1)el.innerHTML=html.slice(0,i+2)+'<span class="lk-l2">'+html.slice(i+2)+'</span>'}
  };
  const targets=()=>document.querySelectorAll('.case-hero h1,.home-intro h1');
  const splitAll=()=>targets().forEach(split);

  const apply=(look,save)=>{
    current=look;
    if(look)root.setAttribute('data-look',look);else root.removeAttribute('data-look');
    if(save){try{localStorage.setItem('yubin-look',look)}catch(e){}
      const u=new URL(location.href);if(look)u.searchParams.set('look',look);else u.searchParams.delete('look');history.replaceState(null,'',u)}
    document.querySelectorAll('.lk-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===look)));
    const n=document.querySelector('.lk-switch .lk-name');if(n)n.textContent=LOOKS[look];
  };
  apply(current,false);

  const build=()=>{
    splitAll();
    new MutationObserver(()=>splitAll()).observe(document.body,{subtree:true,childList:true,characterData:false});
    if(inFrame)return;
    const bar=document.createElement('div');bar.className='lk-switch';bar.setAttribute('role','group');bar.setAttribute('aria-label','Look lab');
    Object.keys(LOOKS).forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.dataset.look=k;b.innerHTML=(k?k.toUpperCase():'Off')+'<kbd>'+i+'</kbd>';b.title=LOOKS[k];b.addEventListener('click',()=>apply(k,true));bar.appendChild(b)});
    const name=document.createElement('span');name.className='lk-name';bar.appendChild(name);
    const cmp=document.createElement('a');cmp.href='look-lab.html';cmp.textContent='Compare ↗';cmp.style.cssText='color:#a3a5ab;text-decoration:none;padding:7px 10px';bar.appendChild(cmp);
    document.body.appendChild(bar);apply(current,false);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();

  addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement&&document.activeElement.tagName))return;
    const k=['0','1','2','3','4'].indexOf(e.key);if(k===-1)return;
    apply(Object.keys(LOOKS)[k],true);
  });
  /* the compare page can set the look of a frame */
  addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.lkLook!==undefined)apply(e.data.lkLook,false)});
})();
