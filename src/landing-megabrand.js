(()=>{
  const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
  const glow=$('#cursorGlow');
  window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});

  if(window.Lenis){
    const lenis=new Lenis({duration:1.05,smoothWheel:true});
    const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  }

  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
  $$('.reveal').forEach(el=>io.observe(el));

  const hero=$('#heroVisual');
  if(hero){window.addEventListener('pointermove',e=>{const x=(e.clientX/window.innerWidth-.5)*12,y=(e.clientY/window.innerHeight-.5)*-10;hero.style.transform=`perspective(1000px) rotateY(${x}deg) rotateX(${y}deg)`},{passive:true})}

  $$('[data-tilt]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.firstElementChild.style.transform=`rotateY(${x*16}deg) rotateX(${y*-10}deg) translateZ(12px)`});
    el.addEventListener('pointerleave',()=>{el.firstElementChild.style.transform=''});
  });

  const bubbles=$$('#waChat .bubble');
  const chatIO=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;bubbles.forEach((b,i)=>setTimeout(()=>{b.style.transition='opacity .45s ease, transform .45s ease';b.style.opacity='1';b.style.transform='none'},i*360));chatIO.disconnect()}),{threshold:.45});
  const chat=$('#waChat'); if(chat)chatIO.observe(chat);

  const modal=$('#demoModal');
  const open=$('#openDemo');
  const close=()=>{modal?.classList.remove('open');modal?.setAttribute('aria-hidden','true');document.body.style.overflow=''};
  open?.addEventListener('click',()=>{modal?.classList.add('open');modal?.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'});
  $$('[data-close-demo]').forEach(b=>b.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();
