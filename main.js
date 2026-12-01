/* Homepage behaviour. Shared nav / reveal / lightbox live in js/site.js.
   - Hero: plot crosshair over the WebGL latent landscape (js/backdrop.js)
   - About: 3D tilt on the identity card stack
   - Skills: capability map tabs linked to the pipeline strip
   - Projects: spatial carousel on top of native scroll-snap */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* =================================================================
     HERO: plot-style crosshair reading the cursor as a latent coordinate
     ================================================================= */
  function initCrosshair() {
    const hero = document.getElementById('hero');
    const chip = hero && hero.querySelector('.pchip');
    if (!hero || !chip || !finePointer) return;
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      if (e.target.closest('a, button')) { hero.classList.remove('tracking'); return; }
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      hero.style.setProperty('--cx', x + 'px');
      hero.style.setProperty('--cy', y + 'px');
      const zx = (x / r.width) * 2 - 1, zy = 1 - (y / r.height) * 2;
      const f = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
      chip.textContent = `z = (${f(zx)}, ${f(zy)})`;
      hero.classList.add('tracking');
    });
    hero.addEventListener('pointerleave', () => hero.classList.remove('tracking'));
  }

  /* =================================================================
     ABOUT: tilt the identity stack toward the pointer
     ================================================================= */
  function initTilt() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll('[data-tilt]').forEach(el => {
      const k = 14;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--rx', (((e.clientX - r.left) / r.width - 0.5) * k).toFixed(2));
        el.style.setProperty('--ry', ((0.5 - (e.clientY - r.top) / r.height) * k * 0.7).toFixed(2));
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', 0); el.style.setProperty('--ry', 0); });
    });
  }

  /* =================================================================
     3D surfaces: cards tilt toward the pointer with a moving glare
     ================================================================= */
  function initTilt3D() {
    if (!window.SiteFX) return;
    document.querySelectorAll('.job-card, .cap-panel, .contact-card').forEach(el => SiteFX.tilt(el, 5));
    document.querySelectorAll('.cap-tabs [role="tab"], .focus li, .pipeline li').forEach(el => SiteFX.tilt(el, 10));
  }

  /* =================================================================
     Magnetic buttons: pulled gently toward the cursor (shared SiteFX)
     ================================================================= */
  function initMagnetic() {
    if (!window.SiteFX) return;
    document.querySelectorAll('.hero-actions .btn, .car-btn, .filter').forEach(el => SiteFX.magnetic(el));
  }

  /* =================================================================
     Hero 3D type: extrusion leans away from the cursor, copy tilts in space
     ================================================================= */
  function initHero3D() {
    const hero = document.getElementById('hero');
    const copy = hero && hero.querySelector('.hero-copy');
    if (!hero || !copy || reduceMotion || !finePointer) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      copy.style.setProperty('--hx', cx.toFixed(3));
      copy.style.setProperty('--hy', cy.toFixed(3));
      raf = (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : 0;
    };
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  }

  /* =================================================================
     SKILLS: capability map
     ================================================================= */
  function initCapabilityMap() {
    const tabs = Array.from(document.querySelectorAll('.cap-tabs [role="tab"]'));
    const stages = Array.from(document.querySelectorAll('.pipeline [data-stage]'));
    if (!tabs.length) return;
    const panelFor = tab => document.getElementById(tab.getAttribute('aria-controls'));
    const select = (tab, { focus = false, animate = true } = {}) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = panelFor(t);
        if (!panel) return;
        panel.hidden = !on;
        panel.classList.remove('enter');
        if (on && animate && !reduceMotion) { void panel.offsetWidth; panel.classList.add('enter'); }
      });
      const lit = (tab.getAttribute('data-stages') || '').split(/\s+/);
      stages.forEach(s => s.classList.toggle('lit', lit.includes(s.getAttribute('data-stage'))));
      if (focus) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        let next = null;
        if (e.key in keys) next = tabs[(i + keys[e.key] + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, { focus: true }); }
      });
    });
    select(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0], { animate: false });
  }

  /* =================================================================
     PROJECTS: spatial carousel
     ================================================================= */
  function initCarousel() {
    const root = document.querySelector('.carousel');
    if (!root) return;
    const track = root.querySelector('.car-track');
    const all = Array.from(track.querySelectorAll('.slide'));
    const prev = root.querySelector('[data-car="prev"]');
    const next = root.querySelector('[data-car="next"]');
    const dotsBox = root.querySelector('.car-dots');
    const count = root.querySelector('.car-count');
    let visible = all.slice();
    let active = 0;
    let ticking = false;

    const name = s => s.querySelector('h3').textContent.trim();

    function buildDots() {
      dotsBox.innerHTML = '';
      visible.forEach((s, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Show project ${i + 1}: ${name(s)}`);
        b.addEventListener('click', () => go(i));
        dotsBox.appendChild(b);
      });
    }

    function targetLeft(slide) { return slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2; }
    function go(i, smooth = true) {
      i = clamp(i, 0, visible.length - 1);
      track.scrollTo({ left: targetLeft(visible[i]), behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
    }

    function update() {
      ticking = false;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      visible.forEach((s, i) => {
        const step = s.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 32);
        const d = (s.offsetLeft + s.offsetWidth / 2 - mid) / step;
        const ad = Math.min(Math.abs(d), 1.6);
        if (!reduceMotion) {
          s.style.setProperty('--rot', `${clamp(d, -1.6, 1.6) * -13}deg`);
          s.style.setProperty('--sc', (1 - ad * 0.09).toFixed(3));
          s.style.setProperty('--op', (1 - ad * 0.42).toFixed(3));
        }
        if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i; }
      });
      if (best !== active || !root.dataset.ready) setActive(best);
    }
    function setActive(i) {
      active = i; root.dataset.ready = '1';
      all.forEach(s => { if (s.hidden) s.classList.remove('is-active'); });
      visible.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-label', `${k + 1} of ${visible.length}: ${name(s)}`);
      });
      Array.from(dotsBox.children).forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
      count.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b> / ${String(visible.length).padStart(2, '0')}`;
      prev.disabled = i === 0;
      next.disabled = i === visible.length - 1;
    }
    const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

    track.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    prev.addEventListener('click', () => go(active - 1));
    next.addEventListener('click', () => go(active + 1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); go(0); }
      else if (e.key === 'End') { e.preventDefault(); go(visible.length - 1); }
    });

    // Clicking (or tabbing into) a side card brings it to the centre first.
    let dragMoved = false;
    track.addEventListener('click', e => {
      if (dragMoved) { e.preventDefault(); e.stopPropagation(); dragMoved = false; return; }
      const s = e.target.closest('.slide');
      if (!s) return;
      const i = visible.indexOf(s);
      if (i !== active) { e.preventDefault(); go(i); }
    }, true);
    track.addEventListener('focusin', e => {
      const s = e.target.closest('.slide');
      if (s && visible.indexOf(s) !== active) go(visible.indexOf(s));
    });

    // Mouse drag (touch and trackpads scroll natively).
    let startX = 0, startLeft = 0, down = false, dragStartActive = 0;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; dragMoved = false; startX = e.clientX; startLeft = track.scrollLeft; dragStartActive = active;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!dragMoved && Math.abs(dx) > 6) { dragMoved = true; track.classList.add('dragging'); }
      if (dragMoved) track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (track.classList.contains('dragging')) {
        track.classList.remove('dragging');
        const dx = track.scrollLeft - startLeft;
        const startIdx = dragStartActive;
        let target = active;
        if (target === startIdx && Math.abs(dx) > 60) target += dx > 0 ? 1 : -1;
        go(target);
        setTimeout(() => { dragMoved = false; }, 0);
      }
    });

    // Filters
    const filters = Array.from(document.querySelectorAll('.filter'));
    function applyFilter(f) {
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
      all.forEach(s => { s.hidden = !(f === 'all' || (s.dataset.cats || '').split(/\s+/).includes(f)); });
      visible = all.filter(s => !s.hidden);
      buildDots();
      root.dataset.ready = '';
      track.scrollLeft = 0;
      requestAnimationFrame(() => { go(0, false); update(); });
    }
    filters.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));

    // Deep links from the skills section (data-goto="<slide id>")
    document.querySelectorAll('[data-goto]').forEach(a => a.addEventListener('click', () => {
      const id = a.getAttribute('data-goto');
      if (visible.every(s => s.dataset.id !== id)) applyFilter('all');
      setTimeout(() => go(visible.findIndex(s => s.dataset.id === id)), 350);
    }));

    buildDots();
    requestAnimationFrame(() => { go(0, false); update(); });
  }

  const run = () => { initCrosshair(); initTilt(); initTilt3D(); initMagnetic(); initHero3D(); initCapabilityMap(); initCarousel(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
