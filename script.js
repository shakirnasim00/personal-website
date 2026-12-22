(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Theme toggle: respects system preference until the visitor picks one.
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.dataset.theme ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Mobile menu
  var nav = document.querySelector('.nav');
  var menuBtn = document.querySelector('.nav__menu');
  if (nav && menuBtn) {
    var setMenu = function (open) {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 641px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }

  // Footer year
  var year = document.querySelector('.year');
  if (year) year.textContent = new Date().getFullYear();

  // Live local clock
  var clock = document.querySelector('.clock');
  if (clock) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat([], {
        hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: clock.dataset.tz || undefined
      });
    } catch (e) {
      fmt = new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    // Re-aim at the next whole second each time, so it never drifts or skips
    var tick = function () {
      // Poppins has no equal-width digits, so each one gets its own fixed-width slot
      clock.innerHTML = fmt.format(new Date()).replace(/\d/g, '<span>$&</span>');
      setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
  }

  // Reveal-on-scroll, with a small stagger for items revealed together
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var i = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty('--delay', (i++ * 0.08) + 's');
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Globe: beside the intro on desktop, in its own section below it on smaller
  // screens, where it's only fetched as you scroll towards it
  var globe = document.getElementById('globe');
  if (globe) {
    var wide = window.matchMedia('(min-width: 1000px)');
    var beside = globe.parentNode, below = document.getElementById('globe-slot');
    var requested = false;
    var loadGlobe = function () {
      if (requested) return;
      requested = true;
      var s = document.createElement('script');
      s.src = '/globe.js?v=3';
      s.onload = function () { window.NodeGlobe.mount(globe, { places: window.GLOBE_PLACES, start: [24, -98] }); };
      document.body.appendChild(s);
    };
    var placeGlobe = function () {
      (wide.matches ? beside : below).appendChild(globe);
      if (wide.matches || !('IntersectionObserver' in window)) loadGlobe();
    };
    wide.addEventListener('change', placeGlobe);
    placeGlobe();
    if (!requested) {
      var near = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        near.disconnect();
        loadGlobe();
      }, { rootMargin: '300px 0px' });
      near.observe(below);
    }
  }

  // Glass buttons: the light follows the pointer on a soft spring
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.btn--glass').forEach(function (glass) {
    // Pointer position relative to the centre, from -1 to 1
    var pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
    var frame = 0, last = 0;
    var clamp = function (n) { return Math.max(-1, Math.min(1, n)); };
    var paint = function () {
      glass.style.setProperty('--x', (50 + pos.x * 50) + '%');
      glass.style.setProperty('--y', (50 + pos.y * 50) + '%');
    };
    var step = function (now) {
      var dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      var moving = false;
      ['x', 'y'].forEach(function (a) {
        vel[a] += ((goal[a] - pos[a]) * 170 - vel[a] * 17) * dt;
        pos[a] += vel[a] * dt;
        if (Math.abs(goal[a] - pos[a]) > 0.001 || Math.abs(vel[a]) > 0.01) moving = true;
      });
      if (!moving) { pos.x = goal.x; pos.y = goal.y; vel.x = vel.y = 0; }
      paint();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    var aim = function (x, y) {
      goal.x = x;
      goal.y = y;
      if (calm.matches) { pos.x = x; pos.y = y; paint(); return; }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    var follow = function (e) {
      var r = glass.getBoundingClientRect();
      aim(
        clamp((e.clientX - r.left - r.width / 2) / (r.width / 2)),
        clamp((e.clientY - r.top - r.height / 2) / (r.height / 2))
      );
    };
    var rest = function () { aim(0, 0); };
    glass.addEventListener('pointerdown', follow);
    glass.addEventListener('pointermove', follow);
    glass.addEventListener('pointerleave', rest);
    glass.addEventListener('pointercancel', rest);
  });

  // Highlight the nav link for the section in view
  var links = Array.prototype.filter.call(document.querySelectorAll('.nav__links a'), function (a) {
    return a.getAttribute('href').charAt(0) === '#';
  });
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a, idx) {
          a.classList.toggle('is-active', sections[idx] === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navIo.observe(s); });
  }
})();
