/* ============================================================
   Ananya Boutique & Jewellery Studio
   interactions: preloader, petal-fall hero, reveals, filters,
   lightbox, WhatsApp deep links
   ============================================================ */
(() => {
  'use strict';

  const WA_NUMBER = '917386049779';           // +91 73860 49779
  const GENERIC = 'Hi Ananya Boutique! I found your website and would love to know more about your collections — hair accessories, customised dresses and sarees. Could you share details?';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const wa = (msg = GENERIC) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* ── 1. preloader ───────────────────────────────────── */
  const loader = $('#loader');
  const boot = () => {
    document.body.classList.add('loaded');
    setTimeout(() => loader.classList.add('is-done'), 1100);
    setTimeout(() => loader.remove(), 2200);
  };
  window.addEventListener('load', boot, { once: true });
  setTimeout(() => { if (!document.body.classList.contains('loaded')) boot(); }, 3400);

  /* ── 2. WhatsApp links ──────────────────────────────── */
  $$('[data-wa]').forEach(a => {
    a.href = wa();
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('[data-filter-jump="hair"]').forEach(a => {
    a.href = wa('Hi Ananya Boutique! I would like to see your hair accessories collection — silk flowers, pearl pins, tiaras and gajras. Could you share photos?');
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ── 3. nav state + fab + hero parallax ─────────────── */
  const nav = $('#nav'), fab = $('.fab'), heroInner = $('.hero__inner'), hero = $('.hero');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    fab.classList.toggle('show', y > window.innerHeight * 0.6);
    if (heroInner && !reduce) {
      const p = Math.min(y / window.innerHeight, 1);
      heroInner.style.transform = `translate3d(0,${y * 0.16}px,0)`;
      heroInner.style.opacity = String(1 - p * 0.9);
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 4. scroll reveals ──────────────────────────────── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ── 5. hero glow follows pointer ───────────────────── */
  if (hero) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ── 6. falling petals ──────────────────────────────── */
  const canvas = $('#petals');
  if (canvas && !reduce) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let petals = [], dust = [], running = true, t = 0, last = performance.now();

    const sprite = (c1, c2) => {
      const s = document.createElement('canvas');
      s.width = 70; s.height = 96;
      const g = s.getContext('2d');
      g.translate(35, 90);
      const w = 15, h = 78;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(w * 1.2, -h * 0.22, w * 0.95, -h * 0.74, 0, -h);
      g.bezierCurveTo(-w * 0.95, -h * 0.74, -w * 1.2, -h * 0.22, 0, 0);
      const grd = g.createLinearGradient(-w, 0, w, -h);
      grd.addColorStop(0, c2); grd.addColorStop(0.45, c1); grd.addColorStop(1, c2);
      g.fillStyle = grd; g.fill();
      g.strokeStyle = 'rgba(255,252,245,.22)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, -5); g.lineTo(0, -h + 8); g.stroke();
      return s;
    };

    const sprites = [
      sprite('#f6c9d3', '#d3768c'),   // rose
      sprite('#fdf6ec', '#e2cbb9'),   // ivory
      sprite('#f4dda6', '#c39a45'),   // gold
      sprite('#e6a8b6', '#a8586b'),   // deep rose
      sprite('#f9e0d6', '#cf9f99')    // blush
    ];

    const rand = (a, b) => a + Math.random() * (b - a);

    const seed = () => {
      const area = W * H;
      const n = Math.round(Math.min(34, Math.max(12, area / 46000)));
      petals = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * (H + 240) - 240,
        rot: Math.random() * Math.PI * 2,
        rotV: rand(-0.006, 0.006),
        vy: rand(0.28, 0.95),
        sway: rand(0.25, 1.2),
        freq: rand(0.0004, 0.0014),
        phase: Math.random() * Math.PI * 2,
        scale: rand(0.34, 0.84) * (W < 620 ? 0.62 : 1),
        alpha: rand(0.28, 0.68),
        flip: rand(0.0006, 0.002),
        img: sprites[(Math.random() * sprites.length) | 0]
      }));
      dust = Array.from({ length: Math.round(Math.min(90, W / 12)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(0.4, 1.7),
        ph: Math.random() * Math.PI * 2,
        sp: rand(0.3, 1.1),
        vy: rand(-0.12, -0.02)
      }));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const frame = (now) => {
      if (!running) return;
      const dt = Math.min(now - last, 48); last = now;
      t += dt;
      ctx.clearRect(0, 0, W, H);

      // gold dust
      ctx.globalCompositeOperation = 'lighter';
      for (const d of dust) {
        d.y += d.vy * (dt / 16);
        if (d.y < -6) { d.y = H + 6; d.x = Math.random() * W; }
        const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.001 * d.sp + d.ph));
        ctx.beginPath();
        ctx.fillStyle = `rgba(240,214,150,${tw * 0.5})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';

      // petals
      for (const p of petals) {
        p.phase += p.freq * dt;
        p.x += Math.sin(p.phase) * p.sway * (dt / 16) + 0.18 * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.rot += p.rotV * (dt / 16);

        if (p.y > H + 110) { p.y = -110; p.x = Math.random() * W; }
        if (p.x > W + 90) p.x = -80;
        if (p.x < -90) p.x = W + 80;

        const fl = Math.abs(Math.cos(t * p.flip + p.phase * 3));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(p.scale * (0.45 + 0.55 * fl), p.scale);
        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * fl);
        ctx.drawImage(p.img, -35, -90);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      resize();
    });
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    const vio = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
        else if (!e.isIntersecting) running = false;
      });
    }, { threshold: 0 });
    vio.observe(canvas);
    requestAnimationFrame(frame);
  }

  /* ── 7. gallery filters ─────────────────────────────── */
  const chips = $$('#filters .chip');
  const tiles = $$('.tile');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('is-on', c === chip));
    const f = chip.dataset.filter;
    tiles.forEach(tl => {
      const show = f === 'all' || tl.dataset.cat === f;
      tl.classList.toggle('is-hidden', !show);
      if (show) tl.classList.add('in');
    });
  }));

  /* ── 8. lightbox ────────────────────────────────────── */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbWa = $('#lbWa');
  let current = -1, visible = [];

  const refreshVisible = () => { visible = tiles.filter(t => !t.classList.contains('is-hidden')); };

  const paint = (i) => {
    if (!visible.length) return;
    current = (i + visible.length) % visible.length;
    const t = visible[current];
    lbImg.src = t.dataset.img;
    lbImg.alt = t.querySelector('img')?.alt || t.dataset.title;
    lbTitle.innerHTML = t.dataset.title;
    lbWa.href = wa(`Hi Ananya Boutique! I like the "${t.dataset.title.replace(/&amp;/g, '&')}" from your website. Is it available, and can it be made to my measurements?`);
  };

  const openLb = (tile) => {
    refreshVisible();
    paint(visible.indexOf(tile));
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  };
  const closeLb = () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  };

  tiles.forEach(t => {
    t.addEventListener('click', () => openLb(t));
    t.setAttribute('tabindex', '0');
    t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(t); } });
  });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', () => paint(current - 1));
  $('#lbNext').addEventListener('click', () => paint(current + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') paint(current - 1);
    if (e.key === 'ArrowRight') paint(current + 1);
  });

  /* ── 9. misc ────────────────────────────────────────── */
  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // graceful image fade-in
  $$('img[loading="lazy"]').forEach(img => {
    if (img.complete) return;
    img.style.opacity = '0';
    img.addEventListener('load', () => {
      img.style.transition = 'opacity .8s ease';
      img.style.opacity = '1';
    }, { once: true });
  });
})();
