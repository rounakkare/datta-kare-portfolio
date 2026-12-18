/* Datta Kare Associates, home page behaviour.
   Content lives in the data blocks below: projects, SLIDES (hero photos) and CATEGORIES (portfolio).
   PROJECTS: add each one to its category as P('folder', 'Name', 'drawing kind', photos, 'details').
   Photos go in assets/projects/<folder>/ as 1.jpg, 2.jpg ... up to 5.jpg; set photos to match.
   With photos 0 the project shows its line drawing. Details are optional ('' for none).
   Drawing kinds: tower, stepped, school, market, health, civic, bridge, frame.
   Leave a field as '' when it is not known; the page hides it. */
(function () {
'use strict';

var AUTOPLAY_SECONDS = 6;

/* ---------- drawings (640 x 520 elevation sheets) ---------- */
var BODY = {
 tower: '<rect class="f" x="210" y="80" width="220" height="390"/><path d="M210 119H430M210 158H430M210 197H430M210 236H430M210 275H430M210 314H430M210 353H430M210 392H430M210 431H430"/><path d="M265 80V470M320 80V470M375 80V470"/><path style="stroke-width:2.2" d="M198 119H442M198 197H442M198 275H442M198 353H442M198 431H442"/><rect class="f" x="120" y="410" width="400" height="60"/><path d="M177 410V470M234 410V470M291 410V470M349 410V470M406 410V470M463 410V470"/><rect class="f" x="430" y="300" width="110" height="110"/><path d="M430 334H540M430 368H540M430 402H540"/><path d="M320 80V34M306 50H334M311 64H329"/>',
 stepped: '<rect class="f" x="150" y="360" width="340" height="110"/><path d="M150 397H490M150 434H490"/><path d="M192 360V470M235 360V470M278 360V470M320 360V470M362 360V470M405 360V470M448 360V470"/><rect class="f" x="200" y="250" width="240" height="110"/><path d="M200 287H440M200 324H440"/><path d="M240 250V360M280 250V360M320 250V360M360 250V360M400 250V360"/><rect class="f" x="250" y="150" width="140" height="100"/><path d="M250 183H390M250 216H390"/><path d="M285 150V250M320 150V250M355 150V250"/><path d="M240 150H400M320 150V104M308 118H332"/><path style="stroke-width:2.2" d="M120 360H520"/>',
 school: '<rect class="f" x="90" y="340" width="460" height="130"/><path class="f" d="M80 340L320 250L560 340Z"/><path d="M90 400H550"/><path d="M141 340V470M192 340V470M243 340V470M294 340V470M346 340V470M397 340V470M448 340V470M499 340V470"/><rect class="f" x="290" y="400" width="60" height="70"/><path d="M320 400V470"/><path d="M320 250V196M320 200l30 10-30 10"/>',
 market: '<path class="f" d="M90 470V340l60-70 60 70 60-70 60 70 60-70 60 70 60-70 60 70V470Z"/><path d="M90 340H570M90 400H570"/><path d="M150 340V470M210 340V470M270 340V470M330 340V470M390 340V470M450 340V470M510 340V470"/><rect x="110" y="425" width="40" height="45"/><rect x="170" y="425" width="40" height="45"/><rect x="230" y="425" width="40" height="45"/><rect x="290" y="425" width="40" height="45"/><rect x="350" y="425" width="40" height="45"/><rect x="410" y="425" width="40" height="45"/><rect x="470" y="425" width="40" height="45"/><rect x="530" y="425" width="40" height="45"/>',
 health: '<rect class="f" x="90" y="360" width="460" height="110"/><rect class="f" x="230" y="250" width="180" height="110"/><path d="M90 415H550"/><path d="M141 360V470M192 360V470M243 360V470M294 360V470M346 360V470M397 360V470M448 360V470M499 360V470"/><path style="stroke-width:3" d="M310 270v58M290 296h40"/><path d="M240 300H400M240 330H400"/><rect class="f" x="270" y="420" width="100" height="50"/><path style="stroke-width:2.2" d="M270 420h100"/><path style="stroke-opacity:.4" d="M250 360V470M390 360V470"/>',
 civic: '<path class="f" d="M120 300L320 220L520 300Z"/><rect class="f" x="120" y="300" width="400" height="22"/><rect x="142" y="322" width="16" height="118"/><rect x="202" y="322" width="16" height="118"/><rect x="262" y="322" width="16" height="118"/><rect x="322" y="322" width="16" height="118"/><rect x="382" y="322" width="16" height="118"/><rect x="442" y="322" width="16" height="118"/><rect x="502" y="322" width="16" height="118"/><rect class="f" x="100" y="440" width="440" height="15"/><rect class="f" x="80" y="455" width="480" height="15"/><rect class="f" x="40" y="350" width="60" height="120"/><rect class="f" x="540" y="350" width="60" height="120"/><path d="M40 400H100M540 400H600"/><path d="M320 220V176M320 180l24 8-24 8"/>',
 bridge: '<path d="M40 330H600M40 352H600"/><path d="M60 470Q150 350 240 470M240 470Q330 350 420 470M420 470Q510 350 600 470"/><path d="M60 352V470M240 352V470M420 352V470M600 352V470"/><path d="M70 330V352M110 330V352M150 330V352M190 330V352M230 330V352M270 330V352M310 330V352M350 330V352M390 330V352M430 330V352M470 330V352M510 330V352M550 330V352M590 330V352"/><path d="M40 330V300M600 330V300M40 300H100M600 300H540"/>',
 frame: '<path d="M150 150V470M270 150V470M390 150V470M510 150V470"/><path d="M130 150H530M130 250H530M130 350H530M130 450H530"/><path style="stroke-opacity:.45" d="M150 450L270 350M270 450L390 350"/>'
};
/* the extent of each building, for its dimension line */
var SPAN = { tower: [120, 540], stepped: [150, 490], school: [90, 550], market: [90, 570], health: [90, 550], civic: [40, 600], bridge: [60, 600], frame: [150, 510] };

var HATCH = (function () { var d = ''; for (var x = 8; x <= 638; x += 14) d += 'M' + x + ' 470l-9 13'; return d; })();

function drawing(kind) {
  var s = SPAN[kind];
  return '<svg class="dwg" viewBox="0 0 640 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">' +
    BODY[kind] +
    '<path class="g" d="M0 470H640"/><path class="h" d="' + HATCH + '"/>' +
    '<text x="14" y="462">±0.00</text>' +
    '<path class="dim" d="M' + s[0] + ' 500H' + s[1] + 'M' + s[0] + ' 494v12M' + s[1] + ' 494v12"/>' +
    '</svg>';
}
/* prepare every stroke so it can draw in */
function primeStrokes(root) {
  var k = 0;
  root.querySelectorAll('path:not(.h),rect').forEach(function (el) {
    el.setAttribute('pathLength', '1');
    el.classList.add('ln');
    el.style.setProperty('--k', Math.min(k++, 24));
  });
}

/* ---------- content ---------- */
/* P(folder, name, drawing kind, photo count, details) */
var P = function (folder, name, kind, photos, note) {
  return { folder: folder, name: name, kind: kind || 'frame', photos: photos || 0, note: note || '' };
};

var WAREHOUSE = P('industrial-warehouse', 'Industrial Warehouse, Verna', 'frame', 3,
  'A 22,500 sq.m built-up industrial warehouse, with truck loading docks along its length and glazed office blocks at the front.');
var SAPANA = P('sapana-landmark', 'Sapana Landmark', 'tower', 2,
  'A residential and commercial development for Nanu Estates: shops and offices on the lower floors, with apartments above.');

/* HERO SLIDES: [project, photo number, label, value] */
var SLIDES = [
 [WAREHOUSE, 1, 'Built-Up Area', '22,500 sq.m'],
 [SAPANA, 1, 'Type', 'Residential & Commercial'],
 [WAREHOUSE, 2, 'Built-Up Area', '22,500 sq.m'],
 [SAPANA, 2, 'Type', 'Residential & Commercial']
];

var CATEGORIES = [
{ label: 'Residential', title: 'Residential Projects', projects: [
  SAPANA
] },
{ label: 'Commercial & Industrial', title: 'Commercial & Industrial Projects', projects: [
  WAREHOUSE
] },
{ label: 'Institutional & Public', title: 'Institutional & Public Buildings', projects: [
  P('govt-high-school-bethoda', 'Government High School, Bethoda', 'school', 1, 'Award for Outstanding Concrete Structure, ICI-Goa and UltraTech.')
] },
{ label: 'Healthcare', title: 'Healthcare Projects', projects: [
  P('phc-shiroda', 'Primary Health Centre, Shiroda', 'health', 1, 'Award for Outstanding Concrete Structure, ICI-Goa and UltraTech.')
] },
{ label: 'Infrastructure & Urban', title: 'Infrastructure & Urban Development', projects: [
] }
];

var MAX_PHOTOS = 5;
function photoSrc(p, n) { return 'assets/projects/' + p.folder + '/' + n + '.jpg'; }
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- mobile menu ---------- */
(function () {
  var root = document.documentElement, btn = document.querySelector('.menu-b'), menu = $('menu');
  function set(open) {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) { menu.removeAttribute('inert'); setTimeout(function () { menu.querySelector('a').focus({ preventScroll: true }); }, 60); }
    else menu.setAttribute('inert', '');
  }
  btn.addEventListener('click', function () { set(!root.classList.contains('menu-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();

/* ---------- hero drawing sheet ---------- */
(function () {
  var sheet = document.querySelector('.sheet'), host = $('hero-slides'), bar = $('hero-bar');
  var i = 0, userPaused = reduced.matches, hover = false, focus = false, offscreen = false;

  var slides = SLIDES.map(function (s, k) {
    var d = document.createElement('div');
    d.className = 'slide';
    d.setAttribute('role', 'group');
    d.setAttribute('aria-roledescription', 'slide');
    d.setAttribute('aria-label', (k + 1) + ' of ' + SLIDES.length + ': ' + s[0].name);
    d.innerHTML = '<img src="' + photoSrc(s[0], s[1]) + '" alt="' + esc(s[0].name) + '"' + (k ? ' loading="lazy"' : '') + ' decoding="async">';
    host.appendChild(d);
    return d;
  });
  $('hero-total').textContent = String(SLIDES.length).padStart(2, '0');

  function paint() {
    var s = SLIDES[i];
    slides.forEach(function (el, k) {
      var on = k === i;
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-hidden', String(!on));
      if (!on) el.classList.remove('is-drawn');
    });
    $('hero-num').textContent = String(i + 1).padStart(2, '0');
    $('hero-name').textContent = s[0].name;
    $('hero-k').textContent = s[2];
    $('hero-v').textContent = s[3];
    /* restart the timer bar */
    bar.classList.remove('run'); void bar.offsetWidth;
    if (!reduced.matches) bar.classList.add('run');
    sync();
  }
  function sync() {
    var stop = userPaused || hover || focus || offscreen || document.hidden;
    bar.style.animationPlayState = stop ? 'paused' : 'running';
    sheet.classList.toggle('is-paused', userPaused);
    $('hero-pause').setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
  }
  function go(k) { i = (k + SLIDES.length) % SLIDES.length; paint(); }

  bar.style.setProperty('--dur', AUTOPLAY_SECONDS + 's');
  bar.addEventListener('animationend', function () { go(i + 1); });
  $('hero-prev').addEventListener('click', function () { go(i - 1); });
  $('hero-next').addEventListener('click', function () { go(i + 1); });
  $('hero-pause').addEventListener('click', function () { userPaused = !userPaused; sync(); });
  $('hero-open').addEventListener('click', function () { openGallery(SLIDES[i][0], this); });
  sheet.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; sync(); } });
  sheet.addEventListener('pointerleave', function () { hover = false; sync(); });
  sheet.addEventListener('focusin', function () { focus = true; sync(); });
  sheet.addEventListener('focusout', function () { focus = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { offscreen = !en[0].isIntersecting; sync(); }).observe(sheet);
  }
  /* swipe on touch screens */
  var x0 = null, y0 = null;
  host.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  host.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
  }, { passive: true });

  paint();
})();

/* ---------- portfolio ---------- */

(function () {
  var sel = 0, list = $('cat-list'), panel = $('pf-panel'), cards = $('cards');

  CATEGORIES.forEach(function (c, k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'catb';
    b.setAttribute('aria-controls', 'pf-panel');
    var n = c.projects.length;
    b.innerHTML = '<span>' + esc(c.label) + '</span>' + (n ? '<span class="n" aria-label="' + n + ' projects">' + String(n).padStart(2, '0') + '</span>' : '');
    b.addEventListener('click', function () {
      if (sel === k) return;
      sel = k; paint(true);
      if (b.scrollIntoView && list.scrollWidth > list.clientWidth) b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
    });
    list.appendChild(b);
  });

  function paint(animate) {
    var cat = CATEGORIES[sel];
    Array.prototype.forEach.call(list.children, function (b, k) { b.setAttribute('aria-pressed', String(k === sel)); });
    $('cat-title').textContent = cat.title;
    if (!cat.projects.length) {
      cards.innerHTML = '<li class="cards__empty">Projects will be added here soon.</li>';
      if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
      return;
    }
    cards.innerHTML = cat.projects.map(function (p, i) {
      var n = Math.min(p.photos || 0, MAX_PHOTOS);
      return '<li><button type="button" class="card' + (n ? ' card--img' : '') + '" data-i="' + i + '" aria-haspopup="dialog">' +
        '<span class="card__media">' + (n ? '<img src="' + photoSrc(p, 1) + '" alt="" loading="lazy" decoding="async">' : drawing(p.kind)) + '</span>' +
        '<span class="card__t">' + esc(p.name) + '</span>' +
        (n > 1 ? '<span class="card__m"><span class="card__c mono">' + n + ' photos</span></span>' : '') +
        '</button></li>';
    }).join('');
    if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
  }

  cards.addEventListener('click', function (e) {
    var b = e.target.closest('.card');
    if (b) openGallery(CATEGORIES[sel].projects[+b.dataset.i], b);
  });
  paint(false);
})();

/* ---------- project gallery ---------- */
var openGallery = (function () {
  var dlg = $('gal'), track = $('gal-track'), dots = $('gal-dots'), prev = $('gal-prev'), next = $('gal-next');
  var count = 0, cur = 0, opener = null, raf = 0;

  function go(i, smooth) {
    i = Math.max(0, Math.min(count - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: smooth && !reduced.matches ? 'smooth' : 'auto' });
    sync(i);
  }
  function sync(i) {
    cur = i;
    $('gal-n').textContent = (i + 1) + ' / ' + count;
    prev.disabled = i === 0;
    next.disabled = i === count - 1;
    Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', String(k === i)); });
    Array.prototype.forEach.call(track.children, function (s, k) { s.setAttribute('aria-hidden', String(k !== i)); });
  }
  track.addEventListener('scroll', function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur) sync(i);
    });
  }, { passive: true });
  prev.addEventListener('click', function () { go(cur - 1, true); });
  next.addEventListener('click', function () { go(cur + 1, true); });
  dots.addEventListener('click', function (e) { var d = e.target.closest('button'); if (d) go(+d.dataset.i, true); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
  });
  $('gal-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () {
    document.documentElement.classList.remove('lock');
    if (opener) opener.focus();
  });
  window.addEventListener('resize', function () { if (dlg.open) go(cur, false); });

  return function (p, from) {
    opener = from;
    count = Math.max(1, Math.min(p.photos || 0, MAX_PHOTOS));
    $('gal-t').textContent = p.name;
    $('gal-note').textContent = p.note || '';
    track.innerHTML = p.photos
      ? Array.apply(null, Array(count)).map(function (_, k) {
          return '<figure class="gal__s"><img src="' + photoSrc(p, k + 1) + '" alt="' + esc(p.name) + ' — image ' + (k + 1) + ' of ' + count + '"' + (k ? ' loading="lazy"' : '') + ' decoding="async"></figure>';
        }).join('')
      : '<figure class="gal__s gal__s--dwg">' + drawing(p.kind) + '<figcaption>Photographs of this project will be added soon.</figcaption></figure>';
    dots.innerHTML = count > 1 ? Array.apply(null, Array(count)).map(function (_, k) {
      return '<button type="button" data-i="' + k + '" aria-label="Image ' + (k + 1) + '"></button>';
    }).join('') : '';
    dlg.classList.toggle('gal--one', count < 2);
    document.documentElement.classList.add('lock');
    dlg.showModal();
    go(0, false);
    track.focus({ preventScroll: true });
  };
})();

/* ---------- Contact panel ---------- */
(function () {
  var dlg = document.getElementById('ct');
  if (!dlg || !dlg.showModal) return;
  var opener = null;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-contact]');
    if (!a) return;
    e.preventDefault();
    opener = a;
    document.documentElement.classList.add('lock');
    dlg.showModal();
  });
  document.getElementById('ct-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) {
    if (e.target !== dlg) return;
    var r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
  });
  dlg.addEventListener('close', function () {
    document.documentElement.classList.remove('lock');
    if (opener && opener.offsetParent) opener.focus({ preventScroll: true });
  });
})();
})();
