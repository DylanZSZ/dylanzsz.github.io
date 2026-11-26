// Dylan Zhang — homepage interactions.
// Everything here is an enhancement: the page is complete without it.
(function () {
  'use strict';

  var doc = document.documentElement;
  var mq = function (q) { return window.matchMedia ? window.matchMedia(q) : { matches: false, addEventListener: function () {} }; };
  var reduceMotion = mq('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ---------------------------------------------------------------- reveal on scroll
  var revealEls = $$('.reveal');
  function revealAll() { revealEls.forEach(function (el) { el.classList.add('in'); }); }
  // home.css shows every .reveal after 3 s unless html.js-ready is set (failsafe for a
  // script that never runs). If this script arrives that late, keep everything visible.
  var late = window.performance && performance.now && performance.now() > 2500;
  try {
    if (late) {
      revealAll();
    } else if (hasIO && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealAll();
    }
  } catch (err) {
    revealAll();
  }
  doc.classList.add('js-ready');
  // Keyboard focus never lands on hidden content: reveal the whole section at once.
  document.addEventListener('focusin', function (e) {
    var t = e.target, sec = t && t.closest && t.closest('.section, .hero, .footer');
    if (!sec) return;
    $$('.reveal:not(.in)', sec).forEach(function (el) {
      el.classList.add('in-now', 'in');
      void el.offsetWidth;            // apply the end state with no transition...
      el.classList.toggle('in-now', false);  // ...then hand hover transitions back
    });
  });

  // ---------------------------------------------------------------- nav: scrolled state + progress fallback
  var nav = document.getElementById('nav');
  var progressFallback = !(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'));
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (nav) nav.classList.toggle('is-scrolled', y > 12);
      if (progressFallback && nav) {
        var max = doc.scrollHeight - window.innerHeight;
        nav.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------------------------------------------------------------- nav: active section
  var navLinks = $$('.nav-links a[href^="#"], .menu-links a[href^="#"]');
  var sections = [];
  navLinks.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var sec = id && document.getElementById(id);
    if (sec && sections.indexOf(sec) === -1) sections.push(sec);
  });
  function setActive(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  if (hasIO && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  // ---------------------------------------------------------------- theme toggle
  var themeBtn = document.querySelector('.theme-toggle');
  var darkMQ = mq('(prefers-color-scheme: dark)');
  function currentTheme() {
    var t = doc.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    return darkMQ.matches ? 'dark' : 'light';
  }
  function syncThemeButton() {
    if (!themeBtn) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    themeBtn.setAttribute('title', 'Switch to ' + next + ' theme');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      doc.setAttribute('data-theme', next);
      try { localStorage.setItem('dz-theme', next); } catch (e) { /* storage unavailable: theme still applies for this visit */ }
      syncThemeButton();
    });
    if (darkMQ.addEventListener) darkMQ.addEventListener('change', syncThemeButton);
    syncThemeButton();
  }

  // ---------------------------------------------------------------- mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  var menuLabel = menuBtn && menuBtn.querySelector('.menu-btn-label');
  function menuOpen() { return menu && menu.classList.contains('is-open'); }
  // While the sheet is open, everything it covers (and the skip link) is inert: out of the
  // tab order and hidden from screen-reader swipe navigation. The bar above it stays live.
  var brand = document.querySelector('.nav .brand');
  var covered = $$('.skip-link, .nav-links, #top, #main, #contact');
  function setMenu(open, restoreFocus, focusFirst) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle('is-open', open);
    doc.classList.toggle('menu-open', open);
    covered.forEach(function (el) {
      el.inert = open;
      if (open) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
    });
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
    if (open && focusFirst) {
      var first = menu.querySelector('a');
      if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
    } else if (!open && restoreFocus) {
      menuBtn.focus({ preventScroll: true });
    }
  }
  if (menuBtn && menu) {
    // Move focus into the sheet only for keyboard activation (click detail 0),
    // so touch users don't get a focus ring on the first link.
    menuBtn.addEventListener('click', function (e) { setMenu(!menuOpen(), true, e.detail === 0); });
    $$('a', menu).concat(brand ? [brand] : []).forEach(function (a) {
      a.addEventListener('click', function () { if (menuOpen()) setMenu(false, false); });
    });
    document.addEventListener('keydown', function (e) {
      if (!menuOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); setMenu(false, true); return; }
      if (e.key === 'Tab') {
        // Keep focus inside the open sheet plus the bar above it (brand, theme toggle, menu button):
        // the page behind is covered and scroll-locked, so tabbing into it would be invisible.
        var focusables = [brand, themeBtn, menuBtn].filter(Boolean).concat($$('a', menu));
        var i = focusables.indexOf(document.activeElement);
        // Opened by mouse/touch in a browser that doesn't focus clicked buttons (Safari):
        // focus is on <body>, so enter the cycle at its start (or end with Shift).
        if (i === -1) { e.preventDefault(); focusables[e.shiftKey ? focusables.length - 1 : 0].focus(); return; }
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
        else if (!e.shiftKey && i === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
      }
    });
    var wide = mq('(min-width: 921px)');
    var closeIfWide = function () { if (wide.matches && menuOpen()) setMenu(false, false); };
    if (wide.addEventListener) wide.addEventListener('change', closeIfWide);
  }

  // ---------------------------------------------------------------- portrait fallback
  // The inline onerror handles a missing photo; this covers an error that fired before
  // the attribute could run (e.g. cached 404s).
  var portrait = document.querySelector('.portrait');
  var photo = portrait && portrait.querySelector('img');
  if (photo) {
    var markMissing = function () { portrait.classList.add('no-photo'); };
    if (photo.complete && photo.naturalWidth === 0) markMissing();
    photo.addEventListener('error', markMissing);
    photo.addEventListener('load', function () { if (photo.naturalWidth > 0) portrait.classList.remove('no-photo'); });
  }

  // ---------------------------------------------------------------- loops run only while visible
  // Every looping animation (seal, status blips, causal graph, hero glow) pauses when it is
  // off-screen or the tab is hidden, so reading the page costs (almost) nothing.
  var loopers = [];
  function syncLoop(l) { l.el.classList.toggle(l.cls, !l.visible || document.hidden); }
  function watchLoop(el, cls) {
    if (!el) return;
    var l = { el: el, cls: cls, visible: true };
    loopers.push(l);
    if (hasIO) {
      new IntersectionObserver(function (entries) {
        l.visible = entries[entries.length - 1].isIntersecting; syncLoop(l);
      }).observe(el);
    }
  }
  watchLoop(document.querySelector('.seal'), 'is-paused');
  watchLoop(document.querySelector('.cg'), 'is-paused');
  watchLoop(document.querySelector('.hero'), 'is-offscreen');
  $$('.blip').forEach(function (b) { watchLoop(b, 'is-paused'); });
  document.addEventListener('visibilitychange', function () { loopers.forEach(syncLoop); });

  // ---------------------------------------------------------------- pointer light on cards
  if (!reduceMotion && mq('(hover: hover)').matches) {
    $$('.story, .feature, .stat').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // ---------------------------------------------------------------- news filter (JS only)
  var filter = document.querySelector('.news-filter');
  var newsItems = $$('.news-item[data-cat]');
  var nfStatus = document.querySelector('.nf-status');
  if (filter && newsItems.length) {
    var nfBtns = $$('.nf-btn', filter);
    var countFor = function (f) {
      return newsItems.filter(function (it) { return f === 'all' || it.getAttribute('data-cat') === f; }).length;
    };
    nfBtns.forEach(function (b) {
      var slot = b.querySelector('.nf-n');
      if (slot) slot.textContent = countFor(b.getAttribute('data-filter'));
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        nfBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var shown = 0;
        newsItems.forEach(function (it) {
          var show = f === 'all' || it.getAttribute('data-cat') === f;
          it.hidden = !show;
          if (show) { shown++; it.classList.add('in'); }
        });
        if (nfStatus) {
          nfStatus.textContent = f === 'all'
            ? 'Showing all ' + shown + ' news items'
            : 'Showing ' + shown + ' of ' + newsItems.length + ' news items: ' + b.firstChild.textContent.trim();
        }
      });
    });
    filter.hidden = false;
  }

  // ---------------------------------------------------------------- copy email (only where the clipboard API is allowed)
  var copyBtn = document.querySelector('.copy-btn');
  if (copyBtn && navigator.clipboard && window.isSecureContext) {
    var copyLabel = copyBtn.querySelector('.copy-label');
    var copyStatus = document.querySelector('.copy-status');
    var copyTimer = null;
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy') || '';
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.classList.add('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard';
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (copyLabel) copyLabel.textContent = 'Copy';
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      }, function () {
        if (copyStatus) copyStatus.textContent = 'Could not copy. The address is ' + text;
      });
    });
  }
})();
