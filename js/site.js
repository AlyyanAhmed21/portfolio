/* Shared behaviour for every page using css/design-system.css:
   mobile navigation sheet, active-section indicator, reveal-on-scroll and lightbox. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile navigation sheet ---------- */
  function initNavSheet() {
    const toggle = document.querySelector('[data-nav-toggle]');
    const sheet = document.getElementById(toggle ? toggle.getAttribute('aria-controls') : '');
    if (!toggle || !sheet) return;

    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      sheet.hidden = !open;
      if (open) {
        const first = sheet.querySelector('a');
        if (first) first.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !sheet.hidden) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', e => {
      if (!sheet.hidden && !sheet.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  /* ---------- Active section indicator ---------- */
  function initActiveSection() {
    const links = Array.from(document.querySelectorAll('[data-nav-link]'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    const ids = [...new Set(links.map(a => a.getAttribute('href').slice(1)))];
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const visible = new Map();

    const update = () => {
      let best = null;
      let bestTop = Infinity;
      visible.forEach((isVisible, el) => {
        if (!isVisible) return;
        const top = Math.abs(el.getBoundingClientRect().top);
        if (top < bestTop) { bestTop = top; best = el; }
      });
      links.forEach(a => {
        if (best && a.getAttribute('href') === '#' + best.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };

    const io = new IntersectionObserver(entries => {
      entries.forEach(en => visible.set(en.target, en.isIntersecting));
      update();
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(s => io.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(el => io.observe(el));

    // Fail-safe: never leave content hidden. Reveal anything already scrolled past or
    // in view, and everything once the bottom of the page is reached.
    const sweep = () => {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      items.forEach(el => {
        if (el.classList.contains('in')) return;
        if (bottom || el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('in'); io.unobserve(el); }
      });
    };
    let t = 0;
    window.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sweep, 120); }, { passive: true });
    window.addEventListener('load', sweep);
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox]');
    if (!triggers.length) return;

    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-labelledby', 'lightbox-title');
    dlg.innerHTML =
      '<div class="lightbox-head"><span id="lightbox-title"></span>' +
      '<button type="button" class="lightbox-close" aria-label="Close enlarged image">✕</button></div>' +
      '<div class="lightbox-body"><img alt=""></div>';
    document.body.appendChild(dlg);

    const title = dlg.querySelector('#lightbox-title');
    const img = dlg.querySelector('img');
    let opener = null;

    const close = () => { if (dlg.open) dlg.close(); };
    dlg.querySelector('.lightbox-close').addEventListener('click', close);
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    dlg.addEventListener('close', () => { img.removeAttribute('src'); if (opener) opener.focus(); });

    triggers.forEach(btn => {
      btn.addEventListener('click', () => {
        opener = btn;
        const inner = btn.querySelector('img');
        img.src = btn.getAttribute('data-lightbox');
        img.alt = inner ? inner.alt : '';
        title.textContent = btn.getAttribute('data-title') || (inner ? inner.alt : '');
        dlg.classList.toggle('is-diagram', btn.hasAttribute('data-diagram'));
        dlg.classList.toggle('is-tall', btn.hasAttribute('data-tall'));
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else window.open(img.src, '_blank', 'noopener');
      });
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  const run = () => { initNavSheet(); initActiveSection(); initReveal(); initLightbox(); initYear(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
