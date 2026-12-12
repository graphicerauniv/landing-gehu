/* Graphic Era Hill University — admissions landing page.
   Everything interactive on index.html lives here: header, hero campus switcher, campus tabs,
   programme finder, videos, photo viewer and the Google tags.
   The application form itself is Meritto's, embedded in the hero card (#apply).
   Programme data comes from assets/js/programs-data.js.
   The page loads the minified copy, assets/js/main.min.js. After editing this file, rebuild it:
     npx terser assets/js/main.js -c -m -o assets/js/main.min.js
   and change the ?v= tag on its <script> in index.html so browsers fetch the new copy. */
(function () {
  'use strict';

  var SITE = Object.assign({ gtagIds: [], gtmIds: [] }, window.SITE || {});
  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PROGRAMS = window.GEHU_PROGRAMS || [];
  var CAMPUSES = ['Dehradun', 'Bhimtal', 'Haldwani'];
  var CAMPUS_COLOR = { Dehradun: 'var(--c-ddn)', Bhimtal: 'var(--c-btl)', Haldwani: 'var(--c-hld)' };
  var F = { q: '', level: 'all', campus: 'all', stream: 'all' }; // programme finder filters
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  var smooth = reduceMotion ? 'auto' : 'smooth';
  var whenIdle = function (fn, timeout) {
    if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: timeout || 2000 }); else setTimeout(fn, 1);
  };

  /* ---------- Dialog fallback for very old browsers ---------- */
  $$('dialog').forEach(function (d) {
    if (typeof d.showModal !== 'function') {
      d.showModal = function () { d.setAttribute('open', ''); };
      d.close = function () { d.removeAttribute('open'); d.dispatchEvent(new Event('close')); };
    }
  });

  /* ============================================================
     Header: solid on scroll, progress bar, active link, mobile menu
     ============================================================ */
  var head = $('#top-nav');
  var progress = $('.progress');
  var toTop = $('#toTop');
  var mbar = $('#mbar');
  var applyBox = $('#apply');
  var applyInView = true;
  var footInView = false;
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY;
      head.classList.toggle('scrolled', y > 30);
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      toTop.classList.toggle('on', y > 900);
      mbar.classList.toggle('on', y > 480 && !applyInView && !footInView);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: smooth }); });

  new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.target === applyBox) applyInView = e.isIntersecting; else footInView = e.isIntersecting;
    });
    onScroll();
  }).observe(applyBox);
  (function () {
    var io = new IntersectionObserver(function (entries) { footInView = entries[0].isIntersecting; onScroll(); });
    io.observe($('.foot'));
  })();

  var burger = $('.burger');
  var menu = $('#menu');
  menu.inert = true;
  function setMenu(open) {
    doc.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    menu.inert = !open;
    if (open) { var a = $('a', menu); if (a) a.focus({ preventScroll: true }); }
  }
  burger.addEventListener('click', function () { setMenu(!doc.body.classList.contains('menu-open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && doc.body.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
  });
  window.matchMedia('(min-width:1140px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  var navLinks = $$('.nav-links a');
  var linkFor = {};
  navLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
  var sectionIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (l) { l.classList.remove('on'); });
      var l = linkFor[e.target.id];
      if (l) l.classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(function (s) { sectionIO.observe(s); });

  /* ============================================================
     Scroll reveal + number count-up
     ============================================================ */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  $$('.rv').forEach(function (el) { revealIO.observe(el); });

  var numFmt = null; // built on first use: making an Indian-locale formatter is slow, so make it once
  function fmt(n, dec) {
    if (dec) return n.toFixed(dec);
    n = Math.round(n);
    if (n === 0) return '0';
    if (!numFmt) numFmt = window.Intl ? new Intl.NumberFormat('en-IN') : { format: function (x) { return x.toLocaleString('en-IN'); } };
    return numFmt.format(n);
  }
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var start = performance.now();
    var dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - start) / dur);
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)), dec);
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }
  if (!reduceMotion) {
    // numbers below the fold start at 0 (read from the observer's first report, so no forced layout)
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var el = e.target;
        if (e.isIntersecting) { countIO.unobserve(el); countUp(el); return; }
        if (el.hasAttribute('data-cprimed')) return;
        el.setAttribute('data-cprimed', '');
        if (e.boundingClientRect.top > (e.rootBounds ? e.rootBounds.height : window.innerHeight)) el.textContent = fmt(0, parseInt(el.getAttribute('data-dec') || '0', 10));
      });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach(function (el) { countIO.observe(el); });
  }

  /* ============================================================
     Hero campus switcher: swaps the photo and rotates on its own until
     the visitor picks a campus
     ============================================================ */
  var hero = $('.hero');
  var heroImgs = $$('.hero-media img');
  var heroCap = $('#heroCap');
  var CAPTION = { Dehradun: 'GEHU Dehradun · Clement Town', Bhimtal: 'GEHU Bhimtal · Sattal Road', Haldwani: 'GEHU Haldwani · Bareilly Road' };
  var csBtns = $$('.cs');
  var ROTATE_MS = 7000;
  var currentCampus = 'Dehradun';
  var autoOn = !reduceMotion;
  var autoTimer = null;
  var heroVisible = true;

  function loadImg(img) {
    if (img.dataset.srcset) { img.srcset = img.dataset.srcset; img.removeAttribute('data-srcset'); }
    if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
  }
  function showCampus(name, byUser) {
    currentCampus = name;
    var target = heroImgs.filter(function (i) { return i.dataset.campus === name; })[0];
    if (target) {
      loadImg(target);
      var swap = function () {
        if (currentCampus !== name) return;
        heroImgs.forEach(function (img) { img.classList.toggle('on', img === target); });
        heroCap.textContent = CAPTION[name];
      };
      if (target.complete && target.naturalWidth) swap(); else target.addEventListener('load', swap, { once: true });
    }
    csBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.campus === name)); });
    if (byUser) stopAuto();
  }
  function tick() { showCampus(CAMPUSES[(CAMPUSES.indexOf(currentCampus) + 1) % CAMPUSES.length], false); }
  function runAuto() {
    clearInterval(autoTimer);
    if (!autoOn || !heroVisible || doc.hidden) { hero.classList.remove('auto'); return; }
    hero.style.setProperty('--dur', ROTATE_MS + 'ms');
    if (hero.classList.contains('auto')) { hero.classList.remove('auto'); void hero.offsetWidth; } // restart the progress bar animation
    hero.classList.add('auto');
    autoTimer = setInterval(tick, ROTATE_MS);
  }
  function stopAuto() { autoOn = false; clearInterval(autoTimer); hero.classList.remove('auto'); }
  csBtns.forEach(function (b) { b.addEventListener('click', function () { showCampus(b.dataset.campus, true); }); });
  var cswitch = $('.cswitch');
  ['pointerenter', 'focusin'].forEach(function (ev) { cswitch.addEventListener(ev, function () { clearInterval(autoTimer); hero.classList.remove('auto'); }); });
  ['pointerleave', 'focusout'].forEach(function (ev) { cswitch.addEventListener(ev, function () { if (autoOn) runAuto(); }); });
  new IntersectionObserver(function (entries) {
    var v = entries[0].isIntersecting;
    if (v !== heroVisible) { heroVisible = v; runAuto(); }
  }, { threshold: 0.25 }).observe(hero);
  doc.addEventListener('visibilitychange', runAuto);
  function preloadHero() { setTimeout(function () { whenIdle(function () { heroImgs.forEach(loadImg); }); }, 3000); }
  if (doc.readyState === 'complete') preloadHero(); else window.addEventListener('load', preloadHero);

  // Below the first screen: set up in a later task (see the end of the file)
  function initCampusesAndFinder() {
    /* ============================================================
       Campus tabs (keyboard: arrow keys, Home, End). They change only
       when the visitor picks a campus; there is no automatic rotation.
       ============================================================ */
    var tabs = $$('.ctab');
    var panels = tabs.map(function (t) { return doc.getElementById(t.getAttribute('aria-controls')); });

    function selectTab(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        if (on) { panels[j].classList.remove('show'); void panels[j].offsetWidth; panels[j].classList.add('show'); }
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(i); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % n;
        else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = n - 1;
        if (j !== null) { e.preventDefault(); selectTab(j, true); }
      });
    });

    // all three panels share the tallest height, so the page below doesn't jump as they change
    // (all three are shown together for a moment and measured in a single layout pass)
    var eqDone = false;
    function equalizePanels() {
      eqDone = true;
      var shown = panels.map(function (p) { return !p.hidden; });
      panels.forEach(function (p) { p.style.minHeight = ''; p.hidden = false; });
      var tallest = Math.max.apply(null, panels.map(function (p) { return p.offsetHeight; }));
      panels.forEach(function (p, i) { p.hidden = !shown[i]; p.style.minHeight = tallest + 'px'; });
    }
    var eqTimer = null, eqWidth = window.innerWidth;
    window.addEventListener('resize', function () {
      if (window.innerWidth === eqWidth) return; // phones fire resize when the address bar hides
      eqWidth = window.innerWidth;
      clearTimeout(eqTimer); eqTimer = setTimeout(equalizePanels, 150);
    }, { passive: true });
    // measured once the fonts are in (text sizes are final then), or earlier if the section comes
    // near or an in-page link is followed, so jumps further down the page land exactly
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { whenIdle(equalizePanels, 1000); }); else whenIdle(equalizePanels, 1000);
    new IntersectionObserver(function (entries, io) {
      if (entries[0].isIntersecting) { io.disconnect(); if (!eqDone) equalizePanels(); }
    }, { rootMargin: '100% 0px' }).observe($('#campuses'));
    doc.addEventListener('click', function (e) {
      if (!eqDone && e.target.closest && e.target.closest('a[href^="#"], [data-see]')) equalizePanels();
    }, true);

    // programme counts by campus (and by level where asked), worked out from the programme list
    $$('[data-pcount]').forEach(function (el) {
      var c = el.getAttribute('data-pcount');
      var lvl = el.getAttribute('data-level');
      el.textContent = PROGRAMS.filter(function (p) { return p.campuses.indexOf(c) > -1 && (!lvl || p.level === lvl); }).length;
    });
    // "See programmes" and the programme chips open the finder already filtered
    $$('[data-see]').forEach(function (b) {
      b.addEventListener('click', function () {
        setFinder({ campus: b.getAttribute('data-see'), q: (b.getAttribute('data-q') || '').toLowerCase(), level: 'all', stream: 'all' });
        $('#programmes').scrollIntoView({ behavior: smooth });
      });
    });

    /* ============================================================
       Programme finder: filter panel + paged cards (as in reg(2))
       2 rows per page: 3 cards across on desktop, 2 on tablets, 1 on phones
       ============================================================ */
    var track = $('#pfGrid');
    var carousel = $('#programCarousel');
    var countEl = $('#pfCount');
    var statusEl = $('#pfStatus');
    var barEl = $('#pfBar');
    var qEl = $('#pfQ');
    var clearBtn = $('#pfClear');
    var arrows = $$('.prog-arrow', carousel);
    var AUTO_MS = 5000;
    var progList = [], pages = 0, current = 0, size = pageSize();
    var autoTimer2 = null, hovering = false, focused = false, inView = false, holdUntil = 0;

    function pageSize() {
      return window.matchMedia('(min-width:1024px)').matches ? 6 : window.matchMedia('(min-width:768px)').matches ? 4 : 2;
    }
    function matches(p, skipLevel) {
      if (!skipLevel && F.level !== 'all' && p.level !== F.level) return false;
      if (F.campus !== 'all' && p.campuses.indexOf(F.campus) < 0) return false;
      if (F.stream !== 'all' && p.stream !== F.stream) return false;
      if (F.q) {
        var hay = [p.title, p.intro, p.about, p.stream, p.eligibility, p.bullets.join(' ')].join(' ').toLowerCase();
        return F.q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
      }
      return true;
    }
    function card(p) {
      var i = PROGRAMS.indexOf(p);
      var camps = p.campuses.length === 3 ? 'All 3 campuses' : p.campuses.join(' · ');
      return '<article class="prog-card">' +
        '<div class="prog-meta"><span class="tag">' + (p.level === 'Diploma' ? 'Diploma' : p.level) + '</span>' +
          '<span class="prog-camps">' + p.campuses.map(function (c) { return '<i style="--c:' + CAMPUS_COLOR[c] + '"></i>'; }).join('') + '<span>' + camps + '</span></span></div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="prog-dept">' + esc(p.stream) + '</p>' +
        '<ul class="prog-bullets">' + p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<div class="prog-desc" id="pd' + i + '" hidden><p>' + esc(p.about) + '</p><p><b>Eligibility:</b> ' + esc(p.eligibility) + '</p></div>' +
        '<div class="prog-actions"><button type="button" class="prog-more" aria-expanded="false" aria-controls="pd' + i + '">View details</button>' +
          '<button type="button" class="btn btn-navy" data-applyp="' + i + '">Apply<span class="sr-only"> for ' + esc(p.title) + '</span></button></div>' +
        '</article>';
    }
    function fitHeight() {
      var rail = track.firstElementChild;
      var page = rail && rail.children[current];
      if (page) track.style.height = page.offsetHeight + 'px';
    }
    function updateStatus() {
      var from = progList.length ? current * size + 1 : 0, to = Math.min((current + 1) * size, progList.length);
      countEl.innerHTML = 'Showing <b>' + from + '–' + to + '</b> of <b>' + progList.length + '</b> ' + (progList.length === 1 ? 'programme' : 'programmes') +
        (F.campus !== 'all' ? ' at <b>GEHU ' + F.campus + '</b>' : '');
      statusEl.innerHTML = pages ? 'Page <b>' + (current + 1) + '</b> of <b>' + pages + '</b>' : '';
      arrows.forEach(function (a) { a.disabled = pages < 2; });
    }
    function show() {
      var rail = track.firstElementChild;
      rail.style.transform = 'translateX(' + (-100 * current) + '%)';
      $$('.prog-page', rail).forEach(function (pg, i) { pg.inert = i !== current; });
      fitHeight();
      updateStatus();
    }
    // Only the page on screen is built straight away. The others are filled in when the
    // finder comes near the screen, and always before the carousel moves.
    var pagesFilled = true, finderNear = false;
    function pageCards(i) { return progList.slice(i * size, (i + 1) * size).map(card).join(''); }
    function fillPages() {
      if (pagesFilled) return;
      pagesFilled = true;
      $$('.prog-page', track.firstElementChild).forEach(function (pg, i) { if (!pg.firstChild) pg.innerHTML = pageCards(i); });
    }
    function render() {
      size = pageSize();
      progList = PROGRAMS.filter(function (p) { return matches(p); });
      pages = Math.ceil(progList.length / size);
      var html = '';
      for (var i = 0; i < pages; i++) {
        html += '<div class="prog-page" role="group" aria-roledescription="slide" aria-label="Page ' + (i + 1) + ' of ' + pages + '">' +
          (i === 0 ? pageCards(0) : '') + '</div>';
      }
      pagesFilled = pages < 2;
      track.innerHTML = '<div class="prog-rail">' + (html || '<div class="prog-page"><div class="pf-empty"><p>No programmes match these filters.</p><button type="button" class="btn btn-line btn-sm" data-reset style="margin-top:14px">Clear filters</button></div></div>') + '</div>';
      current = 0;
      show();
      syncControls();
      if (finderNear) whenIdle(fillPages, 300);
      restartAuto();
    }
    function goTo(i) { if (!pages) return; fillPages(); current = (i + pages) % pages; show(); }

    // Auto-advance, paused whenever the visitor is reading or interacting
    function autoPaused() {
      return reduceMotion || pages < 2 || hovering || focused || !inView || doc.hidden ||
        Date.now() < holdUntil || !!track.querySelector('.prog-desc:not([hidden])');
    }
    function restartAuto() {
      clearTimeout(autoTimer2);
      barEl.classList.remove('run');
      if (autoPaused()) return;
      void barEl.offsetWidth;
      barEl.firstElementChild.style.animationDuration = AUTO_MS + 'ms';
      barEl.classList.add('run');
      autoTimer2 = setTimeout(function () { goTo(current + 1); restartAuto(); }, AUTO_MS);
    }
    function hold(ms) { holdUntil = Date.now() + ms; restartAuto(); setTimeout(restartAuto, ms + 50); }

    carousel.addEventListener('mouseenter', function () { hovering = true; restartAuto(); });
    carousel.addEventListener('mouseleave', function () { hovering = false; restartAuto(); });
    carousel.addEventListener('focusin', function () { focused = true; restartAuto(); });
    carousel.addEventListener('focusout', function (e) { if (!carousel.contains(e.relatedTarget)) { focused = false; restartAuto(); } });
    var swipeX = null;
    track.addEventListener('pointerdown', function (e) { swipeX = e.clientX; hold(10000); }, { passive: true });
    track.addEventListener('pointerup', function (e) {
      if (swipeX === null) return;
      var dx = e.clientX - swipeX;
      swipeX = null;
      if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    });
    track.addEventListener('pointercancel', function () { swipeX = null; });
    doc.addEventListener('visibilitychange', restartAuto);
    new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; restartAuto(); }, { threshold: 0.3 }).observe(carousel);
    new IntersectionObserver(function (entries) {
      finderNear = entries[0].isIntersecting;
      if (finderNear) whenIdle(fillPages, 300);
    }, { rootMargin: '100% 0px' }).observe(carousel);
    arrows.forEach(function (a) { a.addEventListener('click', function () { goTo(current + Number(a.getAttribute('data-dir'))); hold(10000); }); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); hold(10000); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); hold(10000); }
    });
    // Opening one card's details grows only that card. Without this the grid row would stretch
    // the cards beside it to the same height, so each card keeps the height it had before.
    function lockCards(pg) {
      if (pg.classList.contains('has-open')) return;
      var cards = $$('.prog-card', pg), hs = cards.map(function (k) { return k.offsetHeight; });
      cards.forEach(function (k, j) { k.style.minHeight = hs[j] + 'px'; });
      pg.classList.add('has-open');
    }
    function unlockCards(pg) {
      $$('.prog-card', pg).forEach(function (k) { k.style.minHeight = ''; });
      pg.classList.remove('has-open');
    }
    function relockCards() { // after a resize: measure again with the open details briefly hidden
      $$('.prog-page.has-open', track).forEach(function (pg) {
        var open = $$('.prog-card.is-open .prog-desc', pg);
        unlockCards(pg);
        open.forEach(function (d) { d.hidden = true; });
        lockCards(pg);
        open.forEach(function (d) { d.hidden = false; });
      });
    }
    track.addEventListener('click', function (e) {
      var more = e.target.closest('.prog-more');
      if (more) {
        var c = more.closest('.prog-card'), pg = c.parentNode, desc = $('.prog-desc', c), open = desc.hidden;
        if (open) lockCards(pg);
        desc.hidden = !open;
        c.classList.toggle('is-open', open);
        if (!open && !$('.prog-card.is-open', pg)) unlockCards(pg);
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? 'Hide details' : 'View details';
        fitHeight();
        restartAuto();
        return;
      }
      var ap = e.target.closest('[data-applyp]');
      if (ap) { goToForm(); return; }
      if (e.target.closest('[data-reset]')) setFinder({ q: '', level: 'all', campus: 'all', stream: 'all' });
    });

    /* Filters */
    function syncControls() {
      $$('.pick').forEach(function (b) { var on = b.getAttribute('data-stream') === F.stream; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      $$('.pf-chip').forEach(function (b) { var on = b.getAttribute('data-level') === F.level; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      $$('.pcamp').forEach(function (b) { var on = b.getAttribute('data-campus') === F.campus; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      // level counts reflect the other filters
      var base = PROGRAMS.filter(function (p) { return matches(p, true); });
      $$('[data-lc]').forEach(function (el) {
        var l = el.getAttribute('data-lc');
        el.textContent = l === 'all' ? base.length : base.filter(function (p) { return p.level === l; }).length;
      });
      if (qEl.value.trim().toLowerCase() !== F.q) qEl.value = F.q;
      clearBtn.disabled = F.q === '' && F.level === 'all' && F.campus === 'all' && F.stream === 'all';
    }
    function setFinder(patch) {
      Object.keys(patch).forEach(function (k) { F[k] = patch[k]; });
      render();
    }
    $$('.pick').forEach(function (b) {
      b.addEventListener('click', function () { var v = b.getAttribute('data-stream'); setFinder({ stream: F.stream === v ? 'all' : v }); });
    });
    $$('.pf-chip').forEach(function (b) { b.addEventListener('click', function () { setFinder({ level: b.getAttribute('data-level') }); }); });
    $$('.pcamp').forEach(function (b) { b.addEventListener('click', function () { setFinder({ campus: b.getAttribute('data-campus') }); }); });
    var qTimer;
    qEl.addEventListener('input', function () {
      clearTimeout(qTimer);
      qTimer = setTimeout(function () { setFinder({ q: qEl.value.trim().toLowerCase() }); }, 150);
    });
    clearBtn.addEventListener('click', function () { setFinder({ q: '', level: 'all', campus: 'all', stream: 'all' }); });
    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { if (pageSize() !== size) render(); else { relockCards(); fitHeight(); } }, 200);
    });
    render();
  }

  /* ============================================================
     "Apply" buttons: scroll to the application card in the hero
     (the form inside it is Meritto's) and highlight it
     ============================================================ */
  function goToForm() {
    var wide = window.matchMedia('(min-width:1080px)').matches;
    applyBox.scrollIntoView({ behavior: smooth, block: wide ? 'center' : 'start' });
    applyBox.classList.remove('flash');
    void applyBox.offsetWidth;
    applyBox.classList.add('flash');
    applyBox.focus({ preventScroll: true }); // keyboard and screen-reader users land on the form too
  }
  $$('[data-apply]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); if (doc.body.classList.contains('menu-open')) setMenu(false); goToForm(); });
  });

  // Further down the page: set up in a later task (see the end of the file)
  function initLowerSections() {
    /* ============================================================
       Hall of fame arrows, videos, photo viewer
       ============================================================ */
    var fame = $('#fame');
    $$('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = fame.firstElementChild;
        var step = c ? c.getBoundingClientRect().width + 14 : 240;
        fame.scrollBy({ left: step * parseInt(b.getAttribute('data-rail'), 10), behavior: smooth });
      });
    });

    // Videos: the big tile loads YouTube only when clicked; the list beside it swaps what plays there
    var player = $('#player');
    var vrows = $$('.vrow');
    function playVideo(id, title) {
      var f = doc.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
      f.title = title || 'Graphic Era video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      var box = doc.createElement('div');
      box.className = 'yt';
      box.appendChild(f);
      player.replaceChildren(box);
      vrows.forEach(function (r) {
        var on = r.getAttribute('data-yt') === id;
        r.classList.toggle('on', on);
        if (on) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
      });
    }
    var firstVideo = $('[data-yt]', player);
    if (firstVideo) firstVideo.addEventListener('click', function () {
      playVideo(firstVideo.getAttribute('data-yt'), (firstVideo.getAttribute('aria-label') || '').replace(/^Play video: /, ''));
    });
    vrows.forEach(function (r) {
      r.addEventListener('click', function () {
        playVideo(r.getAttribute('data-yt'), r.getAttribute('data-title'));
        if (!window.matchMedia('(min-width:920px)').matches) player.scrollIntoView({ behavior: smooth, block: 'center' });
      });
    });

    var lb = $('#lightbox');
    var lbImg = $('#lbImg');
    var lbCap = $('#lbCap');
    var BLANK = lbImg.getAttribute('src');
    $$('[data-lb]').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = $('img', b);
        lbImg.src = b.getAttribute('data-lb');
        lbImg.alt = img ? img.alt : '';
        lbCap.textContent = b.getAttribute('data-cap') || '';
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
    lb.addEventListener('close', function () { lbImg.src = BLANK; });
  }

  /* ============================================================
     Google tags (gtag.js IDs and Tag Manager containers from SITE in index.html):
     loaded on the first scroll, tap or mouse move, or once the page has settled
     ============================================================ */
  function addScript(src) {
    var s = doc.createElement('script');
    s.async = true;
    s.src = src;
    doc.head.appendChild(s);
  }
  function loadGtag() {
    if (window.__tagsLoaded) return;
    window.__tagsLoaded = true;
    var gtagIds = SITE.gtagIds || [], gtmIds = SITE.gtmIds || [];
    if (gtagIds.length) addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gtagIds[0]));
    gtmIds.forEach(function (id) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      addScript('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id));
    });
  }
  function gtagLater() { setTimeout(function () { whenIdle(loadGtag, 3000); }, 4000); }
  if (doc.readyState === 'complete') gtagLater(); else window.addEventListener('load', gtagLater);
  ['scroll', 'pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel'].forEach(function (ev) { window.addEventListener(ev, loadGtag, { once: true, passive: true }); });

  runAuto();
  window.__gehuReady = true;

  // the rest of the page is set up in two more short tasks, so the browser can paint and
  // respond in between instead of running one long start-up job
  setTimeout(function () {
    initCampusesAndFinder();
    setTimeout(initLowerSections, 0);
  }, 0);
})();
