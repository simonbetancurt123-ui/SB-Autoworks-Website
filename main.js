// ── Analytics: send lead actions to Google Tag Manager (dataLayer) ──
// GTM turns these into GA4 events, which are then marked as key events in GA4.
window.dataLayer = window.dataLayer || [];
function trackEvent(name, params) {
  window.dataLayer.push(Object.assign({ event: name, page_location: location.href }, params || {}));
}

// One listener catches every call / text / email / social link on every page
document.addEventListener('click', function (e) {
  const link = e.target.closest && e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const where = link.className || link.closest('[id]')?.id || '';
  if (href.startsWith('tel:'))         trackEvent('phone_call',   { link_url: href, link_location: where });
  else if (href.startsWith('sms:'))    trackEvent('text_message', { link_url: href, link_location: where });
  else if (href.startsWith('mailto:')) trackEvent('email_click',  { link_url: href, link_location: where });
  else if (/instagram\.com|facebook\.com/.test(href))
    trackEvent('social_click', { link_url: href, social_network: href.includes('instagram') ? 'instagram' : 'facebook' });
}, true);

// Footer year stays current automatically
  document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const setMenu = open => { navLinks.classList.toggle('open', open); hamburger.setAttribute('aria-expanded', String(open)); };
  hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); hamburger.focus(); } });

  // Banner close buttons
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => {
    const el = document.getElementById(b.dataset.close); if (el) el.style.display = 'none';
  }));


  // Lead capture — submits to Formspree, no more mailto (which silently failed on many phones)
  const leadForm = document.getElementById('leadForm');
  const leadSubmitBtn = document.getElementById('leadSubmitBtn');
  const leadStatus = document.getElementById('leadStatus');

  if (leadForm) leadForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    leadSubmitBtn.disabled = true;
    leadSubmitBtn.textContent = 'Sending...';
    leadStatus.className = 'form-status';
    leadStatus.textContent = '';

    try {
      const response = await fetch(leadForm.action, {
        method: 'POST',
        body: new FormData(leadForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        leadStatus.textContent = 'Sent. Your 10% off code is on its way to your inbox.';
        leadStatus.className = 'form-status success';
        trackEvent('generate_lead', { form_name: 'discount_signup' });
        leadForm.reset();
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      leadStatus.textContent = 'That didn\'t go through. Check your connection and try again, or text (856) 538-0407 for the code.';
      leadStatus.className = 'form-status error';
    } finally {
      leadSubmitBtn.disabled = false;
      leadSubmitBtn.textContent = 'Claim My 10% Off';
    }
  });

    // GALLERY LIGHTBOX
  const galleryData = [
    { src: 'Images/sizes/Black-Escalade-O-1600.webp', title: 'Black Cadillac Escalade', sub: 'Exterior Detail' },
    { src: 'Images/sizes/Blue-Bronco-O-1600.webp',    title: 'Blue Ford Bronco',         sub: 'Exterior Detail' },
    { src: 'Images/sizes/Green-BMW-I-1600.webp',      title: 'Green BMW',                sub: 'Interior Detail' },
    { src: 'Images/sizes/Green-BMW-O-1600.webp',      title: 'Green BMW',                sub: 'Exterior Detail' },
    { src: 'Images/sizes/Mache-I-1600.webp',          title: 'Ford Mustang Mach-E',      sub: 'Interior Detail' },
    { src: 'Images/sizes/Orange-BMW-I-1600.webp',     title: 'Orange BMW',               sub: 'Interior Detail' },
    { src: 'Images/sizes/Gray-GMC-O-800.webp',       title: 'GMC Sierra AT4X',          sub: 'Exterior Detail' },
    { src: 'Images/sizes/White-F250-O-800.webp',     title: 'Ford F-250 Super Duty',    sub: 'Exterior Detail' },
    { src: 'Images/sizes/Black-Escalade-Gloss-O-800.webp', title: 'Cadillac Escalade',  sub: 'Exterior Detail' },
  ];

  let currentIndex = 0;

  let lastFocus = null;
  function openLightbox(index) {
    lastFocus = document.activeElement;
    currentIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
    document.querySelector('.lightbox-close').focus();
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function shiftLightbox(dir) {
    const next = currentIndex + dir;
    if (next < 0 || next >= galleryData.length) return;
    currentIndex = next;
    updateLightbox();
  }

  function updateLightbox() {
    const item = galleryData[currentIndex];
    document.getElementById('lightboxImg').src = item.src;
    document.getElementById('lightboxImg').alt = item.title + ' — ' + item.sub;
    document.getElementById('lightboxTitle').textContent = item.title;
    document.getElementById('lightboxSub').textContent = item.sub;
 }
    
  const lb = document.getElementById('lightbox');
  if (lb) {
    document.querySelectorAll('.gallery-item[data-index]').forEach(t => {
      const open = () => openLightbox(+t.dataset.index);
      t.addEventListener('click', open);
      t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lb.querySelector('.lightbox-prev').addEventListener('click', () => shiftLightbox(-1));
    lb.querySelector('.lightbox-next').addEventListener('click', () => shiftLightbox(1));
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') shiftLightbox(-1);
      else if (e.key === 'ArrowRight') shiftLightbox(1);
      else if (e.key === 'Tab') { // keep focus inside the viewer
        const f = [...lb.querySelectorAll('button')]; const i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    });
  }

  // CALCULATOR
  const MIN_VISIT_PRICE = 85; // hard floor — no plan visit is ever quoted below this
  let selectedWeeks = 4;
  let selectedDisc = 0.25;

  function fmt(n) { return '$' + Math.round(n).toLocaleString(); }

  function updateCalc() {
    const base = parseFloat(document.getElementById('calcPackage').value);
    const weeksPerYear = 52;
    const visits = Math.round(weeksPerYear / selectedWeeks);
    let memberPrice = base * (1 - selectedDisc);
    if (memberPrice < MIN_VISIT_PRICE) memberPrice = MIN_VISIT_PRICE; // floor protects margin on the smallest package
    const effectiveDisc = 1 - (memberPrice / base);
    const fullYear = base * visits;
    const memberYear = memberPrice * visits;
    const savings = fullYear - memberYear;
    const discPct = Math.round(effectiveDisc * 100);

    document.getElementById('rFullVisit').textContent = fmt(base);
    document.getElementById('rMemberVisit').textContent = fmt(memberPrice);
    document.getElementById('rVisits').textContent = visits + 'x';
    document.getElementById('rFullYear').textContent = fmt(fullYear);
    document.getElementById('rMemberYear').textContent = fmt(memberYear);
    document.getElementById('rSavings').textContent = fmt(savings);
    document.getElementById('rDiscTag').textContent = discPct + '% Member Discount';
  }

  document.querySelectorAll('.freq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.freq-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedWeeks = parseInt(btn.dataset.weeks);
      selectedDisc = parseFloat(btn.dataset.disc);
      updateCalc();
    });
  });

  if (document.getElementById('calcPackage')) {
    document.getElementById('calcPackage').addEventListener('change', updateCalc);
    updateCalc();
  }

  // On phones, hide the bottom bar while the hero's matching Call / Text / Book row is visible.
  (function () {
    const row = document.querySelector('.hero-m-actions');
    if (!row || !('IntersectionObserver' in window)) return;
    // The top margin skips the area under the fixed header and banner, so the bar returns
    // as soon as the row slides behind them.
    new IntersectionObserver(([e]) => {
      document.body.classList.toggle('hero-row-visible', e.isIntersecting);
    }, { rootMargin: '-120px 0px 0px 0px' }).observe(row);
  })();

  // On phones, the bottom bar's Book button turns outlined while another gold booking button
  // (hero or form) is on screen, so there is only ever one gold button in view.
  (function () {
    const targets = document.querySelectorAll('.hero2-cta, #formSubmitBtn');
    if (!targets.length || !('IntersectionObserver' in window)) return;
    const seen = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      document.body.classList.toggle('hero-cta-visible', seen.size > 0);
    });
    targets.forEach(t => io.observe(t));
  })();

  // Booking form ties into the packages: a package link (?service=signature#book) picks that
  // package and shows its price under the menu; ?gift=1 opens the gift certificate field.
  // On the home page the links are handled in place, so nothing reloads.
  (function () {
    const sel = document.getElementById('bf-service');
    if (!sel) return;
    const price = document.getElementById('bf-price');
    const gift = document.getElementById('bf-gift-box');
    const aliases = { correction: 'paint-correction' }; // the pricing page calls it "correction"

    function showPrice() {
      const note = sel.selectedOptions[0] && sel.selectedOptions[0].dataset.note;
      price.textContent = note || '';
      price.hidden = !note;
    }
    function apply(params) {
      const key = params.get('service');
      const opt = key && sel.querySelector('option[data-key="' + (aliases[key] || key) + '"]');
      if (opt) sel.value = opt.value;
      if (params.has('gift') && gift) gift.open = true;
      showPrice();
    }
    sel.addEventListener('change', showPrice);
    apply(new URLSearchParams(location.search));

    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href*="#book"]');
      if (!a) return;
      const url = new URL(a.href, location.href);
      const page = path => path.replace(/index\.html$/, '');
      if (!url.search || url.origin !== location.origin || page(url.pathname) !== page(location.pathname)) return;
      e.preventDefault();
      apply(url.searchParams);
      history.replaceState(null, '', url.search + '#book');
      if (a.dataset.service) trackEvent('select_package', { service: a.dataset.service });
      const box = document.getElementById('book');
      box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      // keyboard and screen reader users land on the form; the gift field gets focus so the code can be typed
      const next = url.searchParams.has('gift') ? document.getElementById('bf-gift') : box;
      setTimeout(() => next.focus({ preventScroll: true }), 400);
    });
  })();

  // BOOKING FORM SUBMISSION
  const quoteForm = document.getElementById('quoteForm');
  const formSubmitBtn = document.getElementById('formSubmitBtn');
  const formStatus = document.getElementById('formStatus');

  if (quoteForm) quoteForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    formSubmitBtn.disabled = true;
    formSubmitBtn.textContent = 'Sending...';
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    try {
      const response = await fetch(quoteForm.action, {
        method: 'POST',
        body: new FormData(quoteForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        formStatus.textContent = 'Booking request sent. Simon will text you shortly to confirm a time.';
        formStatus.className = 'form-status success';
        const pkg = quoteForm.querySelector('[name*="package" i], [name*="service" i]');
        trackEvent('generate_lead', { form_name: 'quote_request', service: pkg ? pkg.value : '' });
        quoteForm.reset();
        quoteForm.querySelector('#bf-service').dispatchEvent(new Event('change'));
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      formStatus.textContent = 'Your request didn\'t go through. Check your connection and try again, or call or text (856) 538-0407 and we\'ll book you directly.';
      formStatus.className = 'form-status error';
    } finally {
      formSubmitBtn.disabled = false;
      formSubmitBtn.textContent = 'Send Booking Request';
    }
  });

  // Reviews: "Show more" on phones
  const reviewsToggle = document.getElementById('reviewsToggle');
  if (reviewsToggle) reviewsToggle.addEventListener('click', () => {
    document.getElementById('reviewsGrid').classList.add('show-all');
    reviewsToggle.setAttribute('aria-expanded', 'true');
  });

// BEFORE / AFTER: the range input sets the split; car-name buttons switch pairs
(function () {
  const wrap = document.querySelector('.ba');
  if (!wrap || wrap.hidden) return;
  wrap.querySelectorAll('.ba-frame').forEach(frame => {
    const range = frame.querySelector('.ba-range');
    range.addEventListener('input', () => frame.style.setProperty('--split', range.value + '%'));
  });
  const pairs = [...wrap.querySelectorAll('.ba-pair')];
  if (pairs.length < 2) return;
  const pick = document.createElement('div');
  pick.className = 'ba-pick'; pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'Choose a car');
  const show = i => pairs.forEach((p, k) => {
    p.toggleAttribute('data-off', k !== i);
    pick.children[k].setAttribute('aria-pressed', String(k === i));
  });
  pairs.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = p.dataset.label;
    b.addEventListener('click', () => show(i));
    pick.appendChild(b);
  });
  wrap.appendChild(pick); show(0);
})();
