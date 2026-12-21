/* Akshay Wilson — portfolio behaviour */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── live IST clock ─────────────────────────────────────── */
  var clock = document.getElementById('clock');
  var fmt;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
    });
  } catch (e) { fmt = null; }
  function tick() {
    if (!clock || !fmt) return;
    clock.textContent = fmt.format(new Date());
  }
  tick();
  setInterval(tick, 20000);

  /* ── reveal on scroll ───────────────────────────────────── */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ── scrollspy: rail, top nav, mobile chapter readout ───── */
  var sections = ['about', 'work', 'analysis', 'education', 'wins', 'beyond', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var railLinks = [].slice.call(document.querySelectorAll('.rail-list a'));
  var topLinks = [].slice.call(document.querySelectorAll('.topnav a'));
  var spyName = document.getElementById('spyName');
  var labels = {
    about: 'About me', work: 'Experience', analysis: 'Industry analysis',
    education: 'Education', wins: 'Recognition', beyond: 'Beyond work', contact: 'Contact'
  };
  var current = '';

  function setActive(id) {
    if (id === current) return;
    current = id;
    railLinks.forEach(function (a) { a.classList.toggle('active', a.dataset.spy === id); });
    topLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
    if (spyName && labels[id]) spyName.textContent = labels[id];
  }

  function spy() {
    var line = window.innerHeight * 0.32;
    var active = sections[0] ? sections[0].id : '';
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) active = sections[i].id;
    }
    if (window.scrollY < 120 && sections[0]) active = sections[0].id;
    setActive(active);
  }
  spy();
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);

  /* ── mobile chapter menu ────────────────────────────────── */
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuBtn');

  function openMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { openMenu(menu.hidden); });
  var menuClose = document.getElementById('menuClose');
  if (menuClose) menuClose.addEventListener('click', function () { openMenu(false); });
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target === menu) openMenu(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && !menu.hidden) openMenu(false);
  });

  /* ── copy email ─────────────────────────────────────────── */
  var copyBtn = document.getElementById('copyMail');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var mail = 'akshaywilson55@gmail.com';
      var done = function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy email'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = mail; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
  }

  /* ── portrait: faint pointer parallax ───────────────────── */
  var portrait = document.getElementById('portrait');
  var heroPanel = document.querySelector('.hero-panel');
  var fine = window.matchMedia('(pointer:fine)').matches;
  if (portrait && heroPanel && fine && !reduce) {
    var raf = null, tx = 0, ty = 0;
    heroPanel.addEventListener('mousemove', function (e) {
      var r = heroPanel.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -14;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -10;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        portrait.style.transform = 'scale(1.05) translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
        raf = null;
      });
    });
    heroPanel.addEventListener('mouseleave', function () {
      portrait.style.transform = 'scale(1.02) translate3d(0,0,0)';
    });
  }

  /* ── education: milestone content ───────────────────────
     One object per milestone, in the order the user lists them.
     Adding his text later is a data edit here; the panel layout does not change.
     figures: [{v:"88%", k:"caption"}] - leave [] to hide the figures row.
     link:    {label:"...", href:"..."} - null to hide the link row.        */
  var MILESTONES = [
    {
      mark: "Master's",
      eyebrow: "Masters' Union, Gurugram",
      title: "PGP in Technology & Business Management",
      years: "2026 \u2013 present",
      tag: "Cohort C7",
      desc: "Bringing consulting, capital markets and founder work together in the PGP in Technology & Business Management. As Business Club President, led 3 events for 300+ students and co-founded Litt Up during this chapter.",
      highlights: [],
      figures: [
        { v: "President", k: "Business Club, Masters' Union" },
        { v: "National winner", k: "IIT and IIM case competitions" },
        { v: "Founding member", k: "Fraternity" }
      ],
      link: { label: "Explore Litt Up", href: "https://www.littup.in/" }
    },
    {
      mark: "IIM",
      eyebrow: "IIM Indore",
      title: "PGCP in Capital Markets & Investment Banking",
      years: "2026 \u2013 present",
      tag: null,
      desc: "Twelve months of executive education at IIM Indore in capital markets and investment banking, with financial modelling as a core module and an on-campus component, and lifetime Alumni status at IIM Indore.",
      highlights: [
        "Selected for the IIM Indore PGCP"
      ],
      figures: [],
      link: null
    },
    {
      mark: "CA",
      eyebrow: "Institute of Chartered Accountants of India",
      title: "Chartered Accountant",
      years: "2018 \u2013 2025",
      tag: "ICAI",
      desc: "Chartered Accountancy at ICAI, secured best speaker award. Built a strong foundation in financial modelling, corporate finance, accounting, and strategic financial analysis.",
      highlights: [],
      figures: [
        { v: "1st attempt", k: "CPT cleared" },
        { v: "1st attempt", k: "Inter, both groups" },
        { v: "1/75", k: "Best Research paper presenter award in the batch" }
      ],
      link: null
    },
    {
      mark: "CS",
      eyebrow: "Institute of Company Secretaries of India",
      title: "Company Secretary, Level 1",
      years: "2020",
      tag: "ICSI",
      desc: "Building on my foundation in finance, I developed an interest in the legal and regulatory side of business, which led me to pursue and clear Level 1 of the Company Secretary programme.",
      highlights: [],
      figures: [],
      link: null
    },
    {
      mark: "B.Com",
      eyebrow: "University of Madras",
      title: "B.Com, Finance",
      years: "2019 \u2013 2022",
      tag: "First class with distinction",
      desc: "First class with distinction, 88%.",
      highlights: [],
      figures: [{ v: "88%", k: "First class with distinction" }],
      link: null
    }
  ];

  /* ── education: milestone timeline ──────────────────────── */
  var tl = document.querySelector('[data-timeline]');
  if (tl) {
    var vp = tl.querySelector('[data-tl-viewport]');
    var items = [].slice.call(tl.querySelectorAll('[data-tl-item]'));
    var cards = [].slice.call(tl.querySelectorAll('[data-tl-card]'));
    var prevBtn = tl.querySelector('[data-tl-prev]');
    var nextBtn = tl.querySelector('[data-tl-next]');
    var countEl = tl.querySelector('[data-tl-count]');
    var panel = document.querySelector('[data-tl-panel]');
    var pEl = {
      eyebrow: panel && panel.querySelector('[data-tlp-eyebrow]'),
      chip: panel && panel.querySelector('[data-tlp-chip]'),
      title: panel && panel.querySelector('[data-tlp-title]'),
      years: panel && panel.querySelector('[data-tlp-years]'),
      tag: panel && panel.querySelector('[data-tlp-tag]'),
      link: panel && panel.querySelector('[data-tlp-link]'),
      linkLabel: panel && panel.querySelector('[data-tlp-link-label]'),
      desc: panel && panel.querySelector('[data-tlp-desc]'),
      list: panel && panel.querySelector('[data-tlp-list]'),
      figs: panel && panel.querySelector('[data-tlp-figs]'),
      ghost: panel && panel.querySelector('[data-tlp-ghost]')
    };
    var active = -1;
    var suppressClick = false;

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function renderPanel(i) {
      var d = MILESTONES[i];
      if (!panel || !d) return;
      if (pEl.eyebrow) pEl.eyebrow.textContent = d.eyebrow;
      if (pEl.chip) pEl.chip.textContent = d.mark;
      if (pEl.title) pEl.title.textContent = d.title;
      if (pEl.years) pEl.years.textContent = d.years;
      if (pEl.tag) { pEl.tag.textContent = d.tag || ''; pEl.tag.hidden = !d.tag; }
      if (pEl.desc) pEl.desc.textContent = d.desc || '';
      if (pEl.ghost) pEl.ghost.textContent = pad(i + 1);
      if (pEl.link) {
        if (d.link && d.link.href) {
          pEl.link.href = d.link.href;
          pEl.link.target = '_blank';
          pEl.link.rel = 'noopener';
          if (pEl.linkLabel) pEl.linkLabel.textContent = d.link.label || '';
          pEl.link.hidden = false;
        } else {
          pEl.link.hidden = true;
          pEl.link.removeAttribute('href');
          pEl.link.removeAttribute('target');
          pEl.link.removeAttribute('rel');
        }
      }
      if (pEl.list) {
        var hl = d.highlights || [];
        pEl.list.textContent = '';
        hl.forEach(function (h) {
          var li = document.createElement('li');
          li.textContent = h;
          pEl.list.appendChild(li);
        });
        pEl.list.hidden = hl.length === 0;
      }
      if (pEl.figs) {
        var figs = d.figures || [];
        pEl.figs.textContent = '';
        figs.forEach(function (f) {
          var cell = document.createElement('div');
          cell.className = 'tlp-fig';
          var v = document.createElement('b');
          v.textContent = f.v;
          var k = document.createElement('span');
          k.textContent = f.k;
          cell.appendChild(v);
          cell.appendChild(k);
          pEl.figs.appendChild(cell);
        });
        pEl.figs.hidden = figs.length === 0;
        if (figs.length) {
          pEl.figs.style.gridTemplateColumns = 'repeat(' + figs.length + ',minmax(0,1fr))';
          pEl.figs.style.maxWidth = (figs.length === 1 ? 220 : figs.length === 2 ? 420 : 620) + 'px';
        } else {
          pEl.figs.style.gridTemplateColumns = '';
          pEl.figs.style.maxWidth = '';
        }
      }
      panel.classList.remove('is-in');
      void panel.offsetWidth;
      panel.classList.add('is-in');
    }

    function select(i, scroll) {
      i = Math.max(0, Math.min(items.length - 1, i));
      active = i;
      items.forEach(function (it, n) {
        if (n === i) it.setAttribute('aria-current', 'true');
        else it.removeAttribute('aria-current');
      });
      if (countEl) countEl.textContent = pad(i + 1);
      renderPanel(i);
      if (prevBtn) prevBtn.disabled = (i === 0);
      if (nextBtn) nextBtn.disabled = (i === items.length - 1);
      if (scroll) {
        vp.scrollLeft = items[i].offsetLeft;
      }
    }

    function nearest() {
      var vpLeft = vp.getBoundingClientRect().left;
      var best = 0, bestD = Infinity;
      items.forEach(function (it, n) {
        var d = Math.abs(it.getBoundingClientRect().left - vpLeft);
        if (d < bestD) { bestD = d; best = n; }
      });
      return best;
    }

    prevBtn && prevBtn.addEventListener('click', function () { select(active - 1, true); });
    nextBtn && nextBtn.addEventListener('click', function () { select(active + 1, true); });

    cards.forEach(function (card, n) {
      card.addEventListener('click', function () {
        if (suppressClick) { suppressClick = false; return; }
        select(n, true);
      });
      card.addEventListener('focus', function () { select(n, true); });
    });

    vp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); select(active + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select(active - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(items.length - 1, true); }
    });

    /* mouse drag to scroll; touch uses native scrolling */
    var dragging = false, startX = 0, startScroll = 0, moved = false;
    vp.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX; startScroll = vp.scrollLeft;
      vp.classList.add('dragging');
    });
    vp.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      vp.scrollLeft = startScroll - dx;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      vp.addEventListener(ev, function () {
        if (!dragging) return;
        dragging = false;
        vp.classList.remove('dragging');
        if (moved) { suppressClick = true; select(nearest(), true); }
      });
    });

    var scrollTimer = null;
    vp.addEventListener('scroll', function () {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        if (dragging) return;
        select(nearest(), false);
      }, 90);
    }, { passive: true });

    select(0, false);
  }
  /* ── theme toggle ───────────────────────────────────────── */
  var themeBtn = document.getElementById('themeToggle');
  var rootEl = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(mode) {
    if (mode === 'light') rootEl.setAttribute('data-theme', 'light');
    else rootEl.removeAttribute('data-theme');
    if (themeBtn) {
      var label = mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
      themeBtn.setAttribute('aria-pressed', mode === 'light' ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (metaTheme) metaTheme.setAttribute('content', mode === 'light' ? '#f2ece2' : '#000000');
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('aw-theme'); } catch (e) { savedTheme = null; }
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('aw-theme', next); } catch (e) {}
    });
  }
})();
