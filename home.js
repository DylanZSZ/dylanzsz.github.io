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
  // Sections with no nav link (hero, research demos) clear the highlight instead of leaving a stale one.
  $$('#top, main > section[id]').forEach(function (sec) {
    if (sections.indexOf(sec) === -1) sections.push(sec);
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

  // ---------------------------------------------------------------- click-to-spin / fly / return portrait
  // Interaction inspired by Haojin Wang's portrait:
  // https://github.com/haojinw0027/haojinw0027.github.io/commit/fa6955933505d4e24890f78d29eba70421ef0159
  (function () {
    var button = portrait && portrait.querySelector('button.portrait-frame');
    var slot = portrait && portrait.querySelector('.portrait-slot');
    if (!button || !slot || !photo) return;
    var motion = mq('(prefers-reduced-motion: reduce)');
    var state = 'idle', frame = null, previousTime = null;
    var x = 0, y = 0, width = 0, height = 0, angle = 0;
    var vx = 0, vy = 0, home = null;
    var spinSpeed = 150, travelSpeed = 95, returnTime = 900;

    function setState(next) {
      state = next;
      button.dataset.motion = next;
      portrait.dataset.motion = next;   // drives the hand-written hint next to the portrait
      var action = next === 'idle' ? 'Spin Dylan’s portrait' : next === 'spin'
        ? 'Let Dylan’s portrait fly' : 'Return Dylan’s portrait home';
      button.setAttribute('aria-label', action);
      button.setAttribute('title', next === 'idle' ? 'Click to spin' : next === 'spin'
        ? 'Click to fly · Esc to stop' : 'Click to return · Esc to stop');
      button.setAttribute('aria-pressed', next === 'idle' ? 'false' : 'true');
    }
    function stopFrame() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
    }
    function land() {
      var focused = document.activeElement === button;
      stopFrame();
      slot.appendChild(button);
      button.classList.remove('is-floating');
      ['width', 'height', 'transform'].forEach(function (key) { button.style.removeProperty(key); });
      angle = 0;
      home = null;
      setState('idle');
      if (focused) button.focus({ preventScroll: true });
    }
    function syncAvailable() {
      if (motion.matches || photo.naturalWidth === 0) land();
      button.disabled = motion.matches || photo.naturalWidth === 0;
      portrait.classList.toggle('can-play', !button.disabled);
      if (motion.matches) button.title = 'Portrait animation is off with reduced motion';
      else setState(state);
    }
    function render() {
      button.style.transform = 'translate3d(' + (x - width / 2) + 'px,' +
        (y - height / 2) + 'px,0) rotate(' + angle + 'deg)';
    }
    function radius() { return Math.hypot(width, height) / 2 + 6; }
    function confine() {
      var edge = radius();
      x = Math.max(edge, Math.min(innerWidth - edge, x));
      y = Math.max(edge, Math.min(innerHeight - edge, y));
    }
    function lift() {
      var rect = slot.getBoundingClientRect();
      // Leave space for the corners of the rotating arch, even in a short viewport.
      var scale = Math.min(1, (Math.min(innerWidth, innerHeight) - 16) / Math.hypot(rect.width, rect.height));
      width = rect.width * scale;
      height = rect.height * scale;
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
      var focused = document.activeElement === button;
      document.body.appendChild(button);
      button.classList.add('is-floating');
      button.style.width = width + 'px';
      button.style.height = height + 'px';
      confine();
      render();
      if (focused) button.focus({ preventScroll: true });
    }
    function startFrame() {
      if (frame === null && state !== 'idle' && !document.hidden) {
        previousTime = null;
        frame = requestAnimationFrame(tick);
      }
    }
    function tick(now) {
      frame = null;
      var elapsed = previousTime === null ? 0 : Math.min(now - previousTime, 50);
      previousTime = now;
      if (state === 'return') {
        home.elapsed += elapsed;
        var progress = Math.min(home.elapsed / returnTime, 1);
        var ease = 1 - Math.pow(1 - progress, 3);
        var rect = slot.getBoundingClientRect();
        x = home.x + (rect.left + rect.width / 2 - home.x) * ease;
        y = home.y + (rect.top + rect.height / 2 - home.y) * ease;
        angle = home.angle + (home.endAngle - home.angle) * ease;
        if (progress === 1) { land(); return; }
      } else {
        angle += spinSpeed * elapsed / 1000;
        if (state === 'fly') {
          x += vx * elapsed / 1000;
          y += vy * elapsed / 1000;
          var edge = radius();
          var bounceX = (x <= edge && vx < 0) || (x >= innerWidth - edge && vx > 0);
          var bounceY = (y <= edge && vy < 0) || (y >= innerHeight - edge && vy > 0);
          if (bounceX) vx = -vx;
          if (bounceY) vy = -vy;
          if (bounceX || bounceY) {
            // Vary each rebound without ever pointing back through the wall.
            var direction = Math.atan2(vy, vx) + (Math.random() - .5) * .4;
            var nextX = Math.cos(direction) * travelSpeed;
            var nextY = Math.sin(direction) * travelSpeed;
            if (nextX * vx > 0 && nextY * vy > 0) { vx = nextX; vy = nextY; }
          }
          confine();
        }
      }
      render();
      if (state !== 'idle') frame = requestAnimationFrame(tick);
    }
    button.addEventListener('click', function () {
      if (motion.matches || button.disabled) return;
      if (state === 'idle') {
        lift();
        setState('spin');
      } else if (state === 'spin') {
        var direction = [.6, 2.5, 3.8, 5.7][Math.floor(Math.random() * 4)];
        vx = Math.cos(direction) * travelSpeed;
        vy = Math.sin(direction) * travelSpeed;
        setState('fly');
      } else if (state === 'fly') {
        home = { x: x, y: y, angle: angle, endAngle: Math.ceil(angle / 360) * 360, elapsed: 0 };
        setState('return');
      } else {
        land();
      }
      startFrame();
    });
    button.addEventListener('dragstart', function (event) { event.preventDefault(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && state !== 'idle') { event.preventDefault(); land(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopFrame(); else startFrame();
    });
    window.addEventListener('resize', function () { if (state !== 'idle') land(); });
    window.addEventListener('beforeprint', land);
    window.addEventListener('pagehide', land);
    if (menuBtn) menuBtn.addEventListener('click', function () { if (menuOpen()) land(); });
    if (motion.addEventListener) motion.addEventListener('change', syncAvailable);
    photo.addEventListener('load', syncAvailable);
    photo.addEventListener('error', syncAvailable);
    setState('idle');
    syncAvailable();
  })();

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

  // ---------------------------------------------------------------- floating sticky notes
  // Each note can be folded into a bubble and reopened; the choice is kept for the visit.
  // Default: open on wide screens (1100 px and up), folded on phones and tablets. A note marked data-after-hero stays folded
  // while the hero (and the portrait it would cover) is on screen, unless the window is very wide.
  $$('.hire-note').forEach(function (note, index) {
    var bubble = note.querySelector('.hire-bubble');
    var close = note.querySelector('.hire-close');
    var key = 'dz-note-' + (note.getAttribute('data-note') || index);
    var saved = null;
    try { saved = sessionStorage.getItem(key); } catch (e) { /* storage unavailable: use the default */ }
    var chosen = !!saved;
    var setNote = function (min, byUser) {
      note.classList.toggle('is-min', min);
      if (bubble) bubble.setAttribute('aria-expanded', String(!min));
      if (byUser) {
        chosen = true;
        try { sessionStorage.setItem(key, min ? 'min' : 'open'); } catch (e) { /* not remembered, still works */ }
        var target = min ? bubble : close;
        if (target) target.focus();
      }
    };
    if (bubble) { bubble.hidden = false; bubble.addEventListener('click', function () { setNote(false, true); }); }
    if (close) { close.hidden = false; close.addEventListener('click', function () { setNote(true, true); }); }
    note.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !note.classList.contains('is-min')) setNote(true, true);
    });
    var phone = mq('(max-width: 1099px)').matches;   // phones and tablets: start folded so the note never hides the text
    if (saved) {
      setNote(saved === 'min', false);
    } else if (note.hasAttribute('data-after-hero') && !mq('(min-width: 1700px)').matches) {
      setNote(true, false);
      var hero = document.getElementById('top');
      if (!phone && hasIO && hero) {
        new IntersectionObserver(function (entries) {
          if (!chosen) setNote(entries[0].isIntersecting, false);
        }, { threshold: 0 }).observe(hero);
      }
    } else {
      setNote(phone, false);
    }
    // let the first screen read cleanly, then slide the notes in one after the other
    window.setTimeout(function () { note.classList.add('is-ready'); }, reduceMotion ? 0 : 2200 + index * 900);
  });
})();

