/* Datta Kare Associates, home page behaviour.
   Content lives in the data blocks below: SLIDES (hero sheet) and CATEGORIES (portfolio).
   Drawing kinds: tower, stepped, school, market, health, civic, bridge, frame.
   Leave a field as '' when it is not known; the page shows a dash or hides it.
   Rows whose name starts with "[" are treated as placeholders and not shown. */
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
/* HERO SLIDES: [project, place, client, year, drawing kind] */
var SLIDES = [
 ['CD Picasso', 'Margao', 'Commonwealth Developers', '2024', 'tower'],
 ['Govt. High School', 'Bethoda, Ponda', 'GSIDC', '2014', 'school'],
 ['Vasco Fish Market', 'Vasco', 'GSUDA', '2022', 'market'],
 ['Primary Health Centre', 'Shiroda', 'GSIDC', '2016', 'health'],
 ['Sapana City', 'Margao', 'Nanu Estates', '2016', 'stepped'],
 ['CD Signature', 'Margao', 'Commonwealth Developers', '2016', 'tower'],
 ['CD Diva', 'Margao', '', '', 'stepped'],
 ['Primary Health Centre', 'Bicholim', 'GSIDC', '2009–13', 'health'],
 ['Canacona Municipality', 'Canacona', '', '', 'civic']
];

var P = function (name, meta, brief) { return { name: name, meta: meta, brief: brief }; };
var T = function (name, place, kind) { return { name: name, place: place, kind: kind }; };
var CATEGORIES = [
{ label: 'Residential', title: 'Residential projects',
  text: 'Apartments, housing and residential developments where structure and layout are resolved together, so buildings are economical to build and age well.',
  tiles: [T('CD Picasso','Margao, Goa','tower'), T('CD Signature','Margao, Goa','tower'), T('Sapana City','Margao, Goa','stepped')],
  projects: [
   P('CD Picasso','Margao · 2024 · Commonwealth Developers','Structural and architectural design, completed in 2024.'),
   P('CD Signature','Margao · 2016 · Commonwealth Developers','Structural design, completed in 2016.'),
   P('CD Diva','Margao','[ADD PROJECT DETAILS]'),
   P('Sapana City','Margao · 2016 · Nanu Estates','Structural design, completed in 2016.') ] },
{ label: 'Commercial & Industrial', title: 'Commercial & industrial projects',
  text: 'Commercial buildings, industrial facilities and business premises engineered for efficient spans, flexible layouts and steady construction progress.',
  tiles: [T('IT Building','Verna, Goa','tower'), T('Factory Building','Ratnagiri','market'), T('Prefab Substation Room','Steel and PUF panel','school')],
  projects: [
   P('IT Building, Verna','Verna · 2014 · Panandiker Research Development','Structural design for a vertical expansion and remodelling of an existing IT building.'),
   P('Factory building','Ratnagiri · 2022 · Aquafoods','Project consultancy for an industrial factory building.'),
   P('Prefabricated substation room','10 m x 10 m footprint','Steel truss and PUF panel building designed to a tender scope of work.') ] },
{ label: 'Institutional & Public', title: 'Institutional & public buildings',
  text: 'Schools, administrative buildings and community facilities for government bodies, built to last and to budget. Several have earned recognition for concrete quality.',
  tiles: [T('Govt. High School','Bethoda, Ponda','school'), T('Ponda Sports Complex','Ponda, Goa','civic'), T('Community Hall','Karai, Shiroda','school')],
  projects: [
   P('Govt. High School, Bethoda','Ponda · 2014 · GSIDC','About 4,663 m² reconstruction. Structural, architectural and project management. Recognised by ICI-Goa and UltraTech for outstanding concrete structure.'),
   P('Ponda Sports Complex','Ponda · 2009 · IVRCL','About 1,998 m². Structural, architectural and project management consultancy.'),
   P('Guest house, Goa Shipyard Ltd','Vasco · 2017 to 2018 · GSL','About 1,581 m² guest house for visiting foreign specialists and training providers.'),
   P('Canacona Municipality','Canacona','[ADD PROJECT DETAILS]'),
   P('Sanjay School for Special Education','Curchorem · In progress','Under construction, about 55% complete, planned for February 2027.'),
   P('Community Hall at Karai','Shiroda · In progress','About 80% complete, planned for October 2026.'),
   P('Bogmalo Panchayat','Bogmalo · In progress','Reconstruction, about 75% complete, planned for November 2026.'),
   P('Guirdolim Panchayat','Guirdolim · In progress','At foundation stage, planned for December 2027.') ] },
{ label: 'Healthcare', title: 'Healthcare projects',
  text: 'Health centres, hospitals and healthcare facilities planned around patient flow, services and long service life. Several have earned recognition for concrete quality.',
  tiles: [T('Primary Health Centre','Shiroda, Goa','health'), T('Primary Health Centre','Bicholim, Goa','health'), T('AYUSH Hospital','Margao, Goa','health')],
  projects: [
   P('Primary Health Centre, Shiroda','Shiroda · 2016 · GSIDC','About 3,480 m². Structural, architectural and project management. Recognised by ICI-Goa and UltraTech for outstanding concrete structure.'),
   P('Primary Health Centre, Bicholim','Bicholim · 2009 to 2013 · GSIDC','About 3,521 m² health centre, with us as project consultant.'),
   P('Primary Health Centre, Navelim','Navelim · 2015 to 2017 · GSIDC','About 1,165 m² health centre, with us as project consultant.'),
   P('AYUSH Hospital, 50 beds','Margao · GSIDC','Structural, architectural and project management consultancy.') ] },
{ label: 'Infrastructure & Urban', title: 'Infrastructure & urban development',
  text: 'Public markets, bridges, land development, planning and related projects where load paths, durability and public use matter most.',
  tiles: [T('Vasco Fish Market','Vasco, Goa','market'), T('Municipal Market Complex','Quepem, Goa','market'), T('Truss Bridge','Goa WRD','bridge')],
  projects: [
   P('Vasco Fish Market','Vasco · 2022 · GSUDA','About 2,119 m². Structural, architectural and project management consultancy.'),
   P('Municipal Market Complex','Quepem · 2019 to 2020 · GSUDA','About 3,812 m² market complex for the Goa State Urban Development Agency.'),
   P('Canacona Fish Market','Canacona · GSUDA area','Newer fish market project where we serve as project consultant.'),
   P('Truss bridge for WRD Goa','2010 · Water Resources Department','Structural design of a steel truss bridge.'),
   P('[ADD LAND DEVELOPMENT OR PLANNING PROJECT]','[Location · Year · Client]','[Short description]') ] }
];

