/* NEXORA V3 — visual effects only; existing script.js stays intact. */
(() => {
  "use strict";
  const init = () => {
    if (document.documentElement.dataset.nxFuture === "ready") return;
    document.documentElement.dataset.nxFuture = "ready";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    const hero = document.querySelector("#home.hero");
    const progress = document.createElement("div");
    progress.className = "nx-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.append(progress);
    const backTop = document.getElementById("back-to-top");
    let scrollFrame = 0;
    const updateScroll = () => {
      scrollFrame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const ratio = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      if (backTop) backTop.classList.toggle("show", scrollY > 500);
    };
    const requestScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); };
    addEventListener("scroll", requestScroll, {passive:true});
    addEventListener("resize", requestScroll, {passive:true});
    updateScroll();
    if ("ResizeObserver" in window) new ResizeObserver(requestScroll).observe(document.body);

    // Respect the existing mobile menu; don't add a second toggle listener
    // if another handler has already changed aria-expanded or the open class.
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav-menu");
    if (toggle && nav) {
      const isOpen = () => toggle.getAttribute("aria-expanded") === "true" || nav.classList.contains("open") || nav.classList.contains("active");
      const setMenu = open => {
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("open", open);
        if (!open) nav.classList.remove("active");
      };
      let before = false;
      toggle.addEventListener("click", () => { before = isOpen(); }, true);
      toggle.addEventListener("click", () => { queueMicrotask(() => { if (isOpen() === before) setMenu(!before); }); });
      nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen()) { setMenu(false); toggle.focus(); } });
    }

    const panels = document.querySelectorAll(".service-card,.destination-card,.journey-step,.about-image,.ai-preview,.login-card,.consultation-form");
    panels.forEach(panel => {
      panel.addEventListener("pointermove", e => {
        if (reduced.matches || !finePointer.matches) return;
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty("--nx-x", `${e.clientX - rect.left}px`);
        panel.style.setProperty("--nx-y", `${e.clientY - rect.top}px`);
      }, {passive:true});
      panel.addEventListener("pointerleave", () => {
        panel.style.removeProperty("--nx-x"); panel.style.removeProperty("--nx-y");
      });
    });
    if ("IntersectionObserver" in window && !reduced.matches) {
      const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("nx-enter"); reveal.unobserve(entry.target); }
      }), {threshold:.12});
      document.querySelectorAll(".section-heading,.service-card,.destination-card,.journey-step").forEach(el => reveal.observe(el));
    }

    // Lightweight neural network overlay, drawn only while hero is visible.
    if (!hero) return;
    const canvas = document.createElement("canvas");
    canvas.className = "nx-network";
    canvas.setAttribute("aria-hidden", "true");
    hero.prepend(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }
    let width = 0, height = 0, points = [], raf = 0, visible = true, last = 0;
    const resize = () => {
      width = hero.clientWidth; height = hero.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      points = Array.from({length:width < 700 ? 18 : 42}, () => ({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}));
    };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf=0; last=0; };
    const draw = time => {
      raf=0;
      if (reduced.matches || document.hidden || !visible || document.body.classList.contains("intro-playing")) return;
      if (!last || time-last >= 30) {
        last=time; ctx.clearRect(0,0,width,height);
        for (let i=0;i<points.length;i++) {
          const p=points[i]; p.x+=p.vx; p.y+=p.vy;
          if(p.x<0||p.x>width) p.vx*=-1;
          if(p.y<0||p.y>height) p.vy*=-1;
          ctx.fillStyle="#a5f3fc"; ctx.beginPath(); ctx.arc(p.x,p.y,1.5,0,Math.PI*2); ctx.fill();
          for(let j=i+1;j<points.length;j++) {
            const q=points[j], d=Math.hypot(p.x-q.x,p.y-q.y);
            if(d<125) {ctx.strokeStyle=`rgba(103,232,249,${.28*(1-d/125)})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
          }
        }
      }
      raf=requestAnimationFrame(draw);
    };
    const sync = () => {
      if (document.body.classList.contains("nx-motion") === reduced.matches) {
        document.body.classList.toggle("nx-motion", !reduced.matches);
      }
      if(reduced.matches || document.hidden || !visible || document.body.classList.contains("intro-playing")) stop();
      else if(!raf) raf=requestAnimationFrame(draw);
    };
    resize();
    if("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
    else addEventListener("resize",resize,{passive:true});
    if("IntersectionObserver" in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(hero);
    new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]});
    reduced.addEventListener?.("change",sync);
    document.addEventListener("visibilitychange",sync);
    sync();
  };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
