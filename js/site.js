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

  /* ---------- Projects dropdown (nav) + matching list in the mobile sheet ---------- */
  const PROJECTS = [
    { href: 'leadops-ai.html', name: 'LeadOps AI 2.0', sub: 'AI lead qualification', icon: 'fa-wand-magic-sparkles' },
    { href: 'ai-operations-hub.html', name: 'AI Operations Hub', sub: 'Multi-agent · RAG', icon: 'fa-diagram-project' },
    { href: 'restaurant-ai.html', name: 'Restaurant Voice Agent', sub: 'Voice + WhatsApp · MCP', icon: 'fa-utensils' },
    { href: 'dineflow-whatsapp-ai.html', name: 'DineFlow AI', sub: 'WhatsApp ordering', icon: 'fa-comments' },
    { href: 'ai-voice-receptionist.html', name: 'AI Voice Receptionist', sub: 'Voice agent · tool calling', icon: 'fa-microphone-lines' }
  ];
  function initProjectsMenu() {
    const here = location.pathname.split('/').pop() || 'index.html';
    const item = p => `<a href="${p.href}"${p.href === here ? ' aria-current="page"' : ''}><span class="pm-ico" aria-hidden="true"><i class="fa-solid ${p.icon}"></i></span><span>${p.name}<small>${p.sub}</small></span></a>`;

    document.querySelectorAll('[data-proj-menu]').forEach(menu => {
      const btn = menu.querySelector('.proj-menu-btn');
      const list = menu.querySelector('.proj-menu-list');
      list.innerHTML = PROJECTS.map(item).join('') + '<a class="pm-all" href="index.html#projects"><span>All projects</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>';
      const links = () => Array.from(list.querySelectorAll('a'));
      const set = open => { btn.setAttribute('aria-expanded', String(open)); list.hidden = !open; };
      btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') !== 'true'; set(open); if (open) links()[0].focus(); });
      menu.addEventListener('keydown', e => {
        const ls = links(), i = ls.indexOf(document.activeElement);
        if (e.key === 'Escape') { set(false); btn.focus(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) set(true); ls[(i + 1) % ls.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); ls[(i - 1 + ls.length) % ls.length].focus(); }
      });
      document.addEventListener('click', e => { if (!menu.contains(e.target)) set(false); });
      menu.addEventListener('focusout', e => { if (!menu.contains(e.relatedTarget)) set(false); });
    });
    document.querySelectorAll('[data-sheet-projects]').forEach(box => {
      box.innerHTML = '<p>Projects</p>' + PROJECTS.map(p => `<a href="${p.href}"${p.href === here ? ' aria-current="true"' : ''}>${p.name}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`).join('');
    });
  }

  /* ---------- Adaptive glass: frost the nav only while it floats over dark media ---------- */
  function initAdaptiveGlass() {
    const nav = document.querySelector('.glass-nav');
    if (!nav || !document.elementsFromPoint) return;
    const DARK = '.plate, .video, .code-frame, .stack3d, .c-front, .verified, .btn-primary, .lightbox';
    let queued = false;
    const check = () => {
      queued = false;
      const r = nav.getBoundingClientRect();
      const y = r.top + r.height / 2;
      const xs = [0.12, 0.3, 0.5, 0.7, 0.88].map(f => r.left + r.width * f);
      const dark = xs.some(x => document.elementsFromPoint(x, y).some(el => !nav.contains(el) && el.closest && el.closest(DARK)));
      nav.classList.toggle('on-dark', dark);
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    check();
  }

  /* ---------- Shared 3D tilt + magnetic effects (window.SiteFX) ---------- */
  const fine = window.matchMedia('(pointer: fine)').matches;
  const SiteFX = {
    tilt(el, max) {
      if (reduceMotion || !fine || !el || el.classList.contains('tilt3d')) return;
      max = max || parseFloat(el.dataset.tilt3d) || 5;
      el.classList.add('tilt3d');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ty', ((x - 0.5) * max).toFixed(2) + 'deg');
        el.style.setProperty('--tx', ((0.5 - y) * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
    },
    magnetic(el) {
      if (reduceMotion || !fine || !el || el.classList.contains('magnetic')) return;
      el.classList.add('magnetic');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - (r.left + r.width / 2)) * 0.22).toFixed(1) + 'px');
        el.style.setProperty('--my', ((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
    }
  };
  window.SiteFX = SiteFX;
  function initFX() {
    document.querySelectorAll('[data-tilt3d]').forEach(el => SiteFX.tilt(el));
    document.querySelectorAll('[data-magnetic], .cv-control, .proj-menu-btn').forEach(el => SiteFX.magnetic(el));
  }

  const run = () => { initNavSheet(); initActiveSection(); initReveal(); initLightbox(); initYear(); initProjectsMenu(); initAdaptiveGlass(); initFX(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