var $ = function (id) { return document.getElementById(id); };
var isPlaceholder = function (s) { return !s || s.charAt(0) === '['; };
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
    d.className = 'slide draw';
    d.setAttribute('role', 'group');
    d.setAttribute('aria-roledescription', 'slide');
    d.setAttribute('aria-label', (k + 1) + ' of ' + SLIDES.length + ': ' + s[0] + ', ' + s[1]);
    d.innerHTML = drawing(s[4]);
    primeStrokes(d);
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
    /* restart the line drawing on the new slide */
    requestAnimationFrame(function () { requestAnimationFrame(function () { slides[i].classList.add('is-drawn'); }); });
    $('hero-num').textContent = String(i + 1).padStart(2, '0');
    $('hero-name').textContent = s[0];
    $('hero-place').textContent = s[1];
    $('hero-client').textContent = s[2];
    $('hero-year').textContent = s[3];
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
  var sel = 0, list = $('cat-list'), panel = $('pf-panel');

  CATEGORIES.forEach(function (c, k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'catb';
    b.setAttribute('aria-controls', 'pf-panel');
    var n = c.projects.filter(function (p) { return !isPlaceholder(p.name); }).length;
    b.innerHTML = '<span>' + esc(c.label) + '</span><span class="n" aria-label="' + n + ' projects">' + String(n).padStart(2, '0') + '</span>';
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
    $('cat-text').textContent = cat.text;
    $('tiles').innerHTML = cat.tiles.map(function (t) {
      return '<div class="tile">' +
        '<span class="tile__t">' + esc(t.name) + '</span>' + drawing(t.kind) +
        '<span class="tile__p">' + esc(t.place) + '</span></div>';
    }).join('');
    $('more-list').innerHTML = cat.projects.filter(function (p) { return !isPlaceholder(p.name); }).map(function (p) {
      return '<li class="prow"><div><h4>' + esc(p.name) + '</h4>' +
        (isPlaceholder(p.meta) ? '' : '<div class="m">' + esc(p.meta) + '</div>') + '</div>' +
        '<p>' + (isPlaceholder(p.brief) ? '' : esc(p.brief)) + '</p></li>';
    }).join('');
    if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
  }
  paint(false);
})();
})();
