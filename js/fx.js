/* ==========================================================================
   ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN
   Motor de Interacción: Cabecera Adaptativa, Hero Cinematográfico, Pestañas y Scroll-Spy
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Cabecera adaptativa (transparente sobre foto -> porcelana al hacer scroll)
     ------------------------------------------------------------------------ */
  function initAdaptiveHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);

    let ticking = false;
    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 48);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 40 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Menú móvil limpio (<= 1100px)
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.textContent = open ? 'Cerrar ✕' : 'Menú ☰';
    }

    toggleBtn.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });

    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Pestañas editoriales con soporte de deep-link por hash (#id)
     ------------------------------------------------------------------------ */
  function initPageTabs() {
    const groups = Array.from(document.querySelectorAll('[data-tab-group]'));
    if (!groups.length) return;

    groups.forEach((group) => {
      const btns = Array.from(group.querySelectorAll('[data-tab-btn]'));
      const panels = Array.from(group.querySelectorAll('[data-tab-panel]'));
      if (!btns.length || !panels.length) return;

      function activate(tabId, updateHash) {
        let matched = false;
        btns.forEach((btn) => {
          const isTarget = btn.dataset.tabBtn === tabId;
          btn.classList.toggle('is-active', isTarget);
          btn.setAttribute('aria-selected', String(isTarget));
          if (isTarget) matched = true;
        });

        panels.forEach((panel) => {
          const isTarget = panel.dataset.tabPanel === tabId;
          panel.hidden = !isTarget;
        });

        if (matched && updateHash) {
          try {
            history.replaceState(null, '', `#${tabId}`);
          } catch (_) {}
        }

        window.dispatchEvent(new Event('resize'));
      }

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          activate(btn.dataset.tabBtn, true);
        });
      });

      function syncFromHash() {
        const hash = window.location.hash.replace(/^#/, '');
        if (!hash) return false;

        const direct = panels.find((p) => p.dataset.tabPanel === hash || p.id === hash);
        if (direct) {
          activate(direct.dataset.tabPanel, false);
          return true;
        }

        const innerTarget = document.getElementById(hash);
        if (innerTarget) {
          const parentPanel = innerTarget.closest('[data-tab-panel]');
          if (parentPanel) {
            activate(parentPanel.dataset.tabPanel, false);
            requestAnimationFrame(() => {
              innerTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            return true;
          }
        }
        return false;
      }

      if (!syncFromHash()) {
        const initialBtn = btns.find((b) => b.classList.contains('is-active')) || btns[0];
        if (initialBtn) activate(initialBtn.dataset.tabBtn, false);
      }

      window.addEventListener('hashchange', syncFromHash);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Spy en el índice lateral de Historia
     ------------------------------------------------------------------------ */
  function initTocScrollSpy() {
    const tocLinks = Array.from(document.querySelectorAll('.toc-links a[href^="#"]'));
    if (!tocLinks.length) return;

    const pairs = tocLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (!pairs.length) return;

    function updateActive() {
      const scrollY = window.scrollY + 170;
      let current = pairs[0];
      for (const pair of pairs) {
        if (pair.target.offsetTop <= scrollY) {
          current = pair;
        }
      }
      pairs.forEach((p) => p.link.classList.toggle('is-current', p === current));
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          updateActive();
          ticking = false;
        });
      },
      { passive: true }
    );
    updateActive();
  }

  /* ------------------------------------------------------------------------
     5. Hero cinematográfico full-bleed en Portada (4 escenas + auto-avance suave)
     ------------------------------------------------------------------------ */
  function initCinemaHero() {
    const imgEl = document.getElementById('hero-photo-img');
    const capEl = document.getElementById('hero-photo-cap');
    const counterEl = document.getElementById('hero-photo-counter');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const pillBtns = Array.from(document.querySelectorAll('[data-hero-scene]'));
    const heroEl = document.querySelector('.cinema-hero');
    if (!imgEl || !capEl) return;

    const scenes = [
      {
        src: 'assets/images/plaza-sanjuan-descarga.jpg',
        alt: 'Descargas de fusilería en la Plaza de San Juan Harria durante el Alarde de Irun',
        label: 'Plaza de San Juan Harria · Las descargas de la mañana'
      },
      {
        src: 'assets/images/arrancada-irun.jpg',
        alt: 'La Arrancada en la Cuesta de San Marcial a las 07:40 de la mañana',
        label: 'Cuesta de San Marcial · 07:40 h · La Arrancada'
      },
      {
        src: 'assets/images/cantinera-desfile.jpg',
        alt: 'Cantinera del Alarde Tradicional de San Marcial de Irun saludando con el abanico',
        label: 'Las 19 Cantineras · Emoción y corazón del 30 de junio'
      },
      {
        src: 'assets/images/ermita-san-marcial.jpg',
        alt: 'Ermita de San Marcial en la Peña de Aldabe sobre el valle del Bidasoa',
        label: 'Monte San Marcial · 12:00 h · Renovación del Voto de 1522'
      }
    ];

    let idx = 0;
    let timer = null;

    function render(immediate) {
      const s = scenes[idx];
      if (immediate) {
        imgEl.src = s.src;
        imgEl.alt = s.alt;
      } else {
        imgEl.style.opacity = '0.25';
        imgEl.style.transform = 'scale(1.07)';
        setTimeout(() => {
          imgEl.src = s.src;
          imgEl.alt = s.alt;
          imgEl.style.opacity = '1';
          imgEl.style.transform = 'scale(1.02)';
        }, 180);
      }
      capEl.textContent = s.label;
      if (counterEl) counterEl.textContent = `0${idx + 1} / 0${scenes.length}`;
      pillBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-pressed', String(i === idx));
      });
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAuto();
      timer = setInterval(() => {
        idx = (idx + 1) % scenes.length;
        render(false);
      }, 7000);
    }

    prevBtn?.addEventListener('click', () => {
      stopAuto();
      idx = (idx - 1 + scenes.length) % scenes.length;
      render(false);
    });

    nextBtn?.addEventListener('click', () => {
      stopAuto();
      idx = (idx + 1) % scenes.length;
      render(false);
    });

    pillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAuto();
        idx = Number(btn.dataset.heroScene) || 0;
        render(false);
      });
    });

    heroEl?.addEventListener('mouseenter', stopAuto);
    heroEl?.addEventListener('mouseleave', startAuto);

    render(true);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     6. Aparición suave al hacer scroll
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(document.querySelectorAll('.bento-tile, .volume-card, .pillar-item, .metric-cell'));
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el, i) => {
      el.classList.add('reveal-in');
      el.style.transitionDelay = `${(i % 4) * 55}ms`;
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAdaptiveHeader();
    initMobileNav();
    initPageTabs();
    initTocScrollSpy();
    initCinemaHero();
    initScrollReveal();

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  });
})();
