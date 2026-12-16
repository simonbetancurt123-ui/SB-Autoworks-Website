// Hero slideshow — crossfades between recent jobs every 6s
(function () {
  const wrap = document.getElementById('heroSlides');
  if (!wrap) return;
  const slides = [...wrap.querySelectorAll('.hero2-slide')];
  const dots = [...document.querySelectorAll('#heroDots .hero2-dot')];
  const capTitle = document.getElementById('heroCapTitle');
  const capSub = document.getElementById('heroCapSub');
  const DURATION = 6000;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null;

  // Load the rest of the photos only after the first one is up
  const load = s => { if (s.dataset.src) { if (s.dataset.srcset) { s.srcset = s.dataset.srcset; delete s.dataset.srcset; } s.src = s.dataset.src; delete s.dataset.src; } };
  const loadAll = () => slides.forEach(load);
  // Wait a moment after load so the other photos never compete with the first one
  const later = () => setTimeout(loadAll, 2500);
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);

  function go(n) {
    const prev = slides[i];
    i = (n + slides.length) % slides.length;
    const next = slides[i];
    load(next);
    prev.classList.remove('is-active');
    next.classList.add('is-active');
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    capTitle.textContent = next.dataset.title;
    capSub.textContent = next.dataset.sub;
    restart();
  }
  let paused = reduced;
  function restart() {
    clearTimeout(timer);
    if (!paused) timer = setTimeout(() => go(i + 1), DURATION);
  }

  // Pause / play control (slideshow moves on its own, so people must be able to stop it)
  const dotsWrap = document.getElementById('heroDots');
  const toggle = document.createElement('button');
  toggle.type = 'button'; toggle.className = 'hero2-pause';
  const label = () => { toggle.textContent = paused ? 'Play' : 'Pause'; toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); wrap.closest('.hero2').classList.toggle('is-paused', paused); };
  toggle.addEventListener('click', () => { paused = !paused; label(); restart(); });
  if (dotsWrap) { dotsWrap.appendChild(toggle); label(); }

  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));

  // Swipe on phones
  let x0 = null;
  wrap.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // Pause when the tab isn't visible
  document.addEventListener('visibilitychange', () => document.hidden ? clearTimeout(timer) : restart());
  restart();
})();
