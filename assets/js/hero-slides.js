// NEXORA | Paths relative to index.html. The existing background is slide 1.
(() => {
  const delay = 5000;
const photos = [
    "assets/images/slideshow/slide-1.jpg",
    "assets/images/slideshow/slide-2.jpg",
    "assets/images/slideshow/slide-3.jpg",
    "assets/images/slideshow/slide-4.jpg",
    "assets/images/slideshow/slide-5.jpg"
];

  async function init() {
    const hero = document.querySelector('#home.hero');
    if (!hero || hero.dataset.nxSlides) return;
    hero.dataset.nxSlides = 'ready';
    const images = await Promise.all(photos.map(async path => {
      const img = new Image();
      img.alt = '';
      img.src = path;
      try { await img.decode(); return img; }
      catch { return null; }
    }));
    const slides = images.filter(Boolean);
    if (!slides.length) return;
   
    const style = document.createElement('style');
    style.textContent = `
      #home.hero[data-nx-slides] { isolation:isolate }
      #home .nx-scenes { position:absolute; inset:0; overflow:hidden; pointer-events:none; z-index:-10 }
      #home .nx-scenes img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:50% 38%; opacity:0; transition:opacity 1.1s ease; }
      #home .nx-scenes img.nx-visible {opacity:1}
      #home .nx-strip { display:flex; width:fit-content; align-items:center; gap:4px; margin:18px 0 0; padding:3px; background:#051327c9; border:1px solid #85ecee55; border-radius:32px; position:relative; z-index:2; color:#bffaff; font:600 12px system-ui; font-variant-numeric:tabular-nums }
      #home .nx-strip button {display:grid;place-items:center;cursor:pointer;width:40px;height:40px;padding:0;border:none;border-radius:50%;background:none;color:inherit;font:18px system-ui}
      #home .nx-strip button:hover,#home .nx-strip button:focus-visible {background:#76efff26;color:white}
      #home .nx-strip button:focus-visible {outline:2px solid #76efff}
      #home .nx-strip button:last-child {background:#8df5ee;color:#071b31;font-size:14px}
      @media(prefers-reduced-motion:reduce){#home .nx-scenes img {transition:none}}
    `;
    document.head.append(style);
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    const scenes = document.createElement('div');
    scenes.className = 'nx-scenes';
    scenes.setAttribute('aria-hidden','true');
    scenes.append(...slides.filter(Boolean));
    hero.prepend(scenes);
    slides[0]?.classList.add('nx-visible');
    if (slides.length < 2) return;
    const bar = document.createElement('div');
    bar.className = 'nx-strip';
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','Background photos');
    bar.innerHTML = '<button type="button" aria-label="Previous photo">←</button><span></span><button type="button" aria-label="Next photo">→</button><button type="button"></button>';
    (hero.querySelector('.hero-content') || hero).append(bar);
    const [prev,next,toggle] = bar.querySelectorAll('button');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motion.matches, visible = true, index = 0, timer, cleanup;
    function sync() {
      clearTimeout(timer);
      bar.querySelector('span').textContent = (index+1)+' / '+slides.length;
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      toggle.title = paused ? 'Play slideshow' : 'Pause slideshow';
      toggle.setAttribute('aria-label',toggle.title);
      if (!paused && visible && !document.hidden) timer = setTimeout(()=>move(1),delay);
    }
    function move(step) {
      clearTimeout(cleanup);
      const old = slides[index];
      index = (index+step+slides.length)%slides.length;
      const current = slides[index];
      slides.forEach(img=>{
        if (!img) return;
        img.style.zIndex = img === current ? '2' : img === old ? '1' : '0';
        img.classList.toggle('nx-visible',img === current || (!!current && img === old));
      });
      if (old && current) cleanup = setTimeout(()=>old.classList.remove('nx-visible'),motion.matches ? 0 : 1150);
      sync();
    }
    prev.onclick = ()=>move(-1);
    next.onclick = ()=>move(1);
    toggle.onclick = ()=>{ paused = !paused; sync(); };
    document.addEventListener('visibilitychange',sync);
    motion.addEventListener('change',()=>{ paused = motion.matches; sync(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting; sync();
    }).observe(hero);
    sync();
  }
  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init, {once:true});
})();
