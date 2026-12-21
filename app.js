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

  /* ── education: milestone timeline ──────────────────────── */
  var tl = document.querySelector('[data-timeline]');
  if (tl) {
    var vp = tl.querySelector('[data-tl-viewport]');
    var items = [].slice.call(tl.querySelectorAll('[data-tl-item]'));
    var cards = [].slice.call(tl.querySelectorAll('[data-tl-card]'));
    var prevBtn = tl.querySelector('[data-tl-prev]');
    var nextBtn = tl.querySelector('[data-tl-next]');
    var countEl = tl.querySelector('[data-tl-count]');
    var detailEl = tl.querySelector('[data-tl-detail]');
    var active = -1;
    var suppressClick = false;

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function select(i, scroll) {
      i = Math.max(0, Math.min(items.length - 1, i));
      active = i;
      items.forEach(function (it, n) {
        if (n === i) it.setAttribute('aria-current', 'true');
        else it.removeAttribute('aria-current');
      });
      if (countEl) countEl.textContent = pad(i + 1);
      if (detailEl) detailEl.textContent = items[i].getAttribute('data-desc') || '';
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
})();
