/* ============================================================
   Ananya — Boutique & Jewellery Studio
   opening screen · petal-fall hero · looping lookbook rail
   filters · lightbox · WhatsApp deep links
   ============================================================ */
(() => {
  'use strict';

  const WA_NUMBER = '917386049779';            // +91 73860 49779
  const GENERIC = 'Hi Ananya! I found your website and would love to know more about your collections — hair accessories, custom stitching, dresses and sarees. Could you share details?';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const wa = (msg = GENERIC) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  /* ── the lookbook: every piece, named ───────────────── */
  const ITEMS = [
    { n: 'Lavender floral pleated dress', t: 'Dress',   c: 'gowns',   i: 'lavender-pleated-dress.jpg' },
    { n: 'Wine satin puff-sleeve gown',   t: 'Gown',    c: 'gowns',   i: 'wine-satin-gown.jpg' },
    { n: 'Blush sequin lehenga',          t: 'Lehenga', c: 'gowns',   i: 'blush-sequin-lehenga.jpg' },
    { n: 'Navy gold-trim gown',           t: 'Gown',    c: 'gowns',   i: 'navy-floor-gown.jpg' },
    { n: 'Black satin bell-sleeve gown',  t: 'Gown',    c: 'gowns',   i: 'black-satin-gown.jpg' },
    { n: 'Lavender embellished lehenga',  t: 'Lehenga', c: 'gowns',   i: 'lavender-lehenga.jpg' },
    { n: 'Green floral maxi gown',        t: 'Gown',    c: 'gowns',   i: 'green-floral-maxi.jpg' },
    { n: 'Red balloon-sleeve dress',      t: 'Dress',   c: 'gowns',   i: 'red-balloon-sleeve-dress.jpg' },
    { n: 'Indigo ikat print kurta',       t: 'Kurta',   c: 'gowns',   i: 'indigo-ikat-kurta.jpg' },
    { n: 'Navy floral straight kurta',    t: 'Kurta',   c: 'gowns',   i: 'navy-floral-kurta.jpg' },
    { n: 'Marigold brocade blouse',       t: 'Blouse',  c: 'blouses', i: 'marigold-brocade-blouse.jpg' },
    { n: 'Ivory organza blouse',          t: 'Blouse',  c: 'blouses', i: 'ivory-organza-blouse.jpg' },
    { n: 'Dusty rose embroidered frock',  t: 'Frock',   c: 'kids',    i: 'dusty-rose-frock.jpg' },
    { n: 'Maroon peplum lehenga set',     t: 'Lehenga', c: 'kids',    i: 'maroon-lehenga-set.jpg' },
    { n: 'Red sequin tiered frock',       t: 'Frock',   c: 'kids',    i: 'red-sequin-frock.jpg' },
    { n: 'Purple floral party frock',     t: 'Frock',   c: 'kids',    i: 'purple-party-frock.jpg' }
  ];

  /* ── opening screen ─────────────────────────────────── */
  const loader = $('#loader');
  const boot = () => {
    document.body.classList.add('loaded');
    setTimeout(() => loader.classList.add('is-done'), 1250);
    setTimeout(() => loader.remove(), 2400);
  };
  window.addEventListener('load', boot, { once: true });
  setTimeout(() => { if (!document.body.classList.contains('loaded')) boot(); }, 3600);

  /* ── WhatsApp links (generic unless the element asks for a topic) ── */
  $$('[data-wa]').forEach(a => {
    a.href = wa(a.dataset.waMsg || GENERIC);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ── nav state, fab, hero parallax ──────────────────── */
  const nav = $('#nav'), fab = $('.fab'), heroInner = $('.hero__inner'), hero = $('.hero');
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    fab.classList.toggle('show', y > window.innerHeight * 0.6);
    if (heroInner && !reduce) {
      heroInner.style.transform = `translate3d(0,${y * 0.16}px,0)`;
      heroInner.style.opacity = String(1 - Math.min(y / window.innerHeight, 1) * 0.9);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── scroll reveals ─────────────────────────────────── */
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ── hero glow ──────────────────────────────────────── */
  if (hero) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ── falling petals ─────────────────────────────────── */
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
      sprite('#f7cdd6', '#d3768c'), sprite('#fdf3e2', '#e6c9a2'),
      sprite('#ffeec4', '#d8b45e'), sprite('#eaa8b6', '#a8586b'),
      sprite('#fbdbcd', '#cf8f86')
    ];
    const rand = (a, b) => a + Math.random() * (b - a);

    const seed = () => {
      const area = W * H;
      petals = Array.from({ length: Math.round(Math.min(32, Math.max(12, area / 46000))) }, () => ({
        x: Math.random() * W, y: Math.random() * (H + 240) - 240,
        rot: Math.random() * Math.PI * 2, rotV: rand(-0.006, 0.006),
        vy: rand(0.26, 0.85), sway: rand(0.25, 1.15), freq: rand(0.0004, 0.0014),
        phase: Math.random() * Math.PI * 2,
        scale: rand(0.30, 0.74) * (W < 620 ? 0.62 : 1),
        alpha: rand(0.34, 0.76), flip: rand(0.0006, 0.002),
        img: sprites[(Math.random() * sprites.length) | 0]
      }));
      dust = Array.from({ length: Math.round(Math.min(80, W / 13)) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: rand(0.4, 1.6),
        ph: Math.random() * Math.PI * 2, sp: rand(0.3, 1.1), vy: rand(-0.12, -0.02)
      }));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const frame = now => {
      if (!running) return;
      const dt = Math.min(now - last, 48); last = now; t += dt;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const d of dust) {
        d.y += d.vy * (dt / 16);
        if (d.y < -6) { d.y = H + 6; d.x = Math.random() * W; }
        const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.001 * d.sp + d.ph));
        ctx.beginPath(); ctx.fillStyle = `rgba(240,214,150,${tw * 0.5})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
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
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(p.scale * (0.45 + 0.55 * fl), p.scale);
        ctx.globalAlpha = p.alpha * (0.5 + 0.5 * fl);
        ctx.drawImage(p.img, -35, -90);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', () => { dpr = Math.min(window.devicePixelRatio || 1, 2); resize(); });
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
        else if (!e.isIntersecting) running = false;
      });
    }, { threshold: 0 }).observe(canvas);
    requestAnimationFrame(frame);
  }

  /* ── lookbook rail: one endless horizontal stream ───── */
  const track = $('#railTrack'), rail = $('#rail');
  let visible = ITEMS.slice();
  let pos = 0, target = 0, setW = 0, cardW = 0, gap = 0, dragging = false, paused = false;
  let startX = 0, startPos = 0, moved = 0, resumeAt = 0;

  const card = (it) => {
    const f = document.createElement('figure');
    f.className = 'lb-card';
    f.dataset.img = 'img/' + it.i;
    f.dataset.title = it.n;
    f.innerHTML =
      `<div class="lb-card__frame"><img src="img/${it.i}" alt="${it.n}" loading="lazy" draggable="false"></div>` +
      `<figcaption><b>${it.n}</b><span>${it.t}</span></figcaption>`;
    return f;
  };

  const measure = () => {
    const first = track.firstElementChild;
    if (!first) return;
    cardW = first.getBoundingClientRect().width;
    gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0) || 0;
    setW = visible.length * (cardW + gap);
  };

  const build = (items) => {
    visible = items;
    track.innerHTML = '';
    const frag = document.createDocumentFragment();
    // two identical runs: when run one scrolls out, run two is already in place
    items.forEach(it => frag.appendChild(card(it)));
    items.forEach(it => frag.appendChild(card(it)));
    track.appendChild(frag);
    pos = target = 0;
    requestAnimationFrame(() => { measure(); track.style.transform = 'translate3d(0,0,0)'; });
  };

  const step = (ms) => {
    if (!dragging && !paused && performance.now() > resumeAt && !reduce) {
      target -= ms * 0.022;                       // ~22 px per second
    }
    const d = target - pos;
    if (Math.abs(d) > 0.05) pos += d * 0.14; else pos = target;
    if (setW > 0) {
      while (pos <= -setW) { pos += setW; target += setW; }
      while (pos > 0) { pos -= setW; target -= setW; }
    }
    track.style.transform = `translate3d(${pos.toFixed(2)}px,0,0)`;
  };

  let rafLast = performance.now();
  const loop = now => {
    const ms = Math.min(now - rafLast, 48); rafLast = now;
    step(ms);
    requestAnimationFrame(loop);
  };

  build(ITEMS);
  requestAnimationFrame(loop);
  window.addEventListener('resize', () => { measure(); });

  rail.addEventListener('pointerenter', () => { paused = true; });
  rail.addEventListener('pointerleave', () => { paused = false; resumeAt = performance.now() + 500; });
  rail.addEventListener('pointerdown', e => {
    dragging = true; moved = 0; startX = e.clientX; startPos = pos;
    rail.classList.add('is-drag');
    rail.setPointerCapture?.(e.pointerId);
  });
  rail.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    pos = startPos + dx; target = pos;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; rail.classList.remove('is-drag');
    resumeAt = performance.now() + 900;
  };
  rail.addEventListener('pointerup', endDrag);
  rail.addEventListener('pointercancel', endDrag);
  rail.addEventListener('pointerleave', endDrag);

  const nudge = dir => {
    if (!cardW) measure();
    target += dir * (cardW + gap);
    resumeAt = performance.now() + 2200;
  };
  $('#railPrev').addEventListener('click', () => nudge(1));
  $('#railNext').addEventListener('click', () => nudge(-1));

  /* filters rebuild the stream from the matching pieces */
  const chips = $$('#filters .chip');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('is-on', c === chip));
    const f = chip.dataset.filter;
    build(f === 'all' ? ITEMS : ITEMS.filter(i => i.c === f));
  }));

  /* ── lightbox ───────────────────────────────────────── */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbWa = $('#lbWa');
  let current = -1;

  const paint = i => {
    if (!visible.length) return;
    current = (i + visible.length) % visible.length;
    const it = visible[current];
    lbImg.src = 'img/' + it.i;
    lbImg.alt = it.n;
    lbTitle.textContent = it.n;
    lbWa.href = wa(`Hi Ananya! I like the "${it.n}" from your website. Is it available, and can it be stitched to my measurements?`);
  };
  const openLb = idx => {
    paint(idx);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  };
  const closeLb = () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  };

  track.addEventListener('click', e => {
    const c = e.target.closest('.lb-card');
    if (!c || moved > 8) return;                      // a drag is not a tap
    openLb(visible.findIndex(it => 'img/' + it.i === c.dataset.img));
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

  /* ── misc ───────────────────────────────────────────── */
  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
  $$('img[loading="lazy"]').forEach(img => {
    if (img.complete) return;
    img.style.opacity = '0';
    img.addEventListener('load', () => {
      img.style.transition = 'opacity .7s ease';
      img.style.opacity = '1';
    }, { once: true });
  });
})();
