/* Pricing page quote builder. Prices live in the PRICE SHEET at the top.
   Keep them in step with page copy, the booking form, JSON-LD and llms.txt. */
{
/* ═══════════ PRICE SHEET: edit here, the whole estimator updates ═══════════
   Package prices: [Sedan, Midsize SUV/Truck, Large SUV/Truck/Van].
   If inside OR outside is "Needs work", the price uses the top of the range. */
const P = {
  vehicles: [
    { id: 'car',   name: 'Car',               desc: 'Sedans, coupes, hatchbacks, small crossovers', icon: 'car' },
    { id: 'suv',   name: 'Midsize SUV / Truck', desc: '2-row SUVs and midsize pickups', icon: 'suv' },
    { id: 'large', name: 'Large SUV / Truck', desc: '3-row SUVs, full-size trucks, vans', icon: 'truck' }
  ],
  interior: [
    { id: 'clean', name: 'Pretty clean', desc: 'Light dust and a few crumbs. Kept up regularly.', img: 'Images/quote/int-clean.webp' },
    { id: 'avg',   name: 'Average',      desc: 'Everyday use. Crumbs, dusty vents, dirty mats.', img: 'Images/quote/int-average.webp' },
    { id: 'heavy', name: 'Needs work',   desc: 'Stains, spills, heavy dirt, pet hair or trash.', img: 'Images/quote/int-heavy.webp' }
  ],
  exterior: [
    { id: 'clean', name: 'Pretty clean', desc: 'Light dust. Washed in the last few weeks.', img: 'Images/quote/ext-clean.webp' },
    { id: 'avg',   name: 'Average',      desc: 'Road film, some bugs, dirty wheels.', img: 'Images/quote/ext-average.webp' },
    { id: 'heavy', name: 'Needs work',   desc: 'Caked mud, heavy bugs, sap or crusted brake dust.', img: 'Images/quote/ext-heavy.webp' }
  ],
  packages: [
    { id: 'refresh',   name: 'Refresh',   price: [115, 135, 160], incl: 'Hand wash, wheels & tire shine, glass, interior vacuum, dash & console wipe-down, door jambs.' },
    { id: 'signature', name: 'Signature', price: [165, 180, 195], incl: 'Everything in Refresh, plus seat & mat shampoo, leather care, trim conditioner, spray wax & paint sealant.' },
    { id: 'elite',     name: 'Elite',     price: [265, 280, 295], incl: 'Everything in Signature, plus carpet & headliner steam clean, clay bar, iron decon, cabin odor treatment and a ceramic spray coating.' }
  ],
  specials: [
    { id: 'correction', name: 'Paint Correction', from: 320,  incl: 'Removes swirls and light scratches and brings back the gloss. Exact price after we see the paint.' },
    { id: 'ceramic',    name: 'Ceramic Pro',      from: 1150, incl: 'Full decon, two-stage correction and a ceramic coating. Maintenance plan included.' },
    { id: 'disaster',   name: 'Disaster Detail',  from: null, incl: 'For heavy pet hair, severe stains, odors and debris. Priced after we see photos.' }
  ],
  extras: [
    { id: 'pet',       name: 'Pet hair', svc: 'Pet hair removal',            from: 25, inc: ['disaster'] },
    { id: 'odor',      name: 'Smoke or bad smells', svc: 'Odor elimination', from: 25, inc: ['elite', 'disaster'] },
    { id: 'headlight', name: 'Cloudy headlights', svc: 'Headlight restoration',   from: 60, inc: [] },
    { id: 'engine',    name: 'Engine bay clean', svc: 'Engine bay detail',    from: 55, inc: [] },
    { id: 'tar',       name: 'Tar or tree sap', svc: 'Tar & sap removal',     from: 35, inc: [] },
    { id: 'water',     name: 'Hard-water spots', svc: 'Water spot treatment',    from: 45, inc: [] },
    { id: 'seats',     name: 'Seat shampoo', svc: 'Seat wash & shampoo',        from: 65, inc: ['signature', 'elite', 'ceramic', 'disaster'] },
    { id: 'spray',     name: 'Ceramic spray (4–6 wk shine)', svc: 'Ceramic spray coating', from: 25, inc: ['elite', 'ceramic'] }
  ],
  // Maintenance plan: first visit is a full detail at regular price.
  // Every visit after that is a lighter maintenance visit. Prices per visit: [Car, Midsize, Large].
  // price = Maintenance, plus = Maintenance Plus. Keep Maintenance under the one-time Refresh and Plus under Signature.
  plans: [
    { id: 'once', name: 'One time',       price: null, perYear: 1 },
    { id: '2w',   name: 'Every 2 weeks',  price: [85, 95, 110], plus: [110, 125, 140], perYear: 26 },
    { id: '4w',   name: 'Monthly',        price: [95, 110, 125], plus: [120, 135, 155], perYear: 12 },
    { id: '6w',   name: 'Every 6 weeks',  price: [100, 120, 140], plus: [130, 145, 165], perYear: 9 },
    { id: '8w',   name: 'Every 2 months', price: [110, 130, 150], plus: [140, 155, 175], perYear: 6 }
  ],
  levels: [
    { id: 'std',  name: 'Maintenance',  incl: 'Hand wash, wheels & tires, glass, interior vacuum, dash, console & door jamb wipe-down.' },
    { id: 'plus', name: 'Maintenance Plus', incl: 'Everything in Maintenance, plus mat & seat spot clean, leather wipe & condition, and a spray sealant top-up.' }
  ],
  planFloor: 85,
  phone: '+18565380407'
};

const ICON = {
  car:   '<svg viewBox="0 0 64 28"><path d="M4 21h3m10 0h30m10 0h3V16c0-2-1.5-3.2-3.5-3.6L47 11 39 4.5C38 3.7 36.8 3 35 3H21c-1.6 0-2.8.6-3.8 1.7L11 11l-4.5 1.2C5 12.6 4 13.7 4 15.2V21z"/><circle cx="12" cy="21" r="4"/><circle cx="52" cy="21" r="4"/><path d="M19 11h29"/></svg>',
  suv:   '<svg viewBox="0 0 64 28"><path d="M4 22h3m10 0h30m10 0h3v-7.5c0-1.8-1.3-3-3-3.3L52 10l-5.5-6.5c-.7-.8-1.7-1.5-3-1.5H16c-1.5 0-2.6.7-3.3 1.8L8.5 10.5 6 11.3C4.8 11.7 4 12.8 4 14v8z"/><circle cx="12" cy="22" r="4"/><circle cx="52" cy="22" r="4"/><path d="M10 10.5h42M30 2v8.5"/></svg>',
  truck: '<svg viewBox="0 0 64 28"><path d="M2 22h4m10 0h32m10 0h4v-9H36V3H21c-1.4 0-2.5.6-3.2 1.7L12.5 12 5 13.2C3.3 13.5 2 14.8 2 16.5V22z"/><circle cx="11" cy="22" r="4"/><circle cx="53" cy="22" r="4"/><path d="M36 13V8M13 12h23"/></svg>'
};
const BOX = '<span class="q-box"><svg viewBox="0 0 12 12"><path d="M2 6.5l2.5 2.5L10 3.5"/></svg></span>';

/* ─────── state ─────── */
const steps = ['veh', 'int', 'ext', 'extras', 'pkg', 'freq', 'book', 'done'];
const S = { veh: null, int: null, ext: null, extras: new Set(), pkg: null, pkgPicked: false, plan: 'once', level: 'std' };
let at = 0;
const $ = id => document.getElementById(id);
const money = n => '$' + Math.round(n).toLocaleString();
const isStd = id => P.packages.some(p => p.id === id);
const pkgOf = id => P.packages.concat(P.specials).find(p => p.id === id);
const vIdx = () => Math.max(0, P.vehicles.findIndex(v => v.id === S.veh));
const heavy = () => S.int === 'heavy' || S.ext === 'heavy';
const track = (e, p) => { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: e }, p || {})); };

