/* ==========================================================================
   ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN
   Interacciones Editoriales: Menú móvil, Pestañas, Scroll-Spy, Progreso y Portada
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Menú móvil limpio (<= 1080px)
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
     2. Barra fina de progreso de lectura en la cabecera
     ------------------------------------------------------------------------ */
  function initReadProgress() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);

    let ticking = false;
    function update() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 40 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     3. Pestañas editoriales con deep-link por hash (#id)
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
     4. Scroll-Spy en el índice lateral de los 5 Tomos de Historia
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
      const scrollY = window.scrollY + 160;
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
     5. Selector fotográfico editorial en la Portada (index.html)
     ------------------------------------------------------------------------ */
  function initHomePhotoSwitcher() {
    const imgEl = document.getElementById('hero-photo-img');
    const capEl = document.getElementById('hero-photo-cap');
    const counterEl = document.getElementById('hero-photo-counter');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    const pillBtns = Array.from(document.querySelectorAll('[data-hero-scene]'));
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
        label: 'Las 19 Cantineras · Corazón del Alarde Tradicional'
      },
      {
        src: 'assets/images/ermita-san-marcial.jpg',
        alt: 'Ermita de San Marcial en la Peña de Aldabe sobre el valle del Bidasoa',
        label: 'Monte San Marcial · 12:00 h · Renovación del Voto de 1522'
      }
    ];

    let idx = 0;

    function render() {
      const s = scenes[idx];
      imgEl.style.opacity = '0.35';
      setTimeout(() => {
        imgEl.src = s.src;
        imgEl.alt = s.alt;
        imgEl.style.opacity = '1';
      }, 110);
      capEl.textContent = s.label;
      if (counterEl) counterEl.textContent = `0${idx + 1} / 0${scenes.length}`;
      pillBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-pressed', String(i === idx));
      });
    }

    prevBtn?.addEventListener('click', () => {
      idx = (idx - 1 + scenes.length) % scenes.length;
      render();
    });

    nextBtn?.addEventListener('click', () => {
      idx = (idx + 1) % scenes.length;
      render();
    });

    pillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        idx = Number(btn.dataset.heroScene) || 0;
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     6. Aparición suave al hacer scroll (discreta y accesible)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(document.querySelectorAll('.directory-card, .volume-card, .pillar-item'));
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
      el.style.transitionDelay = `${(i % 3) * 55}ms`;
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initReadProgress();
    initPageTabs();
    initTocScrollSpy();
    initHomePhotoSwitcher();
    initScrollReveal();
  });
})();
