// Navigation and scroll controls. No canvas or pointer tracking.
(() => {
  const toggle = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#nav-menu');
  const compact = matchMedia('(max-width: 1100px)');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  compact.addEventListener('change', () => setMenu(false));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  const back = document.querySelector('#back-to-top');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const pairs = links.map(a => [a, document.getElementById(a.hash.slice(1))]);
  function update() {
    back.classList.toggle('show', scrollY > 500);
    back.tabIndex = scrollY > 500 ? 0 : -1;
    const active = pairs.filter(([,el]) => el && el.getBoundingClientRect().top <= 140).pop();
    for (const [a] of pairs) {
      a.classList.toggle('active', a === active?.[0]);
      if (a === active?.[0]) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll', update, {passive:true});
  update();
})();
// Keep the shortcut off the text in lower sections.
const shortcut = document.querySelector('.floating-ai');
if (shortcut && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    shortcut.hidden = !entry.isIntersecting;
  }).observe(document.getElementById('home'));
}
window.addEventListener('load', () => {
  const prepare = document.querySelector('#applications a[href$="admissions.html#prepare"]');
  if (prepare) {
    prepare.href = './nx-local/admissions.html';
    prepare.textContent = 'Admission requirements →';
  }
});
