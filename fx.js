/* ==========================================================================
   fx.js — motion layer for Arjun Tiwari's portfolio
   Smooth scroll (Lenis), custom cursor, hero network canvas, spotlight +
   tilt cards, magnetic buttons, text reveals, count-up, page transitions.
   Everything is skipped for prefers-reduced-motion; pointer effects are
   skipped on touch devices.
   ========================================================================== */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const root = document.documentElement;

  /* ---------------- Smooth scroll ---------------- */
  let lenis = null;
  function initSmoothScroll() {
    if (reduced || typeof window.Lenis !== 'function') return;
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -90, duration: 1.4 });
      });
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('.hamburger')) {
        setTimeout(() => (document.body.classList.contains('nav-open') ? lenis.stop() : lenis.start()), 0);
      }
    });
  }

  /* ---------------- Scroll progress ---------------- */
  function initProgress() {
    const bar = document.createElement('div');
    bar.className = 'fx-progress';
    document.body.appendChild(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
  }

  /* ---------------- Custom cursor ---------------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, active: false };
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (!mouse.active) { mouse.active = true; root.classList.add('fx-cursor-on'); }
  }, { passive: true });

  function initCursor() {
    if (!finePointer || reduced) return;
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'fx-dot';
    ring.className = 'fx-ring';
    ring.innerHTML = '<span class="fx-ring-label"></span>';
    document.body.append(ring, dot);
    root.classList.add('has-fx-cursor');
    const label = ring.firstChild;
    const d = { x: mouse.x, y: mouse.y }, r = { x: mouse.x, y: mouse.y };
    addEventListener('pointermove', (e) => { if (!r.seen) { r.seen = 1; d.x = r.x = e.clientX; d.y = r.y = e.clientY; } }, { once: true });

    const hoverSel = 'a, button, .filter-btn, .project-card, .skill-card, input, textarea, label, .tag, .soft-pill';
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest(hoverSel);
      ring.classList.toggle('is-hover', !!t);
      ring.classList.toggle('is-text', !!(t && t.matches('input, textarea')));
      const card = e.target.closest('.project-card');
      const txt = card && !e.target.closest('a') ? 'view' : '';
      label.textContent = txt;
      ring.classList.toggle('has-label', !!txt);
    });
    document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
    document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
    document.documentElement.addEventListener('mouseleave', () => root.classList.remove('fx-cursor-on'));
    document.documentElement.addEventListener('mouseenter', () => root.classList.add('fx-cursor-on'));

    (function loop() {
      d.x = lerp(d.x, mouse.x, 0.55); d.y = lerp(d.y, mouse.y, 0.55);
      r.x = lerp(r.x, mouse.x, 0.14); r.y = lerp(r.y, mouse.y, 0.14);
      dot.style.transform = `translate3d(${d.x}px, ${d.y}px, 0)`;
      ring.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- Hero: automation network canvas ---------------- */
  function initNetwork() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'fx-network';
    canvas.setAttribute('aria-hidden', 'true');
    hero.querySelector('.hero-bg').appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let w, h, dpr, nodes = [], visible = true;
    let color = '89,183,154';
    const readColor = () => {
      const c = getComputedStyle(root).getPropertyValue('--accent').trim();
      const m = c.match(/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
      if (m) color = [m[1], m[2], m[3]].map((x) => parseInt(x, 16)).join(',');
    };
    readColor();
    new MutationObserver(readColor).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    resize();
    addEventListener('resize', resize);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);

    const m = { x: -9999, y: -9999 };
    const LINK = 130, MOUSE = 190;
    function frame() {
      if (visible && !document.hidden) {
        const rect = hero.getBoundingClientRect();
        const tx = mouse.active ? mouse.x - rect.left : -9999;
        const ty = mouse.active ? mouse.y - rect.top : -9999;
        m.x = m.x < -9000 ? tx : lerp(m.x, tx, 0.08);
        m.y = m.y < -9000 ? ty : lerp(m.y, ty, 0.08);
        ctx.clearRect(0, 0, w, h);
        for (const n of nodes) {
          if (!reduced) { n.x += n.vx; n.y += n.vy; }
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
          const dx = n.x - m.x, dy = n.y - m.y, dist = Math.hypot(dx, dy);
          if (dist < MOUSE && dist > 0.1 && !reduced) { // gentle push away from cursor
            n.x += (dx / dist) * 0.6; n.y += (dy / dist) * 0.6;
          }
        }
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dd = Math.hypot(a.x - b.x, a.y - b.y);
            if (dd < LINK) {
              ctx.strokeStyle = `rgba(${color},${(1 - dd / LINK) * 0.22})`;
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
          const md = Math.hypot(a.x - m.x, a.y - m.y);
          if (md < MOUSE * 1.3) {
            ctx.strokeStyle = `rgba(${color},${(1 - md / (MOUSE * 1.3)) * 0.45})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
          ctx.fillStyle = `rgba(${color},${md < MOUSE ? 0.9 : 0.45})`;
          ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (!reduced) requestAnimationFrame(frame);
    }
    frame();

    // soft glow that trails the cursor inside the hero
    const glow = document.createElement('div');
    glow.className = 'fx-hero-glow';
    hero.querySelector('.hero-bg').appendChild(glow);
    if (finePointer && !reduced) {
      const g = { x: w * 0.7, y: h * 0.4 };
      (function loop() {
        const rect = hero.getBoundingClientRect();
        if (mouse.active) {
          g.x = lerp(g.x, mouse.x - rect.left, 0.06);
          g.y = lerp(g.y, mouse.y - rect.top, 0.06);
        }
        glow.style.transform = `translate3d(${g.x}px, ${g.y}px, 0)`;
        requestAnimationFrame(loop);
      })();
    }
  }

  /* ---------------- Hero graphic parallax ---------------- */
  function initParallax() {
    const g = document.querySelector('.hero-graphic');
    if (!g || !finePointer || reduced) return;
    const p = { x: 0, y: 0 };
    (function loop() {
      const tx = (mouse.x / innerWidth - 0.5) * 2;
      const ty = (mouse.y / innerHeight - 0.5) * 2;
      p.x = lerp(p.x, tx, 0.05); p.y = lerp(p.y, ty, 0.05);
      g.style.setProperty('--px', p.x.toFixed(3));
      g.style.setProperty('--py', p.y.toFixed(3));
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- Spotlight + tilt cards ---------------- */
  function initCards() {
    const cards = document.querySelectorAll('.project-card, .skill-card, .info-card, .contact-info-card, .form-card, .cta-banner, .flow-card');
    cards.forEach((card) => {
      card.classList.add('fx-card');
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
      const glow = document.createElement('span');
      glow.className = 'fx-spot';
      glow.setAttribute('aria-hidden', 'true');
      card.appendChild(glow);
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    if (!finePointer || reduced) return;
    document.querySelectorAll('.project-card, .skill-card').forEach((card) => {
      const s = { rx: 0, ry: 0, lift: 0 }, t = { rx: 0, ry: 0, lift: 0 };
      let running = false, hovering = false;
      const tick = () => {
        s.rx = lerp(s.rx, t.rx, 0.1); s.ry = lerp(s.ry, t.ry, 0.1); s.lift = lerp(s.lift, t.lift, 0.1);
        card.style.transform = `perspective(1000px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) translateY(${s.lift}px)`;
        const settled = Math.abs(s.rx - t.rx) + Math.abs(s.ry - t.ry) + Math.abs(s.lift - t.lift) < 0.02;
        if (settled && !hovering) { card.style.transform = ''; card.style.transition = ''; running = false; return; }
        requestAnimationFrame(tick);
      };
      card.addEventListener('pointerenter', () => {
        hovering = true;
        card.style.transition = 'box-shadow .4s ease, border-color .4s ease';
        t.lift = -6;
        if (!running) { running = true; requestAnimationFrame(tick); }
      });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        t.ry = px * 7; t.rx = -py * 7;
      });
      card.addEventListener('pointerleave', () => { hovering = false; t.rx = 0; t.ry = 0; t.lift = 0; });
    });
  }

  /* ---------------- Magnetic buttons ---------------- */
  function initMagnetic() {
    if (!finePointer || reduced) return;
    document.querySelectorAll('.btn, .icon-btn, .social-row a, .footer-social a, .brand').forEach((el) => {
      const s = { x: 0, y: 0 }, t = { x: 0, y: 0 };
      let running = false, hovering = false;
      const strength = el.classList.contains('btn') ? 0.28 : 0.4;
      const tick = () => {
        s.x = lerp(s.x, t.x, 0.15); s.y = lerp(s.y, t.y, 0.15);
        el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        if (!hovering && Math.abs(s.x) + Math.abs(s.y) < 0.05) { el.style.translate = ''; running = false; return; }
        requestAnimationFrame(tick);
      };
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        t.x = (e.clientX - (r.left + r.width / 2)) * strength;
        t.y = (e.clientY - (r.top + r.height / 2)) * strength;
        hovering = true;
        if (!running) { running = true; requestAnimationFrame(tick); }
      });
      el.addEventListener('pointerleave', () => { hovering = false; t.x = 0; t.y = 0; });
    });
  }

  /* ---------------- Text reveals ---------------- */
  function splitWords(el) {
    if (el.dataset.split) return;
    el.dataset.split = '1';
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'fx-word';
            w.style.setProperty('--i', i++);
            w.textContent = part;
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && !c.classList.contains('cursor')) {
          walk(c);
        }
      });
    };
    walk(el);
  }

  function initTextReveal() {
    if (reduced) return;
    // hero name: letter by letter
    const h1 = document.querySelector('.hero h1');
    if (h1) {
      h1.setAttribute('aria-label', h1.textContent.trim());
      const text = h1.firstChild;
      if (text && text.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...text.textContent].forEach((ch, i) => {
          const s = document.createElement('span');
          s.className = 'fx-char';
          s.setAttribute('aria-hidden', 'true');
          s.style.setProperty('--i', i);
          s.textContent = ch === ' ' ? ' ' : ch;
          frag.appendChild(s);
        });
        text.replaceWith(frag);
        requestAnimationFrame(() => h1.classList.add('fx-chars-in'));
      }
    }
    // headings: word by word with blur
    const heads = document.querySelectorAll('.page-header h1, .section h2, .cta-banner h2');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('fx-words-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    heads.forEach((h) => { splitWords(h); h.classList.add('fx-words'); io.observe(h); });
  }

  /* ---------------- Count-up stats ---------------- */
  function initCountUp() {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length || reduced) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target, end = +el.dataset.count, suffix = el.textContent.replace(/^\d+/, '');
        const t0 = performance.now(), dur = 1400;
        const step = (t) => {
          const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
          el.textContent = Math.round(end * e) + suffix;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------- Page transitions ---------------- */
  function initPageTransitions() {
    const veil = document.createElement('div');
    veil.className = 'fx-veil';
    document.body.appendChild(veil);
    requestAnimationFrame(() => document.body.classList.add('fx-ready'));
    if (reduced) return;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const href = a.getAttribute('href');
      if (a.target === '_blank' || a.hasAttribute('download') || !/\.html($|#)/.test(href) || /^https?:/.test(href)) return;
      e.preventDefault();
      document.body.classList.add('fx-leaving');
      setTimeout(() => (location.href = href), 420);
    });
    addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('fx-leaving'); });
  }

  /* ---------------- Boot ---------------- */
  const boot = () => {
    initPageTransitions();
    initSmoothScroll();
    initProgress();
    initCursor();
    initNetwork();
    initParallax();
    initCards();
    initMagnetic();
    initTextReveal();
    initCountUp();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
