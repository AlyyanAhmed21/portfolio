/* Shared behaviour for every project portfolio page (LeadOps, AI Ops Hub, Restaurant,
   DineFlow, Voice Receptionist). Nav, reveal, lightbox, dropdown and FX live in js/site.js.

   Components
   - Gallery:  .gal-tabs[role=tablist] whose tabs carry data-src/-w/-h/-title/-cap/-alt and
               aria-controls -> a panel holding .gal-img, .gal-title, .gal-cap, .gal-count,
               .zoom (lightbox) and optional [data-gal-step="-1|1"] buttons. Swipe supported.
   - Tabs:     [data-tabs] containing [role=tab] buttons that show/hide their aria-controls panel.
   - Videos:   iframe.yt (YouTube, enablejsapi=1) pause when scrolled away or hidden;
               data-autoplay plays muted while mostly in view.
   - Stack:    .stack3d[data-tilt] screenshot stacks tilt toward the pointer. */
(function () {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;

  function arrowNav(tabs, i, e, select) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next = null;
    if (step) next = tabs[(i + step + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); select(next, true); }
  }

  /* ---------- Gallery ---------- */
  function initGalleries() {
    document.querySelectorAll('.gal-tabs[role="tablist"]').forEach(list => {
      const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      const panel = tabs.length && document.getElementById(tabs[0].getAttribute('aria-controls'));
      if (!panel) return;
      const img = panel.querySelector('.gal-img'), title = panel.querySelector('.gal-title');
      const cap = panel.querySelector('.gal-cap'), count = panel.querySelector('.gal-count');
      const zoom = panel.querySelector('.zoom');
      let index = Math.max(0, tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'));

      const select = (tab, focus) => {
        index = tabs.indexOf(tab);
        tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
        panel.setAttribute('aria-labelledby', tab.id);
        const d = tab.dataset;
        const apply = () => {
          if (img) { img.src = d.src; if (d.w) img.width = +d.w; if (d.h) img.height = +d.h; img.alt = d.alt || ''; img.classList.remove('swap'); }
          if (title) title.textContent = d.title || '';
          if (cap && d.cap) cap.innerHTML = d.cap;
          if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
          if (zoom) { zoom.setAttribute('data-lightbox', d.src); zoom.setAttribute('data-title', d.title || ''); }
        };
        if (reduceMotion || !img) apply(); else { img.classList.add('swap'); setTimeout(apply, 170); }
        if (focus) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      };
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => select(t));
        t.addEventListener('keydown', e => arrowNav(tabs, i, e, select));
      });
      panel.querySelectorAll('[data-gal-step]').forEach(b => b.addEventListener('click', () => {
        select(tabs[(index + parseInt(b.dataset.galStep, 10) + tabs.length) % tabs.length]);
      }));
      if (img) {
        let x0 = null;
        img.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
        img.addEventListener('touchend', e => {
          if (x0 === null) return;
          const dx = e.changedTouches[0].clientX - x0; x0 = null;
          if (Math.abs(dx) > 45) select(tabs[(index + (dx < 0 ? 1 : -1) + tabs.length) % tabs.length]);
        }, { passive: true });
      }
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(box => {
      const tabs = Array.from(box.querySelectorAll('[role="tab"]'));
      const select = (tab, focus) => {
        tabs.forEach(t => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
          const p = document.getElementById(t.getAttribute('aria-controls'));
          if (p) { p.hidden = !on; if (on && !reduceMotion) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); } }
        });
        if (focus) tab.focus();
        pauseHiddenVideos();
      };
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => select(t));
        t.addEventListener('keydown', e => arrowNav(tabs, i, e, select));
      });
    });
  }

  /* ---------- Videos ---------- */
  const send = (frame, func) => { try { frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*'); } catch (_) { /* ignore */ } };
  function pauseHiddenVideos() {
    document.querySelectorAll('iframe.yt').forEach(f => { if (!f.offsetParent) send(f, 'pauseVideo'); });
  }
  function initVideos() {
    const frames = Array.from(document.querySelectorAll('iframe.yt'));
    if (!frames.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      const f = en.target;
      if (en.isIntersecting && en.intersectionRatio >= 0.55) {
        if (f.hasAttribute('data-autoplay') && !reduceMotion) { send(f, 'mute'); send(f, 'playVideo'); }
      } else if (en.intersectionRatio < 0.3) send(f, 'pauseVideo');
    }), { threshold: [0, 0.3, 0.55, 0.8] });
    frames.forEach(f => io.observe(f));
  }

  /* ---------- Screenshot stack tilt ---------- */
  function initStackTilt() {
    if (reduceMotion || !fine) return;
    document.querySelectorAll('.stack3d[data-tilt], .hero-visual[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--rx', (((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2));
        el.style.setProperty('--ry', ((0.5 - (e.clientY - r.top) / r.height) * 6).toFixed(2));
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', 0); el.style.setProperty('--ry', 0); });
    });
  }

  /* ---------- Shared FX on common project-page surfaces ---------- */
  function initSurfaces() {
    if (!window.SiteFX) return;
    document.querySelectorAll('.features li, .mech li:not(.mech-links), .steps li, .rules li, .stack-row li, .info-card, .node, .persona, .tree-card').forEach(el => SiteFX.tilt(el, 8));
    document.querySelectorAll('.cs-actions .btn, .gal-step').forEach(el => SiteFX.magnetic(el));
  }

  const run = () => { initGalleries(); initTabs(); initVideos(); initStackTilt(); initSurfaces(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