function basePrice(p) { return isStd(p.id) ? p.price[heavy() ? 2 : vIdx()] : p.from; }
function maintPrice(plan, level) { return Math.max(P.planFloor, (level.id === 'plus' ? plan.plus : plan.price)[vIdx()]); }
const planOK = () => (S.pkg || recommend()) !== 'ceramic';
function recommend() {
  // Elite is only recommended when the customer picks more than three extras.
  if (S.extras.size > 3) return 'elite';
  if (S.int === 'clean' && S.ext !== 'heavy') return 'refresh';
  return 'signature';
}
function quote() {
  const p = pkgOf(S.pkg || recommend()), base = basePrice(p), plan = P.plans.find(x => x.id === S.plan);
  const extras = P.extras.filter(x => S.extras.has(x.id) && !x.inc.includes(p.id));
  const total = base == null ? null : base + extras.reduce((s, x) => s + x.from, 0);
  const from = !isStd(p.id) || extras.length > 0;
  const level = P.levels.find(x => x.id === S.level);
  const visit = plan.price ? maintPrice(plan, level) : null;
  const oneTime = P.packages[level.id === 'plus' ? 1 : 0].price[vIdx()];
  return { p, base, extras, total, from, plan, level, visit, oneTime };
}

/* ─────── render ─────── */
function tiles(el, list, key, picture) {
  el.innerHTML = list.map(o => `<button type="button" class="q-tile" role="radio" data-k="${key}" data-v="${o.id}" aria-checked="${S[key] === o.id}">
    ${picture ? `<div class="q-pic"><img src="${o.img}" alt="Example of ${key === 'int' ? 'an interior' : 'an exterior'} that is ${o.name.toLowerCase()}" width="800" height="600" loading="lazy" decoding="async"></div>`
              : `<div class="q-icon">${ICON[o.icon]}</div>`}
    <div class="q-txt"><div class="q-name">${o.name}</div><div class="q-desc">${o.desc}</div></div></button>`).join('');
}
function renderExtras() {
  const pk = S.pkg || recommend();
  $('sExtras').innerHTML = P.extras.map(x => {
    const inc = x.inc.includes(pk);
    return `<button type="button" class="q-chip" data-x="${x.id}" aria-pressed="${S.extras.has(x.id)}" ${inc ? 'disabled' : ''}>${BOX}<b>${x.name}</b>${inc ? '<small>Included</small>' : ''}</button>`;
  }).join('');
}
function renderPkgs() {
  const rec = recommend(), cur = S.pkg || rec;
  $('pkgSub').textContent = heavy() ? 'Based on your answers, here\'s what we recommend. Vehicles that need extra work are priced at the top of the range.' : 'Based on your answers, here\'s what we recommend.';
  $('sPkg').innerHTML = P.packages.map(p => row(p, cur, rec)).join('');
  $('sSpec').innerHTML = P.specials.map(p => row(p, cur, null)).join('');
  if (!isStd(cur)) { $('sSpec').hidden = false; $('moreSvc').hidden = true; }
}
function row(p, cur, rec) {
  const b = basePrice(p);
  return `<button type="button" class="q-row" role="radio" data-pkg="${p.id}" aria-checked="${cur === p.id}"><span class="q-dot"></span>
    <span><span class="q-name">${p.name}${p.id === rec ? '<span class="q-rec">Recommended</span>' : ''}</span></span>
    <span class="q-price">${b == null ? '<small>Custom</small>Quote' : (isStd(p.id) ? money(b) : '<small>From</small>' + money(b))}</span>
    <span class="q-incl">${p.incl}</span></button>`;
}
function renderFreq() {
  const ok = planOK();
  if (!ok) S.plan = 'once';
  const q = quote();
  $('sFreq').innerHTML = P.plans.map(x => {
    const lv = P.levels[0];
    const v = x.price ? maintPrice(x, lv) : null;
    const dis = x.price && !ok;
    return `<button type="button" class="q-pill" role="radio" data-plan="${x.id}" aria-checked="${S.plan === x.id}" ${dis ? 'disabled' : ''}>
      <span class="q-name">${x.name}</span><em>${x.price ? `Visits from <b>${money(v)}</b>` : (q.base == null ? 'Just this detail' : 'Just this detail, ' + money(q.total))}</em></button>`;
  }).join('');
  $('freqNote').textContent = ok ? '' : 'Ceramic Pro already includes a maintenance plan. We\'ll set it up with you after your coating.';
  const on = S.plan !== 'once';
  $('sLevelWrap').hidden = !on;
  if (on) {
    const plan = P.plans.find(x => x.id === S.plan);
    $('sLevel').innerHTML = P.levels.map(l => `<button type="button" class="q-row" role="radio" data-level="${l.id}" aria-checked="${S.level === l.id}"><span class="q-dot"></span>
      <span><span class="q-name">${l.name}</span></span><span class="q-price">${money(maintPrice(plan, l))}<small>per visit</small></span><span class="q-incl">${l.incl}</span></button>`).join('');
  }
}
let lastRemoved = null;
function renderEstimate() {
  const q = quote(), v = P.vehicles[vIdx()];
  const cond = `Inside ${P.interior.find(x => x.id === S.int).name.toLowerCase()}, outside ${P.exterior.find(x => x.id === S.ext).name.toLowerCase()}`;
  const rows = [`<li class="q-ci"><div><b>${q.p.name}${isStd(q.p.id) ? ' Detail' : ''}</b><small>${v.name}. ${cond}.</small><button type="button" class="q-link" data-goto="pkg">Change package</button></div>
    <span class="q-cp">${q.base == null ? 'Custom' : (isStd(q.p.id) ? '' : 'from ') + money(q.base)}</span></li>`]
    .concat(q.extras.map(x => `<li class="q-ci"><div><b>${x.svc || x.name}</b><small>Add-on${q.p.id === 'correction' && x.id === 'tar' ? '. Required if your paint has tar or sap' : ''}</small><button type="button" class="q-link rm" data-rm="${x.id}" aria-label="Remove ${x.svc || x.name}">Remove</button></div>
    <span class="q-cp">+${money(x.from)}</span></li>`))
    .concat(P.extras.filter(x => S.extras.has(x.id) && x.inc.includes(q.p.id)).map(x => `<li class="q-ci"><div><b>${x.svc || x.name}</b><small>Included with ${q.p.name}</small></div>
    <span class="q-cp q-inc">Included</span></li>`))
    .concat(`<li class="q-ci add"><button type="button" class="q-link" data-goto="extras">+ ${q.extras.length ? 'Add another extra' : 'Add an extra'}</button></li>`);
  $('cart').innerHTML = rows.join('');
  $('cartCount').textContent = `${1 + q.extras.length} item${q.extras.length ? 's' : ''}`;
  $('estLbl').textContent = q.total == null ? 'Your quote' : (q.from ? 'Estimated total, from' : 'Estimated total');
  $('estNum').textContent = q.total == null ? 'Custom' : money(q.total);
  $('estFor').textContent = q.total == null ? 'We\'ll price it after a quick look at a few photos.' : (q.visit ? 'Your first visit' : 'Confirmed before we start');
  $('cartPlan').innerHTML = q.visit
    ? `<div class="q-cart-plan"><div><b>Maintenance plan</b><br>${q.level.name}, ${q.plan.name.toLowerCase()}. Then ${money(q.visit)} per visit.<br><button type="button" class="q-link rm" data-rmplan>Remove plan</button></div><span class="q-cp">${money(q.visit)}<small>per visit</small></span></div>`
    : '';
}
/* ─────── slide navigation ─────── */
function go(i, rev) {
  at = Math.max(0, Math.min(steps.length - 1, i));
  const name = steps[at];
  if (name === 'extras') renderExtras();
  if (name === 'pkg') renderPkgs();
  if (name === 'freq') renderFreq();
  if (name === 'book') { $('cartUndo').hidden = true; renderEstimate(); $('fSend').textContent = sendLabel(); }
  document.querySelectorAll('.q-slide').forEach(s => { s.classList.toggle('on', s.dataset.step === name); s.classList.toggle('rev', !!rev); });
  $('qBar').style.transform = `scaleX(${Math.min(1, at / 6)})`;
  $('qCount').textContent = at < 7 ? `Question ${at + 1} of 7` : 'Done';
  $('qBack').hidden = at === 0 || at === 7;
  $('qHelp').hidden = at === 7;
  $('qHelpLead').textContent = at === 6 ? 'Questions before booking?' : 'Not sure which to pick?';
  const card = $('qCard').getBoundingClientRect();
  if (card.top < 60 || card.top > innerHeight * .5) window.scrollTo({ top: scrollY + card.top - 90, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const first = document.querySelector('.q-slide.on .q-h'); if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
  track('quote_step', { step: name });
}
const later = fn => setTimeout(fn, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260);

document.addEventListener('click', e => {
  const c = e.target.closest('[data-goto],[data-rm],[data-rmplan],[data-undo]');
  if (c && $('qCard').contains(c)) {
    if (c.dataset.goto) return go(steps.indexOf(c.dataset.goto), true);
    if (c.dataset.rm) {
      const x = P.extras.find(y => y.id === c.dataset.rm); S.extras.delete(x.id); lastRemoved = { type: 'x', id: x.id };
      $('cartUndo').innerHTML = `${x.svc || x.name} removed. <button type="button" class="q-link" data-undo>Undo</button>`;
    } else if (c.hasAttribute('data-rmplan')) {
      lastRemoved = { type: 'plan', plan: S.plan }; S.plan = 'once';
      $('cartUndo').innerHTML = `Maintenance plan removed. <button type="button" class="q-link" data-undo>Undo</button>`;
    } else if (c.hasAttribute('data-undo') && lastRemoved) {
      if (lastRemoved.type === 'x') S.extras.add(lastRemoved.id); else S.plan = lastRemoved.plan;
      lastRemoved = null; $('cartUndo').hidden = true; renderEstimate(); return;
    }
    $('cartUndo').hidden = false; renderEstimate(); track('quote_cart_remove'); return;
  }
  const t = e.target.closest('[data-k],[data-x],[data-pkg],[data-plan],[data-level],[data-next]');
  if (!t || !$('qCard').contains(t)) return;
  if (t.dataset.k) {
    S[t.dataset.k] = t.dataset.v;
    t.parentElement.querySelectorAll('[role=radio]').forEach(b => b.setAttribute('aria-checked', b === t));
    if (!S.pkgPicked) S.pkg = null;
    later(() => go(at + 1));
  } else if (t.dataset.x) {
    S.extras.has(t.dataset.x) ? S.extras.delete(t.dataset.x) : S.extras.add(t.dataset.x);
    t.setAttribute('aria-pressed', S.extras.has(t.dataset.x));
  } else if (t.dataset.pkg) {
    S.pkg = t.dataset.pkg; S.pkgPicked = true; renderPkgs();
  } else if (t.dataset.plan) {
    S.plan = t.dataset.plan; renderFreq();
    if (S.plan === 'once') later(() => go(at + 1));
  } else if (t.dataset.level) {
    S.level = t.dataset.level; renderFreq();
  } else if (t.hasAttribute('data-next')) {
    if (steps[at] === 'pkg' && !S.pkg) S.pkg = recommend();
    go(at + 1);
  }
});
$('qBack').addEventListener('click', () => go(at - 1, true));
$('moreSvc').addEventListener('click', () => { $('sSpec').hidden = false; $('moreSvc').hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && at > 0 && at < 7) go(at - 1, true); });

/* ─────── submit to Formspree ─────── */
function summaryText(q) {
  const v = P.vehicles[vIdx()];
  return [
    `Estimate: ${q.total == null ? 'Custom quote' : (q.from ? 'from ' : '') + money(q.total)}`,
    `Package: ${q.p.name}`,
    `Vehicle size: ${v.name}`,
    `Interior: ${P.interior.find(x => x.id === S.int).name}`,
    `Exterior: ${P.exterior.find(x => x.id === S.ext).name}`,
    `Extras: ${q.extras.length ? q.extras.map(x => x.name).join(', ') : 'None'}`,
    `Schedule: ${q.visit ? `${q.plan.name}, ${q.level.name}, ${money(q.visit)}/visit after the first detail` : 'One time'}`
  ].join('\n');
}
function quoteLink() {
  const u = new URLSearchParams({ v: S.veh, i: S.int, e: S.ext, p: S.pkg || recommend(), f: S.plan, l: S.level });
  if (S.extras.size) u.set('x', [...S.extras].join('.'));
  return location.origin + location.pathname + '?' + u;
}
const sendLabel = () => (quote().total == null ? 'Send quote request' : 'Send booking request');
$('qForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, err = $('fErr'), btn = $('fSend');
  const miss = ['fName', 'fPhone', 'fCar', 'fTown'].find(id => !$(id).value.trim());
  if (miss) { err.textContent = 'Please add your name, phone, vehicle and town.'; $(miss).focus(); return; }
  const unchecked = ['fMatch', 'fAgree'].find(id => !$(id).checked);
  if (unchecked) { err.textContent = 'Please check both boxes so we know you\'ve read how pricing works.'; $(unchecked).focus(); return; }
  err.textContent = ''; btn.disabled = true; btn.textContent = 'Sending...';
  const q = quote(), fd = new FormData(f), v = P.vehicles[vIdx()];
  const est = q.total == null ? 'Custom quote' : (q.from ? 'from ' : '') + money(q.total);
  const first = $('fName').value.trim().split(' ')[0];
  fd.append('_subject', `New booking: ${$('fName').value.trim()}, ${q.p.name}, ${est}`);
  fd.append('service', q.p.name);
  fd.append('estimate', est);
  fd.append('vehicle_size', v.name);
  fd.append('condition', `Inside ${P.interior.find(x => x.id === S.int).name.toLowerCase()}, outside ${P.exterior.find(x => x.id === S.ext).name.toLowerCase()}`);
  fd.append('add_ons', q.extras.length ? q.extras.map(x => `${x.svc} (+${money(x.from)})`).join(', ') : 'None');
  fd.append('schedule', q.visit ? `${q.plan.name}, ${q.level.name}, ${money(q.visit)} per visit after the first detail` : 'One time');
  fd.append('quote_summary', summaryText(q));
  fd.append('quote_link', quoteLink());
  try {
    const r = await fetch(f.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    track('generate_lead', { form_name: 'quote_request', form_source: 'pricing_quote_builder', service: q.p.name, value: q.total || 0, currency: 'USD' });
    $('doneName').textContent = ', ' + first;
    const body = `Hi Simon, it's ${first}. I just sent a booking request for my ${$('fCar').value.trim()}. Here are some photos:`;
    $('doneText').href = 'sms:' + P.phone + (/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?') + 'body=' + encodeURIComponent(body);
    go(7);
  } catch (_) {
    err.innerHTML = 'Your request didn\'t go through. Check your connection and try again, or call or text <a href="tel:+18565380407">(856) 538-0407</a>.';
    btn.disabled = false; btn.textContent = sendLabel();
  }
});
$('doneAgain').addEventListener('click', () => { Object.assign(S, { veh: null, int: null, ext: null, pkg: null, pkgPicked: false, plan: 'once', level: 'std' }); S.extras.clear(); $('qForm').reset(); $('fSend').disabled = false; init(); go(0, true); });

/* ─────── start (supports prebuilt links like ?v=suv&i=avg&e=avg&p=signature) ─────── */
function init() {
  tiles($('sVeh'), P.vehicles, 'veh', false);
  tiles($('sInt'), P.interior, 'int', true);
  tiles($('sExt'), P.exterior, 'ext', true);
}
const q0 = new URLSearchParams(location.search);
if (P.vehicles.some(x => x.id === q0.get('v'))) S.veh = q0.get('v');
if (P.interior.some(x => x.id === q0.get('i'))) S.int = q0.get('i');
if (P.exterior.some(x => x.id === q0.get('e'))) S.ext = q0.get('e');
if (pkgOf(q0.get('p'))) { S.pkg = q0.get('p'); S.pkgPicked = true; }
(q0.get('x') || '').split('.').forEach(x => { if (P.extras.some(y => y.id === x)) S.extras.add(x); });
if (P.plans.some(x => x.id === q0.get('f'))) S.plan = q0.get('f');
if (P.levels.some(x => x.id === q0.get('l'))) S.level = q0.get('l');
init();
const start = S.veh && S.int && S.ext ? 6 : 0;
at = start;
document.querySelectorAll('.q-slide').forEach(s => s.classList.toggle('on', s.dataset.step === steps[start]));
if (start) { renderEstimate(); $('fSend').textContent = sendLabel(); }
$('qBar').style.transform = `scaleX(${start / 6})`; $('qCount').textContent = `Question ${start + 1} of 7`; $('qBack').hidden = !start;
}
