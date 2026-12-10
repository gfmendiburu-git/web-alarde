/* ==========================================================================
   ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN
   Motor de Interacción: Cabecera Adaptativa, Hero Cinematográfico, Pestañas y Scroll-Spy
   ========================================================================== */

(function () {
  'use strict';

  let fxPageAbort = null;
  let fxPageCleanups = [];
  let closeMobileNavFn = null;
  let closeGlobalSearchFn = null;
  let navigatePjaxFn = null;

  function registerFxCleanup(fn) {
    if (typeof fn === 'function') fxPageCleanups.push(fn);
  }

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
     2. Menú móvil limpio (<= 1160px)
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

    closeMobileNavFn = () => setOpen(false);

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

      window.addEventListener('hashchange', syncFromHash, fxPageAbort ? { signal: fxPageAbort.signal } : undefined);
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
      fxPageAbort ? { passive: true, signal: fxPageAbort.signal } : { passive: true }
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
    registerFxCleanup(stopAuto);
  }

  /* ------------------------------------------------------------------------
     6. Revelados cinematográficos (cortinas clip-path y aparición al scroll)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const curtainTargets = Array.from(document.querySelectorAll('.bento-tile, .page-hero-plate'));
    const riseTargets = Array.from(document.querySelectorAll('.volume-card, .pillar-item, .metric-cell'));
    const allTargets = [...curtainTargets, ...riseTargets];
    if (!allTargets.length) return;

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

    curtainTargets.forEach((el, i) => {
      el.classList.add('curtain-reveal');
      el.style.transitionDelay = `${(i % 3) * 65}ms`;
      io.observe(el);
    });

    riseTargets.forEach((el, i) => {
      el.classList.add('reveal-in');
      el.style.transitionDelay = `${(i % 4) * 55}ms`;
      io.observe(el);
    });

    registerFxCleanup(() => io.disconnect());
  }

  /* ------------------------------------------------------------------------
     6b. Escenario vivo «Teatro Nocturno»: brasas de antorcha, pólvora y foco teatral
     ------------------------------------------------------------------------ */
  function initNocturneEmbers() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const host = document.querySelector('.nocturne-hero') || document.querySelector('.page-hero');
    if (!host) return;

    let canvas = host.querySelector('.nocturne-embers-canvas');
    let injected = false;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'nocturne-embers-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(canvas);
      injected = true;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isHome = host.classList.contains('nocturne-hero');
    const count = isHome ? 64 : 28;
    let w = 0;
    let h = 0;
    let rafId = null;
    let alive = true;
    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnEmber(randomY) {
      const isCrimson = Math.random() < 0.38;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 10 + Math.random() * 80,
        r: isHome ? 1.1 + Math.random() * 2.9 : 0.9 + Math.random() * 2.1,
        vy: -(0.32 + Math.random() * 0.92),
        vx: (Math.random() - 0.5) * 0.38,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.012 + Math.random() * 0.022,
        flickerPhase: Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.62,
        color: isCrimson ? [255, 56, 86] : [245, 204, 122]
      };
    }

    resize();
    const embers = Array.from({ length: count }, () => spawnEmber(true));

    function onPointerMove(e) {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (isHome) {
        const nx = pointer.x / Math.max(1, rect.width);
        const ny = pointer.y / Math.max(1, rect.height);
        host.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        host.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
        host.style.setProperty('--mx-n', ((nx - 0.5) * 2).toFixed(3));
        host.style.setProperty('--my-n', ((ny - 0.5) * 2).toFixed(3));
      }
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    const sig = fxPageAbort ? { signal: fxPageAbort.signal } : undefined;
    window.addEventListener('resize', resize, sig);
    host.addEventListener('pointermove', onPointerMove, sig);
    host.addEventListener('pointerleave', onPointerLeave, sig);

    function frame() {
      if (!alive) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.driftPhase += p.driftSpeed;
        p.flickerPhase += 0.06;

        let pushX = 0;
        let pushY = 0;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const force = (1 - dist / 160) * 0.85;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force * 0.5;
          }
        }

        p.x += p.vx + Math.sin(p.driftPhase) * 0.35 + pushX;
        p.y += p.vy + pushY;

        if (p.y < -20 || p.x < -30 || p.x > w + 30) {
          embers[i] = spawnEmber(false);
          continue;
        }

        const edgeFade = Math.min(1, p.y / (h * 0.28), (h - p.y + 40) / 100);
        const flicker = 0.72 + Math.sin(p.flickerPhase) * 0.28;
        const a = Math.max(0, Math.min(1, p.alpha * edgeFade * flicker));
        const [r, g, b] = p.color;

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.4);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a})`);
        glow.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${(a * 0.45).toFixed(3)})`);
        glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    registerFxCleanup(() => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (injected && canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6c. Inclinación 3D táctil + brillo especular reactivo al ratón
     ------------------------------------------------------------------------ */
  function initTiltCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cards = Array.from(document.querySelectorAll('[data-tilt-card], .volume-card'));
    if (!cards.length) return;

    const sig = fxPageAbort ? { signal: fxPageAbort.signal } : undefined;

    cards.forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / Math.max(1, rect.width);
          const y = (e.clientY - rect.top) / Math.max(1, rect.height);
          const rx = (0.5 - y) * 6.5;
          const ry = (x - 0.5) * 7.5;
          card.style.setProperty('--px', `${(x * 100).toFixed(1)}%`);
          card.style.setProperty('--py', `${(y * 100).toFixed(1)}%`);
          card.style.transform = `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        },
        sig
      );

      card.addEventListener(
        'pointerleave',
        () => {
          card.style.transform = '';
        },
        sig
      );
    });
  }

  /* ------------------------------------------------------------------------
     7. Selector de ambiente (Teatro Nocturno por defecto / Modo Día Editorial)
     ------------------------------------------------------------------------ */
  function initThemeAndHeaderTools() {
    const meta = document.querySelector('.site-header-meta');
    if (!meta) return;

    const THEME_KEY = 'alarde_theme_v3';
    const toolsWrap = document.createElement('div');
    toolsWrap.className = 'header-tools';

    // Botón Buscador Global
    const searchBtn = document.createElement('button');
    searchBtn.type = 'button';
    searchBtn.id = 'global-search-trigger';
    searchBtn.className = 'header-tool-btn header-tool-btn--search';
    searchBtn.setAttribute('aria-label', 'Abrir buscador global de la web (Ctrl+K)');
    searchBtn.innerHTML =
      '<span aria-hidden="true">⌕</span><span class="header-tool-label">Buscar</span><span class="header-tool-kbd" aria-hidden="true">⌘K</span>';

    // Botón Selector de Ambiente
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.id = 'theme-toggle-btn';
    themeBtn.className = 'header-tool-btn header-tool-btn--icon';

    function syncThemeUI() {
      const isDark = document.documentElement.dataset.theme === 'dark';
      themeBtn.innerHTML = isDark ? '<span aria-hidden="true">☀</span>' : '<span aria-hidden="true">☾</span>';
      themeBtn.title = isDark ? 'Volver a Modo Claro' : 'Cambiar a Modo Oscuro';
      themeBtn.setAttribute('aria-label', themeBtn.title);
      themeBtn.setAttribute('aria-pressed', String(isDark));
    }

    themeBtn.addEventListener('click', () => {
      const nextDark = document.documentElement.dataset.theme !== 'dark';
      if (nextDark) {
        document.documentElement.dataset.theme = 'dark';
      } else {
        delete document.documentElement.dataset.theme;
      }
      try {
        localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
      } catch (_) {}
      syncThemeUI();
    });

    syncThemeUI();
    toolsWrap.appendChild(searchBtn);
    toolsWrap.appendChild(themeBtn);

    const toggleBtn = document.getElementById('nav-toggle');
    if (toggleBtn) {
      meta.insertBefore(toolsWrap, toggleBtn);
    } else {
      meta.appendChild(toolsWrap);
    }
  }

  /* ------------------------------------------------------------------------
     8. Buscador Global Instantáneo (⌘K / Ctrl+K) en toda la web (~630 registros)
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const trigger = document.getElementById('global-search-trigger');
    if (!trigger) return;

    function norm(s) {
      return String(s || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
    }

    function esc(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function highlightText(text, terms) {
      const safe = esc(text);
      if (!terms.length) return safe;
      // Highlight matching ASCII/accent-insensitive spans safely
      const escapedTerms = terms
        .filter((t) => t.length >= 2)
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      if (!escapedTerms.length) return safe;
      try {
        const re = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
        return safe.replace(re, '<mark class="gsearch-mark">$1</mark>');
      } catch (_) {
        return safe;
      }
    }

    function flashHashTarget() {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      const el = document.getElementById(hash);
      if (!el) return;
      el.hidden = false;
      const panel = el.closest('[data-tab-panel]');
      if (panel && panel.hidden) {
        const btn = document.querySelector(`[data-tab-btn="${panel.dataset.tabPanel}"]`);
        if (btn) btn.click();
      }
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.remove('is-search-hit');
        void el.offsetWidth;
        el.classList.add('is-search-hit');
        setTimeout(() => el.classList.remove('is-search-hit'), 2200);
      });
    }

    window.addEventListener('hashchange', flashHashTarget);
    if (window.location.hash) setTimeout(flashHashTarget, 220);

    let index = null;
    let indexLoading = false;
    let selectedIdx = 0;
    let activeCat = 'all';
    let rendered = [];

    const CATEGORIES = [
      { id: 'all', label: 'Todo' },
      { id: 'historia', label: 'Historia' },
      { id: 'anecdotario', label: '50 Anécdotas' },
      { id: 'composicion', label: 'Compañías' },
      { id: 'musica', label: 'Música' },
      { id: 'cantineras', label: 'Cantineras' },
      { id: 'glosario', label: 'Glosario' },
      { id: 'fuentes', label: 'Fuentes' }
    ];

    const QUICK_SUGGESTIONS = [
      '1522',
      'Pozuelo',
      '1937',
      '1976',
      'Dunboa',
      'Alustiza',
      'Fagina',
      '13 huevos'
    ];

    const FEATURED_ITEMS = [
      { title: '50 Anécdotas Documentadas del Alarde (con buscador)', sub: 'Del siglo XVI al XXI: cañón de madera, Pozuelo 1928, Frontón Moderno 1937, Makatza, calabozo de 1939 y barrios', tag: 'Anécdotas', cat: 'anecdotario', url: 'historia-anecdotario.html', prio: 4 },
      { title: 'Tradiciones, Ciclo Anual, Suspensiones y Glosario A–Z', sub: 'De abril a otoño, origen de las cantinières, 13 huevos, todas las suspensiones y 24 términos iruneses', tag: 'Tradiciones', cat: 'historia', url: 'historia-tradiciones.html', prio: 4 },
      { title: 'I Batalla de San Marcial (1522) y II Batalla (1813)', sub: 'Peña de Aldabe, Voto, 400 antorchas, Garibay vs. Anglería, independencia de 1766 y Ermita', tag: 'Historia', cat: 'historia', url: 'historia-1522.html#cap-1', prio: 4 },
      { title: 'Milicias Forales, 1793, 1849, 1881 y Siglo XX (1901–1975)', sub: 'Alarde de 1793, carro blindado de 1874, EL ALARDE (1919), Programa 1936, Interés Turístico 1968 y carrozas', tag: 'Historia', cat: 'historia', url: 'historia-foral.html#cap-1', prio: 4 },
      { title: '1976, Conflicto de 1996, Dunboa 1997 y V Centenario', sub: 'Protesta silenciosa de 1976, recorrido alternativo de 1997, autogestión y actualidad 2026', tag: 'Historia', cat: 'historia', url: 'historia-contemporanea.html#cap-1', prio: 4 },
      { title: 'Las 15 Compañías de Infantería y 5 Unidades Restringidas', sub: 'Biografías, capitanes récord (Alustiza 46, Txantxot 33, Lecuona 32), indumentaria, Remington y desaparecidas', tag: 'Composición', cat: 'composicion', url: 'composicion.html#historia-companias', prio: 4 },
      { title: 'Las 12 Marchas, Banda de 1708, Directores y Cornetines', sub: 'Repertorio del 30 de junio, Apolinar Gal Gainza, Fondo Eresbil A014, Tambores Mayores y Cornetines (1900–2026)', tag: 'Música', cat: 'musica', url: 'musica.html', prio: 4 },
      { title: 'Salón de las Cantineras (221 fichas) y Recorrido del 30 de Junio', sub: 'Buscador por nombre, año y compañía · Arrancada, Plaza San Juan, Juncal, Monte y Revista de Armas', tag: 'Cantineras', cat: 'cantineras', url: 'cantineras.html', prio: 4 },
      { title: 'Repertorio Completo de Fuentes y Bibliografía (171 enlaces)', sub: 'Archivo Municipal de Irun, Programas PDF (1906–1986), Eresbil, Cofradía Anaka, Veteranos, prensa y libros', tag: 'Fuentes', cat: 'fuentes', url: 'fuentes.html', prio: 4 }
    ];

    function buildIndex() {
      const items = [];
      const seenUrls = new Set();

      // 1. Índice exhaustivo auto-generado de todas las páginas HTML (298+ entradas)
      if (Array.isArray(window.ALARDE_SEARCH_INDEX)) {
        window.ALARDE_SEARCH_INDEX.forEach((raw) => {
          items.push({
            title: raw.t,
            sub: raw.s,
            tag: raw.g,
            cat: raw.c,
            url: raw.u,
            prio: raw.p || 1,
            _t: norm(raw.t),
            _s: norm(raw.s),
            _hay: raw.k || norm(`${raw.t} ${raw.s} ${raw.g}`)
          });
          seenUrls.add(raw.u + '|' + norm(raw.t));
        });
      }

      // 2. Datos estructurados de window.ALARDE_DATA (Generales, Comandantes, Directores, Marchas, Cantineras, Desaparecidas)
      const D = window.ALARDE_DATA;
      if (D) {
        (D.MARCHES || []).forEach((m) => {
          const entry = {
            title: m.title,
            sub: `${m.time || '30 de junio'} · ${m.place || ''} · ${m.performers || ''}`,
            tag: 'Marcha',
            cat: 'musica',
            url: 'musica.html#marchas',
            prio: 3
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${entry.sub} ${m.description || ''} ${m.author || ''} musica`)
          });
        });

        (D.DIRECTORES_BANDA || []).forEach((d) => {
          const entry = {
            title: `Director ${d.name} (${d.years})`,
            sub: d.note || 'Director de la Banda de Música del Alarde de Irun',
            tag: 'Director',
            cat: 'musica',
            url: 'musica.html#directores',
            prio: 2
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${entry.sub} banda musica director`)
          });
        });

        (D.GENERALES_HISTORICOS || []).forEach((g) => {
          const entry = {
            title: `General ${g.name} (${g.years || ''})`,
            sub: g.note || g.notes || 'Mando supremo del Alarde de San Marcial de Irun',
            tag: 'General',
            cat: 'historia',
            url: 'historia-instituciones.html#cap-4',
            prio: 3
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${entry.sub} general mando`)
          });
        });

        (D.COMANDANTES_HISTORICOS || []).forEach((c) => {
          const entry = {
            title: `Comandante ${c.name} (${c.years || ''})`,
            sub: c.note || c.notes || 'Comandante de Infantería del Alarde de Irun',
            tag: 'Comandante',
            cat: 'historia',
            url: 'historia-instituciones.html#cap-5',
            prio: 3
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${entry.sub} comandante infanteria`)
          });
        });

        (D.COMPANIAS_DESAPARECIDAS || []).forEach((v) => {
          const detailsPlain = (v.details || []).join(' ').replace(/<[^>]+>/g, '');
          const entry = {
            title: `${v.name} (${v.years})`,
            sub: v.desc,
            tag: 'Desaparecida',
            cat: 'composicion',
            url: v.id ? `composicion.html#${v.id}` : 'composicion.html#companias-desaparecidas',
            prio: 3
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${v.type || ''} ${entry.sub} ${detailsPlain} compania desaparecida historica`)
          });
        });

        (D.CANTINERAS || []).forEach((ct) => {
          const entry = {
            title: `${ct.name} (${ct.year})`,
            sub: `Cantinera · ${ct.company}`,
            tag: 'Cantinera',
            cat: 'cantineras',
            url: `cantineras.html?q=${encodeURIComponent(ct.name)}`,
            prio: 2
          };
          items.push({
            ...entry,
            _t: norm(entry.title),
            _s: norm(entry.sub),
            _hay: norm(`${entry.title} ${entry.sub} cantinera`)
          });
        });
      }

      return items;
    }

    function ensureSearchIndexLoaded(cb) {
      if (Array.isArray(window.ALARDE_SEARCH_INDEX)) {
        if (!index) index = buildIndex();
        cb();
        return;
      }
      if (indexLoading) {
        setTimeout(() => ensureSearchIndexLoaded(cb), 60);
        return;
      }
      indexLoading = true;
      const script = document.createElement('script');
      script.src = 'js/search-index.js?v=29';
      script.onload = () => {
        indexLoading = false;
        index = buildIndex();
        cb();
      };
      script.onerror = () => {
        indexLoading = false;
        if (!index) index = buildIndex();
        cb();
      };
      document.head.appendChild(script);
    }

    const backdrop = document.createElement('div');
    backdrop.className = 'gsearch-backdrop';
    backdrop.id = 'global-search-modal';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Buscador global del Alarde de San Marcial de Irun');
    backdrop.innerHTML = `
      <div class="gsearch-dialog">
        <div class="gsearch-input-row">
          <span class="gsearch-icon" aria-hidden="true">⌕</span>
          <input type="search" id="gsearch-input" class="gsearch-input" placeholder="Busca en toda la web: 1522, Pozuelo, Alustiza, 1937, cantineras, marchas, glosario…" autocomplete="off" />
          <button type="button" class="gsearch-close" id="gsearch-close">ESC</button>
        </div>
        <div class="gsearch-cats" id="gsearch-cats" role="tablist" aria-label="Filtrar resultados por sección">
          ${CATEGORIES.map(
            (c, i) => `<button type="button" class="gsearch-cat-btn ${i === 0 ? 'is-active' : ''}" data-gcat="${c.id}">${c.label}</button>`
          ).join('')}
        </div>
        <div class="gsearch-results" id="gsearch-results" role="listbox"></div>
        <div class="gsearch-footer">
          <span>↑ ↓ navegar · Enter abrir · Esc cerrar</span>
          <span id="gsearch-stats">Cargando archivo completo…</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const inputEl = backdrop.querySelector('#gsearch-input');
    const catsEl = backdrop.querySelector('#gsearch-cats');
    const resultsEl = backdrop.querySelector('#gsearch-results');
    const statsEl = backdrop.querySelector('#gsearch-stats');
    const closeBtn = backdrop.querySelector('#gsearch-close');

    function scoreItem(it, q, terms) {
      if (!terms.every((t) => it._hay.includes(t))) return -1;
      let score = (it.prio || 1) * 4;
      if (it._t === q) score += 140;
      else if (it._t.includes(q)) score += 90;
      else if (terms.every((t) => it._t.includes(t))) score += 55;
      else if (terms.some((t) => it._t.includes(t))) score += 25;
      if (it._s.includes(q)) score += 30;
      else if (terms.every((t) => it._s.includes(t))) score += 18;
      return score;
    }

    function renderList(query) {
      if (!index) index = buildIndex();
      const q = norm(query);
      const terms = q ? q.split(/\s+/).filter(Boolean) : [];
      let matches = [];
      let totalMatches = 0;

      if (!q && activeCat === 'all') {
        matches = FEATURED_ITEMS;
        totalMatches = index.length;
      } else if (!q) {
        matches = index.filter((it) => it.cat === activeCat).slice(0, 28);
        totalMatches = index.filter((it) => it.cat === activeCat).length;
      } else {
        const pool = activeCat === 'all' ? index : index.filter((it) => it.cat === activeCat);
        const scored = [];
        for (let i = 0; i < pool.length; i++) {
          const sc = scoreItem(pool[i], q, terms);
          if (sc >= 0) scored.push({ it: pool[i], sc });
        }
        scored.sort((a, b) => b.sc - a.sc);
        totalMatches = scored.length;
        matches = scored.slice(0, 32).map((x) => x.it);
      }

      rendered = matches;
      selectedIdx = 0;

      if (!matches.length) {
        resultsEl.innerHTML =
          '<div class="gsearch-empty">Sin coincidencias en esta sección. Prueba a pulsar <strong>«Todo»</strong> o buscar un año (1522, 1937, 1976, 1997), una compañía (San Miguel, Uranzu, Bidasoa), una marcha (Fagina, Joló) o un nombre.</div>';
        statsEl.textContent = '0 resultados';
        return;
      }

      const quickBar = !q
        ? `<div class="gsearch-quick-row"><span class="gsearch-quick-label">Sugerencias:</span>${QUICK_SUGGESTIONS.map(
            (s) => `<button type="button" class="gsearch-quick-chip" data-gquick="${esc(s)}">${esc(s)}</button>`
          ).join('')}</div>`
        : '';

      const heading = q
        ? `${totalMatches} ${totalMatches === 1 ? 'resultado' : 'resultados'} para «${esc(query)}»`
        : activeCat === 'all'
        ? 'Accesos directos al archivo completo de Irun'
        : `Sección: ${CATEGORIES.find((c) => c.id === activeCat)?.label || activeCat}`;

      resultsEl.innerHTML =
        quickBar +
        `<div class="gsearch-group-label">${heading}</div>` +
        matches
          .map(
            (it, i) => `
          <a href="${esc(it.url)}" class="gsearch-item ${i === 0 ? 'is-selected' : ''}" data-gidx="${i}" role="option">
            <span class="gsearch-item-body">
              <span class="gsearch-item-title">${highlightText(it.title, terms)}</span>
              <span class="gsearch-item-sub">${highlightText(it.sub, terms)}</span>
            </span>
            <span class="gsearch-item-tag">${esc(it.tag)}</span>
          </a>
        `
          )
          .join('');

      statsEl.textContent = q
        ? `Mostrando ${matches.length} de ${totalMatches} resultados`
        : `${index.length} registros indexados en toda la web`;
    }

    function updateSelection() {
      const els = resultsEl.querySelectorAll('.gsearch-item');
      els.forEach((el, i) => {
        el.classList.toggle('is-selected', i === selectedIdx);
        if (i === selectedIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function navigateToResult(targetUrl) {
      closeModal();
      const targetObj = new URL(targetUrl, window.location.href);
      const samePath = targetObj.pathname === window.location.pathname && targetObj.search === window.location.search;
      if (samePath && targetObj.hash) {
        if (window.location.hash !== targetObj.hash) {
          window.location.hash = targetObj.hash;
        } else {
          flashHashTarget();
        }
        return;
      }
      if (typeof navigatePjaxFn === 'function') {
        navigatePjaxFn(targetUrl, true);
      } else {
        window.location.href = targetUrl;
      }
    }

    function openModal() {
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      renderList(inputEl.value);
      setTimeout(() => inputEl.focus(), 40);
      ensureSearchIndexLoaded(() => renderList(inputEl.value));
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    closeGlobalSearchFn = closeModal;

    trigger.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    catsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gcat]');
      if (!btn) return;
      activeCat = btn.dataset.gcat || 'all';
      catsEl.querySelectorAll('[data-gcat]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderList(inputEl.value);
      inputEl.focus();
    });

    resultsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-gquick]');
      if (chip) {
        inputEl.value = chip.dataset.gquick || '';
        activeCat = 'all';
        catsEl.querySelectorAll('[data-gcat]').forEach((b) => b.classList.toggle('is-active', b.dataset.gcat === 'all'));
        renderList(inputEl.value);
        inputEl.focus();
        return;
      }
      const item = e.target.closest('.gsearch-item');
      if (item) {
        e.preventDefault();
        navigateToResult(item.getAttribute('href'));
      }
    });

    inputEl.addEventListener('input', () => renderList(inputEl.value));

    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (rendered.length) {
          selectedIdx = (selectedIdx + 1) % rendered.length;
          updateSelection();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (rendered.length) {
          selectedIdx = (selectedIdx - 1 + rendered.length) % rendered.length;
          updateSelection();
        }
      } else if (e.key === 'Enter' && rendered[selectedIdx]) {
        e.preventDefault();
        navigateToResult(rendered[selectedIdx].url);
      }
    });

    document.addEventListener('keydown', (e) => {
      const isK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      if (isK) {
        e.preventDefault();
        if (backdrop.classList.contains('is-open')) closeModal();
        else openModal();
        return;
      }
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
        return;
      }
      if (
        e.key === '/' &&
        !backdrop.classList.contains('is-open') &&
        !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')
      ) {
        e.preventDefault();
        openModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8b. Acordeón Cinematográfico de 6 Monolitos (Portada)
     ------------------------------------------------------------------------ */
  function initCinemaAccordion() {
    const acc = document.getElementById('cinema-accordion');
    if (!acc) return;
    const blades = Array.from(acc.querySelectorAll('[data-acc-blade]'));
    if (!blades.length) return;

    const sig = fxPageAbort ? { signal: fxPageAbort.signal } : undefined;
    const isFine = window.matchMedia('(pointer: fine)').matches;

    function openBlade(target) {
      blades.forEach((b) => b.classList.toggle('is-open', b === target));
    }

    blades.forEach((blade) => {
      if (isFine) {
        blade.addEventListener('pointerenter', () => openBlade(blade), sig);
      }
      blade.addEventListener(
        'click',
        (e) => {
          if (e.target.closest('a')) return;
          openBlade(blade);
        },
        sig
      );
    });
  }

  /* ------------------------------------------------------------------------
     8c. Botones Magnéticos + Halo de Cursor Suave (escritorio)
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const btns = Array.from(document.querySelectorAll('[data-magnetic]'));
    if (!btns.length) return;
    const sig = fxPageAbort ? { signal: fxPageAbort.signal } : undefined;

    btns.forEach((btn) => {
      btn.addEventListener(
        'pointermove',
        (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        sig
      );
      btn.addEventListener(
        'pointerleave',
        () => {
          btn.style.transform = '';
        },
        sig
      );
    });
  }

  function initMagneticCursor() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = document.createElement('div');
    ring.className = 'nocturne-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;

    document.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
          visible = true;
          ring.classList.add('is-visible');
        }
        const interactive = e.target && e.target.closest('a, button, [data-tilt-card], .acc-blade, .dial-node, .film-frame');
        ring.classList.toggle('is-hover', Boolean(interactive));
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      visible = false;
      ring.classList.remove('is-visible');
    });

    function tick() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     8d. Reproductor Flotante Persistente («Banda Sonora del Alarde»)
         No se corta al navegar entre páginas gracias a PJAX
     ------------------------------------------------------------------------ */
  function initSoundtrackDock() {
    const marches = (window.ALARDE_DATA && Array.isArray(window.ALARDE_DATA.MARCHES) && window.ALARDE_DATA.MARCHES) || [];
    if (!marches.length) return;

    const dock = document.createElement('aside');
    dock.className = 'soundtrack-dock';
    dock.id = 'soundtrack-dock';
    dock.setAttribute('aria-label', 'Banda Sonora persistente del Alarde de Irun');
    dock.innerHTML = `
      <button type="button" class="sd-play-btn" id="sd-play-btn" aria-label="Reproducir o pausar marcha">▶</button>
      <div class="sd-info">
        <span class="sd-eyebrow">Banda Sonora · Irun</span>
        <span class="sd-title" id="sd-title">${marches[0].title}</span>
      </div>
      <span class="sd-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <button type="button" class="sd-step-btn" id="sd-prev-btn" aria-label="Marcha anterior">‹</button>
      <button type="button" class="sd-step-btn" id="sd-next-btn" aria-label="Siguiente marcha">›</button>
    `;
    document.body.appendChild(dock);

    const playBtn = dock.querySelector('#sd-play-btn');
    const titleEl = dock.querySelector('#sd-title');
    const prevBtn = dock.querySelector('#sd-prev-btn');
    const nextBtn = dock.querySelector('#sd-next-btn');

    const audio = new Audio();
    audio.preload = 'none';

    let trackIdx = 0;
    let isPlaying = false;
    let currentUrl = marches[0].audio || '';

    function syncUI() {
      dock.classList.toggle('is-playing', isPlaying);
      if (playBtn) playBtn.textContent = isPlaying ? '❚❚' : '▶';
      const heroBtn = document.getElementById('hero-soundtrack-btn');
      if (heroBtn) {
        heroBtn.classList.toggle('is-playing', isPlaying);
        heroBtn.innerHTML = isPlaying
          ? '<span aria-hidden="true">❚❚</span> Pausar Banda Sonora'
          : '<span aria-hidden="true">♫</span> Escuchar Banda Sonora';
      }
      const wheelBtn = document.getElementById('wheel-play-btn');
      if (wheelBtn) {
        const same = isPlaying && wheelBtn.dataset.audio && wheelBtn.dataset.audio === currentUrl;
        wheelBtn.classList.toggle('is-playing', Boolean(same));
        const label = wheelBtn.dataset.label || 'marcha';
        wheelBtn.innerHTML = same
          ? `<span aria-hidden="true">❚❚</span> Pausar <em>${label}</em>`
          : `<span aria-hidden="true">▶</span> Escuchar <em>${label}</em>`;
      }
    }

    async function playUrl(url, customTitle) {
      if (!url) return;
      if (isPlaying && currentUrl === url) {
        audio.pause();
        isPlaying = false;
        syncUI();
        return;
      }
      const matchIdx = marches.findIndex((m) => m.audio === url);
      if (matchIdx !== -1) trackIdx = matchIdx;
      currentUrl = url;
      if (titleEl) titleEl.textContent = customTitle || (marches[trackIdx] ? marches[trackIdx].title : 'Marcha del Alarde');

      try {
        if (audio.getAttribute('src') !== url) {
          audio.src = url;
        }
        await audio.play();
        isPlaying = true;
      } catch (_) {
        isPlaying = false;
      }
      syncUI();
    }

    function playIndex(nextIdx) {
      trackIdx = (nextIdx + marches.length) % marches.length;
      const m = marches[trackIdx];
      currentUrl = m.audio || '';
      if (titleEl) titleEl.textContent = m.title;
      audio.src = currentUrl;
      audio
        .play()
        .then(() => {
          isPlaying = true;
          syncUI();
        })
        .catch(() => {
          isPlaying = false;
          syncUI();
        });
    }

    function toggleDefault() {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        syncUI();
      } else {
        playUrl(currentUrl || marches[trackIdx].audio, marches[trackIdx].title);
      }
    }

    function stop() {
      audio.pause();
      isPlaying = false;
      syncUI();
    }

    audio.addEventListener('ended', () => playIndex(trackIdx + 1));

    playBtn.addEventListener('click', toggleDefault);
    prevBtn.addEventListener('click', () => playIndex(trackIdx - 1));
    nextBtn.addEventListener('click', () => playIndex(trackIdx + 1));

    window.ALARDE_SOUNDTRACK = {
      playUrl,
      toggleDefault,
      stop,
      syncUI,
      isPlaying: () => isPlaying,
      currentUrl: () => currentUrl
    };
  }

  /* ------------------------------------------------------------------------
     9. Re-inicialización de módulos FX por página y sincronización de menú
     ------------------------------------------------------------------------ */
  function reinitFxForPage() {
    if (fxPageAbort) {
      try {
        fxPageAbort.abort();
      } catch (_) {}
    }
    fxPageCleanups.forEach((fn) => {
      try {
        fn();
      } catch (_) {}
    });
    fxPageCleanups = [];
    fxPageAbort = typeof AbortController !== 'undefined' ? new AbortController() : null;

    initPageTabs();
    initTocScrollSpy();
    initCinemaHero();
    initScrollReveal();
    initNocturneEmbers();
    initTiltCards();
    initCinemaAccordion();
    initMagneticButtons();
    if (typeof window.ALARDE_MOUNT_WEBGL === 'function') {
      window.ALARDE_MOUNT_WEBGL();
    }
    if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.syncUI === 'function') {
      window.ALARDE_SOUNDTRACK.syncUI();
    }
  }

  function syncActiveNav(pathname) {
    const file = (pathname.split('/').pop() || 'index.html').toLowerCase();
    const activeTarget = file.startsWith('historia-') ? 'historia.html' : file;

    document.querySelectorAll('.site-nav a, .mobile-drawer-links a').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      const isMatch = href === activeTarget || (activeTarget === '' && href === 'index.html');
      link.classList.toggle('is-active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    document.querySelectorAll('.site-footer a[href]').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      if (href === file) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ------------------------------------------------------------------------
     10. Navegación fluida sin recarga (Fundido cinematográfico limpio + PJAX)
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    html.classList.remove('is-entering');
    try {
      sessionStorage.removeItem('alarde_nav_tr');
    } catch (_) {}

    const bar = document.createElement('div');
    bar.className = 'pjax-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let isNavigating = false;
    const normPath = (p) => (p && p.endsWith('/') ? `${p}index.html` : p || '/index.html');
    let lastPathSearch = normPath(window.location.pathname) + window.location.search;

    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function navigatePjax(rawUrl, pushHistory = true) {
      let dest;
      try {
        dest = new URL(rawUrl, window.location.href);
      } catch (_) {
        return;
      }

      if (dest.origin !== window.location.origin) {
        window.location.href = dest.href;
        return;
      }

      const fileName = (dest.pathname.split('/').pop() || 'index.html').toLowerCase();
      if (!fileName.endsWith('.html')) {
        window.location.href = dest.href;
        return;
      }

      // Si es exactamente la misma página y búsqueda, solo gestiona el ancla
      if (normPath(dest.pathname) === normPath(window.location.pathname) && dest.search === window.location.search) {
        if (closeGlobalSearchFn) closeGlobalSearchFn();
        if (closeMobileNavFn) closeMobileNavFn();
        if (dest.hash) {
          const targetEl = document.getElementById(dest.hash.slice(1));
          if (targetEl) targetEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }
        return;
      }

      if (isNavigating) return;
      isNavigating = true;

      if (closeGlobalSearchFn) closeGlobalSearchFn();
      if (closeMobileNavFn) closeMobileNavFn();
      document.body.style.overflow = '';

      const curMain = document.querySelector('main');
      if (!reduced) {
        bar.classList.add('is-active');
        bar.style.width = '58%';
        if (curMain) curMain.classList.add('is-pjax-out');
      }

      try {
        const fetchPromise = fetch(dest.href, { credentials: 'same-origin' }).then((resp) => {
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          return resp.text();
        });

        const [htmlText] = await Promise.all([fetchPromise, reduced ? Promise.resolve() : wait(135)]);

        const parsed = new DOMParser().parseFromString(htmlText, 'text/html');
        const curHeader = document.querySelector('.site-header');
        const curFooter = document.querySelector('.site-footer');
        const newHeader = parsed.querySelector('.site-header');
        const newFooter = parsed.querySelector('.site-footer');

        if (!curHeader || !curFooter || !newHeader || !newFooter) {
          throw new Error('Estructura de página inesperada');
        }

        // Recoge <main> y cualquier modal/lightbox específico entre cabecera y pie
        const incomingNodes = [];
        let cursor = newHeader.nextSibling;
        while (cursor && cursor !== newFooter) {
          incomingNodes.push(cursor);
          cursor = cursor.nextSibling;
        }

        // Retira el contenido anterior entre cabecera y pie
        let existing = curHeader.nextSibling;
        while (existing && existing !== curFooter) {
          const next = existing.nextSibling;
          existing.parentNode.removeChild(existing);
          existing = next;
        }

        // Inserta el contenido nuevo importado al documento activo
        const frag = document.createDocumentFragment();
        incomingNodes.forEach((node) => {
          frag.appendChild(document.importNode(node, true));
        });
        curFooter.parentNode.insertBefore(frag, curFooter);

        const nextMain = document.querySelector('main');
        if (!reduced && nextMain) {
          nextMain.classList.add('is-pjax-enter');
        }

        // Actualiza metadatos, estado del body, historial y enlace activo
        document.title = parsed.title || document.title;
        if (parsed.body && parsed.body.dataset.page) {
          document.body.dataset.page = parsed.body.dataset.page;
        }

        if (pushHistory) {
          try {
            history.pushState({ pjax: true }, '', dest.href);
          } catch (_) {}
        }
        lastPathSearch = normPath(dest.pathname) + dest.search;
        syncActiveNav(dest.pathname);

        // Posiciona arriba (o en el ancla si existe) y reinicia módulos interactivos
        window.scrollTo(0, 0);
        reinitFxForPage();
        if (typeof window.ALARDE_BOOT_PAGE === 'function') {
          window.ALARDE_BOOT_PAGE();
        }

        if (dest.hash) {
          const targetEl = document.getElementById(dest.hash.slice(1));
          if (targetEl) {
            const parentPanel = targetEl.closest('[data-tab-panel]');
            if (parentPanel && parentPanel.hidden) {
              const tBtn = document.querySelector(`[data-tab-btn="${parentPanel.dataset.tabPanel}"]`);
              if (tBtn) tBtn.click();
            }
            requestAnimationFrame(() => {
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              targetEl.classList.remove('is-search-hit');
              void targetEl.offsetWidth;
              targetEl.classList.add('is-search-hit');
              setTimeout(() => targetEl.classList.remove('is-search-hit'), 2200);
            });
          }
        }
        window.dispatchEvent(new Event('scroll'));

        // Fundido suave de entrada y cierre del filamento superior
        if (!reduced) {
          bar.style.width = '100%';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (nextMain) nextMain.classList.remove('is-pjax-enter');
              setTimeout(() => {
                bar.classList.remove('is-active');
                setTimeout(() => {
                  bar.style.width = '0%';
                }, 220);
                isNavigating = false;
              }, 160);
            });
          });
        } else {
          isNavigating = false;
        }
      } catch (_) {
        isNavigating = false;
        window.location.href = dest.href;
      }
    }

    navigatePjaxFn = navigatePjax;

    // Soporte completo para botones Atrás / Adelante del navegador
    window.addEventListener('popstate', () => {
      const curPathSearch = normPath(window.location.pathname) + window.location.search;
      if (curPathSearch === lastPathSearch) return;
      navigatePjax(window.location.href, false);
    });

    // Intercepta clics en enlaces internos entre páginas .html
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;

      const rawHref = a.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) return;

      let dest;
      try {
        dest = new URL(a.href, window.location.href);
      } catch (_) {
        return;
      }
      if (dest.origin !== window.location.origin) return;

      const fileName = (dest.pathname.split('/').pop() || 'index.html').toLowerCase();
      if (!fileName.endsWith('.html')) return;

      const samePage = normPath(dest.pathname) === normPath(window.location.pathname) && dest.search === window.location.search;
      if (samePage) {
        if (closeGlobalSearchFn) closeGlobalSearchFn();
        return;
      }

      e.preventDefault();
      navigatePjax(dest.href, true);
    });
  }

  function loadAlardeAssistant() {
    if (document.documentElement.classList.contains('is-construction-locked')) return;
    if (document.getElementById('alarde-assistant-script')) return;
    const s = document.createElement('script');
    s.id = 'alarde-assistant-script';
    s.src = 'js/alarde-assistant.js?v=37';
    s.defer = true;
    document.body.appendChild(s);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initAdaptiveHeader();
    initThemeAndHeaderTools();
    initGlobalSearch();
    initMobileNav();
    initSoundtrackDock();
    initMagneticCursor();
    reinitFxForPage();
    loadAlardeAssistant();

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  });
})();

