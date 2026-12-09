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

    const THEME_KEY = 'alarde_theme_v2';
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
      themeBtn.title = isDark ? 'Cambiar a Modo Día Editorial' : 'Volver a Teatro Nocturno de San Marcial';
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
     8. Buscador Global Instantáneo (⌘K / Ctrl+K) en toda la web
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

    // Construye el índice completo combinando páginas/hitos clave y window.ALARDE_DATA
    function buildIndex() {
      const items = [
        { title: 'I Batalla de San Marcial (30 de junio de 1522)', sub: 'Peña de Aldabe, Voto, 400 antorchas, Garibay y Anglería', tag: 'Historia', url: 'historia-1522.html#cap-1' },
        { title: 'Independencia de Irun (1766) e Irun en 1785', sub: 'Real Cédula de Carlos III y retrato vecinal del siglo XVIII', tag: 'Historia', url: 'historia-1522.html#cap-3' },
        { title: 'II Batalla de San Marcial (31 de agosto de 1813)', sub: 'Ejército español en la Guerra de la Independencia y Centenario de 1913', tag: 'Historia', url: 'historia-1522.html#cap-4' },
        { title: 'Ermita de San Marcial y las Antorcheras', sub: 'Cinco siglos en la Peña de Aldabe y rememoración del 29 de junio', tag: 'Historia', url: 'historia-1522.html#cap-5' },
        { title: 'Milicias Forales, 1804, 1849 y 1881', sub: 'De la muestra de armas foral al nombre oficial «Alarde de San Marcial»', tag: 'Historia', url: 'historia-foral.html#cap-3' },
        { title: 'Revista EL ALARDE (1919) y IV Centenario (1922)', sub: 'Renacimiento tras la Gran Guerra, 17 trajes y separación Alcalde/General (1924)', tag: 'Historia', url: 'historia-foral.html#cap-5' },
        { title: 'Festival Homenaje a Irun en el Frontón Moderno de San Sebastián (1937)', sub: 'Cuatro hacheros y cinco o seis cantineras recaudando fondos tras el incendio de 1936', tag: 'Historia', url: 'historia-foral.html#cap-6' },
        { title: 'Exilio en Burdeos (1940), Ordenanza de 1944 y El Bidasoa (1946)', sub: 'Posguerra, prohibición del acordeón y paso a cinco filas en 1974', tag: 'Historia', url: 'historia-foral.html#cap-6' },
        { title: 'El Alarde de 1976: tensión y protesta silenciosa', sub: 'Detención en Santa Elena, boinas quitadas y ruptura histórica con el Ayuntamiento franquista', tag: 'Historia', url: 'historia-contemporanea.html#cap-1' },
        { title: 'Conflicto de 1996 y recorrido alternativo por Dunboa (1997)', sub: 'Hito histórico de 1996–1997, Plaza del Ensanche y nacimiento de la autogestión (1998)', tag: 'Historia', url: 'historia-contemporanea.html#cap-3' },
        { title: 'V Centenario (2022) y actualidad (2025–2026)', sub: '6.825 soldados, 19 cantineras, 125.º aniversario de San Miguel y balance reciente', tag: 'Historia', url: 'historia-contemporanea.html#cap-5' },
        { title: 'Junta de Mandos, Junta del Alarde, Bandera y El Pendón (1999)', sub: 'Autoorganización, Ordenanzas (2016) y las 4 asociaciones de mujeres (Pagoki, Emakume Irundarrak, GordeZAN, Mugarriluze)', tag: 'Instituciones', url: 'historia-instituciones.html' },
        { title: '31 Anécdotas documentadas, Suspensiones y Glosario A–Z', sub: 'Makatza 1939, Frontón Moderno 1937, Marichu Pocino 1904, 13 huevos y diccionario sanmarcialero', tag: 'Anecdotario', url: 'historia-anecdotario.html' },
        { title: 'Repertorio completo de Fuentes y Bibliografía', sub: 'Archivo Municipal de Irun, programas PDF desde 1906, Irunero, Diario Vasco, Noticias de Gipuzkoa y libros', tag: 'Fuentes', url: 'fuentes.html' },
        { title: 'Recorrido del 30 de junio y Revista de Armas (29 de junio)', sub: 'Arrancada en Urdanibia, Plaza San Juan, Juncal, Monte San Marcial, Ensanche y Fagina', tag: 'Recorrido', url: 'recorrido.html' },
        { title: 'Galería de Fotografías y envío de imágenes', sub: 'Álbum visual a pantalla completa y propuesta moderada de fotografías', tag: 'Fotografías', url: 'fotografias.html' },
        { title: 'Sobre mí y Contacto directo', sub: 'Manifiesto del autor y formulario para correcciones, anécdotas o nuevas fuentes', tag: 'Contacto', url: 'sobre-mi.html#contacto' }
      ];

      const D = window.ALARDE_DATA;
      if (!D) return items;

      (D.UNITS || []).forEach((u) => {
        items.push({
          title: `${String(u.order).padStart(2, '0')} · ${u.name}`,
          sub: `${u.category || 'Unidad oficial'} · ${u.founded || 'Alarde de Irun'}`,
          tag: 'Unidad',
          url: 'composicion.html'
        });
      });

      (D.MARCHES || []).forEach((m) => {
        items.push({
          title: m.title,
          sub: `${m.time || '30 de junio'} · ${m.place || ''} · ${m.performers || ''}`,
          tag: 'Música',
          url: 'musica.html'
        });
      });

      (D.GENERALES_HISTORICOS || []).forEach((g) => {
        items.push({
          title: `General ${g.name}`,
          sub: `${g.years || ''} · ${g.notes || 'Mando supremo del Alarde de Irun'}`,
          tag: 'General',
          url: 'historia-instituciones.html#cap-4'
        });
      });

      (D.COMANDANTES_HISTORICOS || []).forEach((c) => {
        items.push({
          title: `Comandante ${c.name}`,
          sub: `${c.years || ''} · ${c.notes || 'Comandante de Infantería'}`,
          tag: 'Comandante',
          url: 'historia-instituciones.html#cap-5'
        });
      });

      (D.COMPANIAS_DESAPARECIDAS || []).forEach((cd) => {
        items.push({
          title: `${cd.name} (${cd.years || 'histórica'})`,
          sub: cd.note || 'Compañía histórica desaparecida del Alarde de Irun',
          tag: 'Histórica',
          url: 'composicion.html#companias-desaparecidas'
        });
      });

      (D.CANTINERAS || []).forEach((ct) => {
        items.push({
          title: `${ct.name} (${ct.year})`,
          sub: `Cantinera · ${ct.company}`,
          tag: 'Cantinera',
          url: `cantineras.html?q=${encodeURIComponent(ct.name)}`
        });
      });

      return items.map((it) => ({ ...it, _hay: norm(`${it.title} ${it.sub} ${it.tag}`) }));
    }

    let index = null;
    let selectedIdx = 0;
    let rendered = [];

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
          <input type="search" id="gsearch-input" class="gsearch-input" placeholder="Busca cantineras, generales, 1937, 1976, compañías, marchas, fuentes…" autocomplete="off" />
          <button type="button" class="gsearch-close" id="gsearch-close">ESC</button>
        </div>
        <div class="gsearch-results" id="gsearch-results" role="listbox"></div>
        <div class="gsearch-footer">
          <span>↑ ↓ navegar · Enter abrir · Esc cerrar</span>
          <span id="gsearch-stats">Archivo completo de Irun</span>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const inputEl = backdrop.querySelector('#gsearch-input');
    const resultsEl = backdrop.querySelector('#gsearch-results');
    const statsEl = backdrop.querySelector('#gsearch-stats');
    const closeBtn = backdrop.querySelector('#gsearch-close');

    function renderList(query) {
      if (!index) index = buildIndex();
      const q = norm(query);
      let matches;
      if (!q) {
        matches = index.slice(0, 10);
      } else {
        const terms = q.split(/\s+/).filter(Boolean);
        matches = index.filter((it) => terms.every((t) => it._hay.includes(t))).slice(0, 24);
      }

      rendered = matches;
      selectedIdx = 0;

      if (!matches.length) {
        resultsEl.innerHTML =
          '<div class="gsearch-empty">Sin coincidencias. Prueba con un año (1522, 1937, 1976, 1997), una compañía (San Miguel, Bidasoa), una marcha (Joló, Fagina) o un nombre.</div>';
        statsEl.textContent = '0 resultados';
        return;
      }

      const heading = q ? `Resultados para «${esc(query)}»` : 'Accesos destacados del archivo';
      resultsEl.innerHTML =
        `<div class="gsearch-group-label">${heading}</div>` +
        matches
          .map(
            (it, i) => `
          <a href="${esc(it.url)}" class="gsearch-item ${i === 0 ? 'is-selected' : ''}" data-gidx="${i}" role="option">
            <span>
              <span class="gsearch-item-title">${esc(it.title)}</span>
              <span class="gsearch-item-sub">${esc(it.sub)}</span>
            </span>
            <span class="gsearch-item-tag">${esc(it.tag)}</span>
          </a>
        `
          )
          .join('');

      statsEl.textContent = q ? `${matches.length} resultados` : `${index.length} registros indexados`;
    }

    function updateSelection() {
      const els = resultsEl.querySelectorAll('.gsearch-item');
      els.forEach((el, i) => {
        el.classList.toggle('is-selected', i === selectedIdx);
        if (i === selectedIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function openModal() {
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      renderList(inputEl.value);
      setTimeout(() => inputEl.focus(), 40);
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
        const targetUrl = rendered[selectedIdx].url;
        closeModal();
        if (typeof navigatePjaxFn === 'function') {
          navigatePjaxFn(targetUrl, true);
        } else {
          window.location.href = targetUrl;
        }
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
     10. Transiciones de página fluidas sin recarga («Cortina Museo Vivo» + PJAX)
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const NAV_KEY = 'alarde_nav_tr';

    const labelsByFile = {
      'index.html': 'Portada · 30 de Junio',
      'historia.html': 'Cinco Siglos de Historia',
      'historia-1522.html': '1522, 1813 y la Ermita',
      'historia-foral.html': 'Milicias y Siglos XVI–XX',
      'historia-contemporanea.html': '1976, 1996–1998 y Hoy',
      'historia-instituciones.html': 'Juntas, Símbolos y Mandos',
      'historia-anecdotario.html': 'Anecdotario y Glosario',
      'composicion.html': 'Las 22 Unidades Oficiales',
      'musica.html': 'La Música del 30 de Junio',
      'recorrido.html': 'Cartografía del Recorrido',
      'fotografias.html': 'Álbum de Fotografías',
      'cantineras.html': 'Salón de las Cantineras',
      'fuentes.html': 'Fuentes y Bibliografía',
      'sobre-mi.html': 'Sobre mí y Contacto'
    };

    const curtain = document.createElement('div');
    curtain.className = 'museum-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML =
      '<span class="museum-curtain-eyebrow">ALARDE TRADICIONAL · IRUN</span>' +
      '<strong class="museum-curtain-title" id="museum-curtain-title">San Marcial</strong>';
    document.body.appendChild(curtain);

    const titleEl = curtain.querySelector('#museum-curtain-title');

    function resetCurtainOffscreen() {
      curtain.classList.add('is-resetting');
      curtain.classList.remove('is-lifting', 'is-leaving', 'is-cover-instant');
      void curtain.offsetHeight;
      curtain.classList.remove('is-resetting');
    }

    // Limpieza inicial si venimos de una recarga completa con marcador previo
    let incomingLabel = '';
    try {
      incomingLabel = sessionStorage.getItem(NAV_KEY) || '';
      sessionStorage.removeItem(NAV_KEY);
    } catch (_) {}

    if (!reduced && (incomingLabel || html.classList.contains('is-entering'))) {
      if (titleEl && incomingLabel) titleEl.textContent = incomingLabel;
      curtain.classList.add('is-cover-instant');
      html.classList.remove('is-entering');
      html.classList.add('is-entering-ready');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          curtain.classList.remove('is-cover-instant');
          curtain.classList.add('is-lifting');
          setTimeout(resetCurtainOffscreen, 480);
        });
      });
    } else {
      html.classList.remove('is-entering');
    }

    window.addEventListener('pageshow', (ev) => {
      if (!ev.persisted) return;
      html.classList.remove('is-entering');
      resetCurtainOffscreen();
    });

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

      const label = labelsByFile[fileName] || 'Alarde de San Marcial';
      if (titleEl) titleEl.textContent = label;

      // 1. Sube la cortina mientras descarga la nueva sección en paralelo
      if (!reduced) {
        curtain.classList.remove('is-lifting', 'is-cover-instant', 'is-resetting');
        void curtain.offsetHeight;
        curtain.classList.add('is-leaving');
      }

      try {
        const fetchPromise = fetch(dest.href, { credentials: 'same-origin' }).then((resp) => {
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          return resp.text();
        });

        const [htmlText] = await Promise.all([fetchPromise, reduced ? Promise.resolve() : wait(330)]);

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
            targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }
        window.dispatchEvent(new Event('scroll'));

        // 2. Levanta la cortina revelando la nueva sala con fluidez total
        if (!reduced) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              curtain.classList.remove('is-leaving');
              curtain.classList.add('is-lifting');
              setTimeout(() => {
                resetCurtainOffscreen();
                isNavigating = false;
              }, 470);
            });
          });
        } else {
          isNavigating = false;
        }
      } catch (_) {
        // Respaldo transparente si fetch no está disponible (p. ej. apertura file://)
        try {
          sessionStorage.setItem(NAV_KEY, label);
        } catch (__) {}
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

  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initAdaptiveHeader();
    initThemeAndHeaderTools();
    initGlobalSearch();
    initMobileNav();
    initSoundtrackDock();
    initMagneticCursor();
    reinitFxForPage();

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  });
})();

