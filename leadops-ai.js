/* LeadOps AI 2.0 case study. Shared nav, reveal and lightbox are in js/site.js. */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Product gallery: tabs swap one large screenshot (image, title, caption, alt, lightbox) */
  function initGallery() {
    const tabs = Array.from(document.querySelectorAll('.gal-tabs [role="tab"]'));
    const panel = document.getElementById('gal-panel');
    if (!tabs.length || !panel) return;
    const img = panel.querySelector('.gal-img');
    const title = panel.querySelector('.gal-title');
    const cap = panel.querySelector('.gal-cap');
    const zoom = panel.querySelector('.zoom');

    const select = (tab, focus) => {
      tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      panel.setAttribute('aria-labelledby', tab.id);
      const apply = () => {
        img.src = tab.dataset.src; img.width = +tab.dataset.w; img.height = +tab.dataset.h; img.alt = tab.dataset.alt;
        title.textContent = tab.dataset.title; cap.innerHTML = tab.dataset.cap;
        zoom.setAttribute('data-lightbox', tab.dataset.src); zoom.setAttribute('data-title', tab.dataset.title);
        img.classList.remove('swap');
      };
      if (reduceMotion) apply(); else { img.classList.add('swap'); setTimeout(apply, 180); }
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        select(tabs[(i + step + tabs.length) % tabs.length], true);
      });
    });
  }

  /* Hero screenshot stack tilts toward the pointer */
  function initTilt() {
    const el = document.querySelector('.stack3d[data-tilt]');
    if (!el || reduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--rx', (((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2));
      el.style.setProperty('--ry', ((0.5 - (e.clientY - r.top) / r.height) * 6).toFixed(2));
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', 0); el.style.setProperty('--ry', 0); });
  }

  const run = () => { initGallery(); initTilt(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
