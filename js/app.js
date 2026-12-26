/* ==========================================================================
   ALARDE DE SAN MARCIAL DE IRUN — APLICACIÓN INTERACTIVA MULTIPÁGINA
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.ALARDE_DATA;
  const STORAGE_KEY = 'alarde_irun_custom_cantineras_v1';
  const ALBUMS_KEY = 'alarde_irun_cantinera_albums_v1';
  const GALLERY_KEY = 'alarde_irun_custom_gallery_v1';

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCompanyOrderIndex(company) {
    const idx = DATA.COMPANIES_WITH_CANTINERA.indexOf(company);
    return idx === -1 ? 99 : idx;
  }

  function loadCustomAlbums() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ALBUMS_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveCustomPhotoForCantinera(cantineraKey, photoObj) {
    try {
      const all = loadCustomAlbums();
      const arr = Array.isArray(all[cantineraKey]) ? all[cantineraKey] : [];
      all[cantineraKey] = [photoObj, ...arr];
      localStorage.setItem(ALBUMS_KEY, JSON.stringify(all));
    } catch (_) {}
  }

  /**
   * Construye el álbum fotográfico de una Cantinera (fotos subidas por el usuario + selección editorial acorde a su unidad)
   */
  function getCantineraAlbum(rec) {
    const key = `${rec.year}::${rec.company}::${rec.name}`;
    const custom = loadCustomAlbums()[key] || [];
    const isArtilleria = rec.company === 'Batería de Artillería';
    const isCaballeria = rec.company === 'Escolta de Caballería';
    const hash = (rec.year + rec.name.length + getCompanyOrderIndex(rec.company)) % 2;

    const defaults = isArtilleria
      ? [
          { src: 'assets/images/artilleria-1919.jpg', label: `Batería de Artillería (Archivo 1919 · Fondo Car – Kutxa Fototeka)` },
          { src: 'assets/images/cantinera-caballo.jpg', label: `Cantinera a caballo (Archivo 1935 · Fondo Car – Kutxa Fototeka)` },
          { src: 'assets/images/cantinera-homenaje.jpg', label: `Monumento a la Cantinera del Alarde · Irun` },
          { src: 'assets/images/plaza-sanjuan-descarga.jpg', label: `Descargas en la Plaza de San Juan (Archivo 1920)` }
        ]
      : isCaballeria
      ? [
          { src: 'assets/images/cantinera-caballo.jpg', label: `Escolta de Caballería a la amazona (Archivo 1935 · Fondo Car)` },
          { src: 'assets/images/cantinera-homenaje.jpg', label: `Monumento a la Cantinera del Alarde · Irun` },
          { src: 'assets/images/plaza-sanjuan-descarga.jpg', label: `Descargas en la Plaza de San Juan (Archivo 1920)` },
          { src: 'assets/images/fagina-atardecer.jpg', label: `Alarde formado en San Juan Harria (Archivo 1919)` }
        ]
      : hash === 0
      ? [
          { src: 'assets/images/cantinera-desfile.jpg', label: `Cantinera en desfile ante el Café Irunés (Archivo 1926 · Fondo Car)` },
          { src: 'assets/images/cantinera-homenaje.jpg', label: `Monumento a la Cantinera del Alarde · Plazoleta del Juncal` },
          { src: 'assets/images/arrancada-irun.jpg', label: `Subida de compañía y Bandera de Irun (Archivo 1920)` },
          { src: 'assets/images/ermita-san-marcial.jpg', label: `Ermita de San Marcial · Monte Aldabe` }
        ]
      : [
          { src: 'assets/images/cantinera-homenaje.jpg', label: `Monumento a la Cantinera del Alarde · Irun` },
          { src: 'assets/images/cantinera-desfile.jpg', label: `Cantinera en el Casco Histórico (Archivo 1926 · Fondo Car)` },
          { src: 'assets/images/bandera-arkupes-1926.jpg', label: `La Bandera bajo los arkupes de San Juan (Archivo 1926)` },
          { src: 'assets/images/fagina-atardecer.jpg', label: `Formación general en San Juan Harria (Archivo 1919)` }
        ];

    return {
      key,
      hasCustom: custom.length > 0,
      photos: [...custom, ...defaults]
    };
  }

  let pageAbort = null;
  let pageCleanups = [];
  let clockInterval = null;

  function registerPageCleanup(fn) {
    if (typeof fn === 'function') pageCleanups.push(fn);
  }

  /* ------------------------------------------------------------------------
     GLOBAL: Cuenta atrás en vivo en la barra superior y portada (con segundos)
     ------------------------------------------------------------------------ */
  function initClock() {
    if (clockInterval) {
      clearInterval(clockInterval);
      clockInterval = null;
    }

    const chip = document.getElementById('live-clock-chip');
    const heroYear = document.getElementById('cinema-countdown-year');
    const cdDays = document.getElementById('cd-days');
    const cdHours = document.getElementById('cd-hours');
    const cdMins = document.getElementById('cd-mins');
    const cdSecs = document.getElementById('cd-secs');
    const ringDays = document.getElementById('orbital-ring-days');
    const ringSecs = document.getElementById('orbital-ring-secs');
    const circDays = 2 * Math.PI * 146;
    const circSecs = 2 * Math.PI * 126;

    if (ringDays) {
      ringDays.style.strokeDasharray = `${circDays.toFixed(1)}`;
    }
    if (ringSecs) {
      ringSecs.style.strokeDasharray = `${circSecs.toFixed(1)}`;
    }

    function tick() {
      const now = new Date();
      let y = now.getFullYear();
      let target = new Date(y, 5, 30, 4, 0, 0);

      if (now.getMonth() === 5 && now.getDate() === 30) {
        if (chip) chip.innerHTML = '30 JUN · <b>¡HOY ES SAN MARCIAL!</b>';
        if (heroYear) heroYear.textContent = `30 de junio de ${y} · ¡Hoy es San Marcial!`;
        if (cdDays) cdDays.textContent = '00';
        if (cdHours) cdHours.textContent = '00';
        if (cdMins) cdMins.textContent = '00';
        if (cdSecs) cdSecs.textContent = '00';
        if (ringDays) ringDays.style.strokeDashoffset = '0';
        if (ringSecs) ringSecs.style.strokeDashoffset = '0';
        return;
      }
      if (now > target) {
        y += 1;
        target = new Date(y, 5, 30, 4, 0, 0);
      }

      const diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);

      if (chip) chip.innerHTML = `30 JUN · <b>${d}d ${String(h).padStart(2, '0')}h</b>`;
      if (heroYear) heroYear.textContent = `Hasta la Alborada · 30 JUN ${y}`;
      if (cdDays) cdDays.textContent = String(d);
      if (cdHours) cdHours.textContent = String(h).padStart(2, '0');
      if (cdMins) cdMins.textContent = String(m).padStart(2, '0');
      if (cdSecs) cdSecs.textContent = String(s).padStart(2, '0');

      if (ringDays) {
        const yearPct = Math.min(1, Math.max(0.05, 1 - d / 365));
        ringDays.style.strokeDashoffset = (circDays * (1 - yearPct)).toFixed(1);
      }
      if (ringSecs) {
        const secPct = (60 - s) / 60;
        ringSecs.style.strokeDashoffset = (circSecs * (1 - secPct)).toFixed(1);
      }
    }

    tick();
    clockInterval = setInterval(tick, cdSecs ? 1000 : 30000);
  }

  /* ------------------------------------------------------------------------
     PORTADA (index.html) — 5 Actos Interactivos
     ------------------------------------------------------------------------ */
  function initHome() {
    /* 1. Motor de audio real ligero para las escenas del 30 de junio en Portada */
    let homeCtx = null;
    let homeSource = null;
    let homeFallbackAudio = null;
    let homePlayingUrl = null;
    let homeLoadingToken = 0;
    const homeBufferCache = new Map();

    function stopHomeAudio() {
      homeLoadingToken += 1;
      if (homeSource) {
        try {
          homeSource.onended = null;
          homeSource.stop();
          homeSource.disconnect();
        } catch (_) {}
        homeSource = null;
      }
      if (homeFallbackAudio) {
        try {
          homeFallbackAudio.pause();
          homeFallbackAudio.currentTime = 0;
        } catch (_) {}
        homeFallbackAudio = null;
      }
      homePlayingUrl = null;
      syncHomeAudioUI();
    }

    registerPageCleanup(stopHomeAudio);

    function syncHomeAudioUI() {
      const btns = [document.getElementById('moment-play-btn'), document.getElementById('scrolly-play-btn')].filter(Boolean);
      btns.forEach((btn) => {
        const active = homePlayingUrl && btn.dataset.audio === homePlayingUrl;
        btn.classList.toggle('is-playing', Boolean(active));
        btn.innerHTML = active
          ? '<span aria-hidden="true">❚❚</span> Pausar marcha'
          : '<span aria-hidden="true">▶</span> Escuchar marcha';
      });
    }

    async function toggleHomeAudio(url) {
      if (!url) return;
      if (homePlayingUrl === url) {
        stopHomeAudio();
        return;
      }
      stopHomeAudio();
      const token = ++homeLoadingToken;
      homePlayingUrl = url;
      syncHomeAudioUI();

      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!homeCtx) homeCtx = new AudioCtx();
        if (homeCtx.state === 'suspended') await homeCtx.resume();

        let buffer = homeBufferCache.get(url);
        if (!buffer) {
          const resp = await fetch(url, { credentials: 'same-origin' });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const arr = await resp.arrayBuffer();
          buffer = await homeCtx.decodeAudioData(arr);
          homeBufferCache.set(url, buffer);
        }
        if (token !== homeLoadingToken) return;

        const src = homeCtx.createBufferSource();
        src.buffer = buffer;
        src.connect(homeCtx.destination);
        src.onended = () => {
          if (homeSource === src) {
            homeSource = null;
            homePlayingUrl = null;
            syncHomeAudioUI();
          }
        };
        homeSource = src;
        src.start(0);
        syncHomeAudioUI();
      } catch (_) {
        if (token !== homeLoadingToken) return;
        try {
          const a = new Audio(url);
          homeFallbackAudio = a;
          a.onended = () => {
            if (homeFallbackAudio === a) {
              homeFallbackAudio = null;
              homePlayingUrl = null;
              syncHomeAudioUI();
            }
          };
          await a.play();
          syncHomeAudioUI();
        } catch (__) {
          homePlayingUrl = null;
          syncHomeAudioUI();
        }
      }
    }

    /* 2. Baraja Fotográfica 3D Interactiva del Hero */
    const deckEl = document.getElementById('hero-deck');
    const deckCounter = document.getElementById('hero-deck-counter');
    const ambientImg = document.getElementById('poster-ambient-photo');
    if (deckEl) {
      const cards = Array.from(deckEl.querySelectorAll('.deck-card'));
      let topIdx = 0;

      function renderDeck() {
        const total = cards.length;
        cards.forEach((card, i) => {
          const pos = (i - topIdx + total) % total;
          card.setAttribute('data-pos', String(pos));
        });
        if (deckCounter) {
          deckCounter.textContent = `${String(topIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} · Pulsa la foto para cambiar de escena`;
        }
        const activeImg = cards[topIdx]?.querySelector('img');
        if (ambientImg && activeImg && ambientImg.getAttribute('src') !== activeImg.getAttribute('src')) {
          ambientImg.classList.add('is-fading');
          setTimeout(() => {
            ambientImg.src = activeImg.getAttribute('src');
            ambientImg.classList.remove('is-fading');
          }, 240);
        }
      }

      const stepDeck = (delta) => {
        topIdx = (topIdx + delta + cards.length) % cards.length;
        renderDeck();
      };

      deckEl.addEventListener('click', () => stepDeck(1));
      document.getElementById('deck-prev')?.addEventListener('click', (e) => {
        e.stopPropagation();
        stepDeck(-1);
      });
      document.getElementById('deck-next')?.addEventListener('click', (e) => {
        e.stopPropagation();
        stepDeck(1);
      });

      renderDeck();
    }

    /* 3. Manifiesto Tricolor Interactivo (Blanco · Rojo · Negro) */
    const tricolorStage = document.getElementById('tricolor-stage');
    if (tricolorStage) {
      const panels = Array.from(tricolorStage.querySelectorAll('.tricolor-panel'));
      const activatePanel = (panel) => {
        panels.forEach((p) => p.classList.toggle('is-expanded', p === panel));
      };
      panels.forEach((panel) => {
        panel.addEventListener('mouseenter', () => {
          if (window.matchMedia('(hover: hover)').matches) activatePanel(panel);
        });
        panel.addEventListener('click', () => activatePanel(panel));
        panel.addEventListener('focus', () => activatePanel(panel));
      });
    }

    /* 4. Acto 3 · Película cronológica del 30 de junio con audio real */
    const tabsEl = document.getElementById('hour-tabs');
    const viewportEl = document.getElementById('moment-viewport');
    const bgHourEl = document.getElementById('cinema-bg-hour');
    const railFillEl = document.getElementById('cinema-rail-fill');
    if (tabsEl && viewportEl && Array.isArray(DATA.HOME_MOMENTS)) {
      let currentIdx = 2; // Empieza en La Arrancada (07:40 h)

      function renderMoment() {
        const total = DATA.HOME_MOMENTS.length;
        tabsEl.innerHTML = DATA.HOME_MOMENTS.map(
          (m, i) => `
            <button type="button" class="cinema-stop ${i === currentIdx ? 'is-active' : ''}" data-m-idx="${i}" role="tab" aria-selected="${i === currentIdx ? 'true' : 'false'}">
              <span class="cinema-stop-dot" aria-hidden="true"></span>
              <strong>${escapeHtml(m.shortTime || m.time)}</strong>
              <span>${escapeHtml(m.label || m.title.split(' ')[0])}</span>
            </button>
          `
        ).join('');

        const m = DATA.HOME_MOMENTS[currentIdx];
        if (bgHourEl) bgHourEl.textContent = m.shortTime || m.time;
        if (railFillEl) {
          const pct = total > 1 ? (currentIdx / (total - 1)) * 100 : 0;
          railFillEl.style.width = `${pct}%`;
        }

        const isPlayingThis = homePlayingUrl && m.audio === homePlayingUrl;
        viewportEl.innerHTML = `
          <div class="cinema-media-frame">
            <img src="${escapeHtml(m.image)}" alt="${escapeHtml(m.title)}" />
            <span class="cinema-place-pill">${escapeHtml(m.place)}</span>
          </div>
          <div class="cinema-copy-col">
            <div class="cinema-time-tag">${escapeHtml(m.time)}</div>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.description)}</p>
            <div class="cinema-music-line">Música en este instante: <strong>${escapeHtml(m.music)}</strong></div>
            <div class="cinema-actions">
              ${
                m.audio
                  ? `<button type="button" class="moment-audio-btn magnetic ${isPlayingThis ? 'is-playing' : ''}" id="moment-play-btn" data-audio="${escapeHtml(m.audio)}">
                       <span aria-hidden="true">${isPlayingThis ? '❚❚' : '▶'}</span> ${isPlayingThis ? 'Pausar marcha' : 'Escuchar esta marcha'}
                     </button>`
                  : ''
              }
              <a href="${escapeHtml(m.link)}" class="btn btn--outline-dark btn--sm magnetic">${escapeHtml(m.cta)}</a>
            </div>
          </div>
        `;
      }

      tabsEl.addEventListener('click', (e) => {
        const b = e.target.closest('[data-m-idx]');
        if (!b) return;
        currentIdx = Number(b.dataset.mIdx);
        renderMoment();
      });

      viewportEl.addEventListener('click', (e) => {
        const btn = e.target.closest('#moment-play-btn');
        if (!btn) return;
        toggleHomeAudio(btn.dataset.audio);
      });

      document.getElementById('moment-prev')?.addEventListener('click', () => {
        currentIdx = (currentIdx - 1 + DATA.HOME_MOMENTS.length) % DATA.HOME_MOMENTS.length;
        renderMoment();
      });

      document.getElementById('moment-next')?.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % DATA.HOME_MOMENTS.length;
        renderMoment();
      });

      renderMoment();
    }

    /* 4b. Scrollytelling del 30 de junio (index.html #scrolly-30j) */
    const scrollyStepsEl = document.getElementById('scrolly-steps');
    const scrollyRailEl = document.getElementById('scrolly-rail');
    const scrollyImgEl = document.getElementById('scrolly-img');
    const scrollyTimeEl = document.getElementById('scrolly-time');
    const scrollyPlaceEl = document.getElementById('scrolly-place');
    const scrollyTitleEl = document.getElementById('scrolly-title');
    const scrollyCounterEl = document.getElementById('scrolly-counter');
    const scrollyMusicEl = document.getElementById('scrolly-music-name');
    const scrollyPlayBtn = document.getElementById('scrolly-play-btn');

    if (scrollyStepsEl && scrollyRailEl && Array.isArray(DATA.HOME_MOMENTS) && DATA.HOME_MOMENTS.length) {
      const moments = DATA.HOME_MOMENTS;
      let activeStep = 0;

      scrollyStepsEl.innerHTML = moments
        .map(
          (m, i) => `
          <article class="scrolly-step ${i === 0 ? 'is-active' : ''}" data-scrolly-idx="${i}">
            <div class="scrolly-step-meta">
              <span class="scrolly-step-index">ACTO 0${i + 1} / 0${moments.length}</span>
              <span>·</span>
              <span>${escapeHtml(m.time)}</span>
            </div>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.description)}</p>
            <div class="scrolly-step-place">
              <span>Lugar: ${escapeHtml(m.place)}</span>
              <span>Música: ${escapeHtml(m.music)}</span>
            </div>
            <div class="scrolly-step-actions">
              <a href="${escapeHtml(m.link)}" class="btn btn--outline-light btn--sm">${escapeHtml(m.cta)}</a>
            </div>
          </article>
        `
        )
        .join('');

      scrollyRailEl.innerHTML = moments
        .map(
          (m, i) => `
          <button type="button" class="scrolly-rail-btn ${i === 0 ? 'is-active' : ''}" data-scrolly-jump="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">
            <strong>${escapeHtml(m.shortTime || m.time)}</strong>
            <span>${escapeHtml(m.label)}</span>
          </button>
        `
        )
        .join('');

      const stepNodes = Array.from(scrollyStepsEl.querySelectorAll('.scrolly-step'));
      const railBtns = Array.from(scrollyRailEl.querySelectorAll('.scrolly-rail-btn'));

      function setActiveScrolly(idx, immediate) {
        if (idx < 0 || idx >= moments.length) return;
        if (!immediate && idx === activeStep) return;
        activeStep = idx;
        const m = moments[idx];

        stepNodes.forEach((n, i) => n.classList.toggle('is-active', i === idx));
        railBtns.forEach((b, i) => {
          b.classList.toggle('is-active', i === idx);
          b.setAttribute('aria-selected', String(i === idx));
        });

        if (scrollyCounterEl) scrollyCounterEl.textContent = `0${idx + 1} / 0${moments.length}`;
        if (scrollyTimeEl) scrollyTimeEl.textContent = m.shortTime || m.time;
        if (scrollyPlaceEl) scrollyPlaceEl.textContent = m.place;
        if (scrollyTitleEl) scrollyTitleEl.textContent = m.title;
        if (scrollyMusicEl) scrollyMusicEl.textContent = `Música: ${m.music}`;
        if (scrollyPlayBtn) {
          scrollyPlayBtn.dataset.audio = m.audio || '';
          scrollyPlayBtn.hidden = !m.audio;
          syncHomeAudioUI();
        }

        if (scrollyImgEl) {
          if (immediate || scrollyImgEl.getAttribute('src') === m.image) {
            scrollyImgEl.src = m.image;
            scrollyImgEl.alt = m.title;
          } else {
            scrollyImgEl.classList.add('is-swapping');
            setTimeout(() => {
              scrollyImgEl.src = m.image;
              scrollyImgEl.alt = m.title;
              scrollyImgEl.classList.remove('is-swapping');
            }, 170);
          }
        }
      }

      scrollyStepsEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const card = e.target.closest('[data-scrolly-idx]');
        if (!card) return;
        setActiveScrolly(Number(card.dataset.scrollyIdx), false);
      });

      scrollyRailEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-scrolly-jump]');
        if (!btn) return;
        const idx = Number(btn.dataset.scrollyJump);
        setActiveScrolly(idx, false);
        stepNodes[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });

      scrollyPlayBtn?.addEventListener('click', () => {
        if (scrollyPlayBtn.dataset.audio) {
          toggleHomeAudio(scrollyPlayBtn.dataset.audio);
        }
      });

      if ('IntersectionObserver' in window) {
        const scrollyIO = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const idx = Number(entry.target.dataset.scrollyIdx);
                if (!Number.isNaN(idx)) setActiveScrolly(idx, false);
              }
            });
          },
          { rootMargin: '-38% 0px -42% 0px', threshold: 0.05 }
        );
        stepNodes.forEach((node) => scrollyIO.observe(node));
        registerPageCleanup(() => scrollyIO.disconnect());
      }

      setActiveScrolly(0, true);
    }

    /* 4c. Botón de Banda Sonora en Portada */
    const heroSoundBtn = document.getElementById('hero-soundtrack-btn');
    if (heroSoundBtn) {
      heroSoundBtn.addEventListener('click', () => {
        if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.toggleDefault === 'function') {
          window.ALARDE_SOUNDTRACK.toggleDefault();
        }
      });
      if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.syncUI === 'function') {
        window.ALARDE_SOUNDTRACK.syncUI();
      }
    }

    /* 4d. Reloj Orbital Interactivo del 30 de Junio (#chrono-wheel-30j) */
    const dialNodesEl = document.getElementById('dial-nodes');
    const dialHandEl = document.getElementById('dial-hand-group');
    const dialArcEl = document.getElementById('dial-progress-arc');
    const wheelStepEl = document.getElementById('wheel-step-num');
    const wheelTimeEl = document.getElementById('wheel-time');
    const wheelShortEl = document.getElementById('wheel-short');
    const wheelPlaceEl = document.getElementById('wheel-place');
    const wheelTitleEl = document.getElementById('wheel-title');
    const wheelDescEl = document.getElementById('wheel-desc');
    const wheelImgEl = document.getElementById('wheel-img');
    const wheelPlayBtn = document.getElementById('wheel-play-btn');
    const wheelPrevBtn = document.getElementById('wheel-prev');
    const wheelNextBtn = document.getElementById('wheel-next');
    const wheelAutoBtn = document.getElementById('wheel-auto');

    if (dialNodesEl && Array.isArray(DATA.HOME_MOMENTS) && DATA.HOME_MOMENTS.length) {
      const moments = DATA.HOME_MOMENTS;
      const total = moments.length;
      const arcCirc = 2 * Math.PI * 184;
      let wheelIdx = 0;
      let wheelAutoTimer = null;

      if (dialArcEl) {
        dialArcEl.style.strokeDasharray = `${arcCirc.toFixed(1)}`;
      }

      // Coloca los 6 botones orbitales alrededor del reloj circular
      dialNodesEl.innerHTML = moments
        .map((m, i) => {
          const deg = (i * 360) / total - 90;
          const rad = (deg * Math.PI) / 180;
          const x = 50 + 44 * Math.cos(rad);
          const y = 50 + 44 * Math.sin(rad);
          return `
            <button
              type="button"
              class="dial-node ${i === 0 ? 'is-active' : ''}"
              data-wheel-i="${i}"
              role="tab"
              aria-selected="${i === 0 ? 'true' : 'false'}"
              style="left:${x.toFixed(2)}%; top:${y.toFixed(2)}%;"
            >
              ${escapeHtml(m.shortTime || m.time)}
            </button>
          `;
        })
        .join('');

      const nodeBtns = Array.from(dialNodesEl.querySelectorAll('.dial-node'));

      function stopWheelAuto() {
        if (wheelAutoTimer) {
          clearInterval(wheelAutoTimer);
          wheelAutoTimer = null;
        }
        if (wheelAutoBtn) {
          wheelAutoBtn.classList.remove('is-active');
          wheelAutoBtn.textContent = '▶ Recorrido automático';
        }
      }

      function selectWheel(idx, immediate) {
        wheelIdx = ((idx % total) + total) % total;
        const m = moments[wheelIdx];

        nodeBtns.forEach((b, i) => {
          const active = i === wheelIdx;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        const deg = (wheelIdx * 360) / total;
        if (dialHandEl) {
          dialHandEl.style.transform = `rotate(${deg}deg)`;
        }
        if (dialArcEl) {
          const pct = (wheelIdx + 1) / total;
          dialArcEl.style.strokeDashoffset = (arcCirc * (1 - pct)).toFixed(1);
        }

        if (wheelStepEl) wheelStepEl.textContent = `ACTO 0${wheelIdx + 1} / 0${total}`;
        if (wheelTimeEl) wheelTimeEl.textContent = m.shortTime || m.time;
        if (wheelShortEl) wheelShortEl.textContent = m.label || m.title;
        if (wheelPlaceEl) wheelPlaceEl.textContent = m.place;
        if (wheelTitleEl) wheelTitleEl.textContent = m.title;
        if (wheelDescEl) wheelDescEl.textContent = m.description;

        if (wheelPlayBtn) {
          wheelPlayBtn.dataset.audio = m.audio || '';
          wheelPlayBtn.dataset.label = m.music || 'marcha';
          wheelPlayBtn.hidden = !m.audio;
          if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.syncUI === 'function') {
            window.ALARDE_SOUNDTRACK.syncUI();
          } else {
            wheelPlayBtn.innerHTML = `<span aria-hidden="true">▶</span> Escuchar <em>${escapeHtml(m.music || 'marcha')}</em>`;
          }
        }

        if (wheelImgEl) {
          if (immediate || wheelImgEl.getAttribute('src') === m.image) {
            wheelImgEl.src = m.image;
            wheelImgEl.alt = m.title;
          } else {
            wheelImgEl.classList.add('is-swapping');
            setTimeout(() => {
              wheelImgEl.src = m.image;
              wheelImgEl.alt = m.title;
              wheelImgEl.classList.remove('is-swapping');
            }, 160);
          }
        }
      }

      dialNodesEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-wheel-i]');
        if (!btn) return;
        stopWheelAuto();
        selectWheel(Number(btn.dataset.wheelI), false);
      });

      wheelPrevBtn?.addEventListener('click', () => {
        stopWheelAuto();
        selectWheel(wheelIdx - 1, false);
      });

      wheelNextBtn?.addEventListener('click', () => {
        stopWheelAuto();
        selectWheel(wheelIdx + 1, false);
      });

      wheelAutoBtn?.addEventListener('click', () => {
        if (wheelAutoTimer) {
          stopWheelAuto();
          return;
        }
        wheelAutoBtn.classList.add('is-active');
        wheelAutoBtn.textContent = '■ Pausar recorrido';
        wheelAutoTimer = setInterval(() => selectWheel(wheelIdx + 1, false), 3200);
      });

      wheelPlayBtn?.addEventListener('click', () => {
        const url = wheelPlayBtn.dataset.audio;
        const label = wheelPlayBtn.dataset.label;
        if (!url) return;
        if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.playUrl === 'function') {
          window.ALARDE_SOUNDTRACK.playUrl(url, label);
        } else {
          toggleHomeAudio(url);
        }
      });

      registerPageCleanup(stopWheelAuto);
      selectWheel(0, true);
    }

    /* 4e. Controles de la Película Horizontal de Cinco Siglos */
    const filmRail = document.getElementById('filmstrip-rail');
    const filmPrev = document.getElementById('film-prev');
    const filmNext = document.getElementById('film-next');
    if (filmRail) {
      filmPrev?.addEventListener('click', () => {
        filmRail.scrollBy({ left: -380, behavior: 'smooth' });
      });
      filmNext?.addEventListener('click', () => {
        filmRail.scrollBy({ left: 380, behavior: 'smooth' });
      });
    }

    /* 5. Acto 4 · Índice Editorial Vivo de los 7 Espacios */
    const chaptersList = document.getElementById('chapters-list');
    const previewCard = document.getElementById('chapters-preview-card');
    const previewImg = document.getElementById('chapters-preview-img');
    const previewTag = document.getElementById('chapters-preview-tag');
    const previewDesc = document.getElementById('chapters-preview-desc');
    if (chaptersList && previewCard && previewImg) {
      const rows = Array.from(chaptersList.querySelectorAll('.chapter-row'));
      let switchTimer = null;

      const showChapter = (row) => {
        rows.forEach((r) => r.classList.toggle('is-active', r === row));
        const img = row.dataset.chImg;
        const pos = row.dataset.chPos || 'center center';
        const tag = row.dataset.chTag || '';
        const desc = row.dataset.chDesc || '';

        if (previewTag) previewTag.textContent = tag;
        if (previewDesc) previewDesc.textContent = desc;

        if (img && previewImg.getAttribute('src') !== img) {
          previewCard.classList.add('is-switching');
          clearTimeout(switchTimer);
          switchTimer = setTimeout(() => {
            previewImg.src = img;
            previewImg.style.objectPosition = pos;
            previewCard.classList.remove('is-switching');
          }, 140);
        }
      };

      rows.forEach((row) => {
        row.addEventListener('mouseenter', () => showChapter(row));
        row.addEventListener('focus', () => showChapter(row));
      });
    }

    /* 6. Acto 5 · Buscador Instantáneo en Vivo + Pasarela de 6 Cantineras 2026 */
    const form = document.getElementById('cinema-search-form');
    const input = document.getElementById('cinema-search-input');
    const liveBox = document.getElementById('spotlight-live-results');

    function renderLiveMatches(raw) {
      if (!liveBox) return;
      const q = normalizeText(raw);
      if (!q) {
        const quick = ['Bidasoa', 'Tamborrada', 'Caballería', '2026', '2016'];
        liveBox.innerHTML = quick
          .map(
            (term) =>
              `<a href="cantineras.html?q=${encodeURIComponent(term)}" class="live-result-chip"><span>Sugerencia</span> ${escapeHtml(term)}</a>`
          )
          .join('');
        return;
      }

      const hits = DATA.CANTINERAS.filter((c) =>
        normalizeText(`${c.name} ${c.company} ${c.year}`).includes(q)
      ).slice(0, 5);

      if (!hits.length) {
        liveBox.innerHTML = `<span class="live-result-chip" style="opacity:0.75;">Sin coincidencias directas · Pulsa «Abrir archivo» para explorar los 221 registros</span>`;
        return;
      }

      liveBox.innerHTML = hits
        .map(
          (c) => `
            <a href="cantineras.html?q=${encodeURIComponent(c.name)}" class="live-result-chip">
              <span>${escapeHtml(c.company)} · ${c.year}</span> ${escapeHtml(c.name)}
            </a>
          `
        )
        .join('');
    }

    if (input) {
      input.addEventListener('input', () => renderLiveMatches(input.value));
      renderLiveMatches('');
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input?.value.trim() || '';
      window.location.href = q ? `cantineras.html?q=${encodeURIComponent(q)}` : 'cantineras.html';
    });

    const previewGrid = document.getElementById('home-cantineras-grid');
    if (previewGrid) {
      const picks = [
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Tamborrada'),
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Escolta de Caballería'),
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Bidasoa'),
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Batería de Artillería'),
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Real Unión'),
        DATA.CANTINERAS.find((c) => c.year === 2026 && c.company === 'Anaka')
      ].filter(Boolean);

      previewGrid.innerHTML = picks
        .map((c) => {
          const album = getCantineraAlbum(c);
          return `
            <a href="cantineras.html?q=${encodeURIComponent(c.name)}" class="spot-card" data-cursor="ÁLBUM">
              <img src="${escapeHtml(album.photos[0].src)}" alt="${escapeHtml(c.name)} — ${escapeHtml(c.company)} ${c.year}" loading="lazy" />
              <div class="spot-card-info">
                <span>${escapeHtml(c.company)} · ${c.year}</span>
                <h3>${escapeHtml(c.name)}</h3>
              </div>
            </a>
          `;
        })
        .join('');
    }
  }

  /* ------------------------------------------------------------------------
     01 · HISTORIA (historia.html) — Dial Temporal Interactivo
     ------------------------------------------------------------------------ */
  function initHistoria() {
    const dial = document.getElementById('era-dial');
    const showcase = document.getElementById('era-showcase');
    if (dial && showcase && Array.isArray(DATA.HISTORY_ERAS)) {
      let idx = 0;

      function render() {
        dial.innerHTML = DATA.HISTORY_ERAS.map(
          (era, i) => `
            <button type="button" class="dial-btn ${i === idx ? 'is-active' : ''}" data-era-idx="${i}">
              <strong>${escapeHtml(era.year)}</strong>
              <span>${escapeHtml(era.span)}</span>
            </button>
          `
        ).join('');

        const e = DATA.HISTORY_ERAS[idx];
        showcase.innerHTML = `
          <div class="era-reading">
            <div class="era-reading-top">
              <span>${escapeHtml(e.span)}</span>
              <span>${escapeHtml(e.location)}</span>
            </div>
            <h2>${escapeHtml(e.title)}</h2>
            <p class="era-quote-lead">${escapeHtml(e.summary)}</p>
            <p class="era-copy">${escapeHtml(e.detail)}</p>
          </div>
          <aside class="era-aside">
            <div>
              <span style="font-family:var(--f-mono); font-size:0.68rem; letter-spacing:0.16em; text-transform:uppercase; color:rgba(255,255,255,0.55);">
                Hito histórico ${idx + 1} / ${DATA.HISTORY_ERAS.length}
              </span>
              <div class="era-giant-year">${escapeHtml(e.year)}</div>
            </div>
            <div class="era-facts-stack">
              ${e.facts
                .map(
                  (f) => `
                  <div class="era-fact-row">
                    <span>${escapeHtml(f.label)}</span>
                    <strong>${escapeHtml(f.value)}</strong>
                  </div>
                `
                )
                .join('')}
            </div>
            <div style="display:flex; gap:0.5rem;">
              <button type="button" class="btn btn--outline-dark btn--sm" data-era-step="-1">← Anterior</button>
              <button type="button" class="btn btn--red btn--sm" data-era-step="1">Siguiente →</button>
            </div>
          </aside>
        `;
      }

      dial.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-era-idx]');
        if (!btn) return;
        idx = Number(btn.dataset.eraIdx);
        render();
      });

      showcase.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-era-step]');
        if (!btn) return;
        idx = (idx + Number(btn.dataset.eraStep) + DATA.HISTORY_ERAS.length) % DATA.HISTORY_ERAS.length;
        render();
      });

      render();
    }

    const generalsGrid = document.getElementById('generals-grid');
    if (generalsGrid && Array.isArray(DATA.GENERALES_TRADICIONAL)) {
      generalsGrid.innerHTML = DATA.GENERALES_TRADICIONAL.map(
        (g) => `
          <div class="general-chip">
            <span>${escapeHtml(g.period)}</span>
            <strong>${escapeHtml(g.name)}</strong>
          </div>
        `
      ).join('');
    }

    // Subpágina historia-instituciones.html: Archivo completo de Generales 1880-2026 con buscador
    const fullGeneralsGrid = document.getElementById('generals-full-grid');
    const generalsInput = document.getElementById('generals-search-input');
    if (fullGeneralsGrid && Array.isArray(DATA.GENERALES_HISTORICOS)) {
      const renderFullGenerals = (rawQuery) => {
        const q = normalizeText(rawQuery);
        const list = DATA.GENERALES_HISTORICOS.filter((g) =>
          !q || normalizeText(`${g.years} ${g.name} ${g.note}`).includes(q)
        );
        fullGeneralsGrid.innerHTML = list.length
          ? list
              .map(
                (g) => `
                <article class="general-archive-card ${g.highlight ? 'general-archive-card--highlight' : ''}">
                  <span>${escapeHtml(g.years)}</span>
                  <strong>${escapeHtml(g.name)}</strong>
                  <p>${escapeHtml(g.note)}</p>
                </article>
              `
              )
              .join('')
          : '<p style="grid-column:1/-1; color:var(--muted-dark);">No se encontraron Generales con ese filtro.</p>';
      };
      generalsInput?.addEventListener('input', () => renderFullGenerals(generalsInput.value));
      renderFullGenerals('');
    }

    // Subpágina historia-instituciones.html: Archivo completo de Comandantes 1881-2026 con buscador
    const fullCommandersGrid = document.getElementById('commanders-full-grid');
    const commandersInput = document.getElementById('commanders-search-input');
    if (fullCommandersGrid && Array.isArray(DATA.COMANDANTES_HISTORICOS)) {
      const renderFullCommanders = (rawQuery) => {
        const q = normalizeText(rawQuery);
        const list = DATA.COMANDANTES_HISTORICOS.filter((c) =>
          !q || normalizeText(`${c.years} ${c.name} ${c.note}`).includes(q)
        );
        fullCommandersGrid.innerHTML = list.length
          ? list
              .map(
                (c) => `
                <article class="general-archive-card ${c.highlight ? 'general-archive-card--highlight' : ''}">
                  <span>${escapeHtml(c.years)}</span>
                  <strong>${escapeHtml(c.name)}</strong>
                  <p>${escapeHtml(c.note)}</p>
                </article>
              `
              )
              .join('')
          : '<p style="grid-column:1/-1; color:var(--muted-dark);">No se encontraron Comandantes con ese filtro.</p>';
      };
      commandersInput?.addEventListener('input', () => renderFullCommanders(commandersInput.value));
      renderFullCommanders('');
    }

    // Subpágina historia-anecdotario.html: Buscador y filtro por época/tema en las 50 anécdotas
    const anecList = document.getElementById('anecdotas-list');
    if (anecList) {
      const anecInput = document.getElementById('anec-search');
      const anecBtns = Array.from(document.querySelectorAll('[data-anec-filter]'));
      const anecCount = document.getElementById('anec-count');
      const anecEmpty = document.getElementById('anec-empty');
      const anecItems = Array.from(anecList.querySelectorAll('.tv-item'));
      let activeAnecCat = 'all';

      const applyAnecFilter = () => {
        const q = normalizeText(anecInput ? anecInput.value.trim() : '');
        const terms = q ? q.split(/\s+/).filter(Boolean) : [];
        let visible = 0;

        anecItems.forEach((item) => {
          const cats = (item.dataset.anecCats || '').split(/\s+/).filter(Boolean);
          const catOk = activeAnecCat === 'all' || cats.includes(activeAnecCat);
          const hay = normalizeText(item.textContent);
          const textOk = !terms.length || terms.every((t) => hay.includes(t));
          const show = catOk && textOk;
          item.hidden = !show;
          if (show) visible += 1;
        });

        if (anecCount) {
          anecCount.textContent = `${visible} ${visible === 1 ? 'anécdota mostrada' : 'anécdotas mostradas'}`;
        }
        if (anecEmpty) {
          anecEmpty.hidden = visible > 0;
        }
      };

      anecBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeAnecCat = btn.dataset.anecFilter || 'all';
          anecBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
          applyAnecFilter();
        });
      });

      anecInput?.addEventListener('input', applyAnecFilter);
      applyAnecFilter();
    }

    // Subpágina historia-tradiciones.html: Buscador instantáneo en el Glosario A–Z
    const glossaryGrid = document.getElementById('glossary-grid');
    if (glossaryGrid) {
      const glosInput = document.getElementById('glossary-search');
      const glosCount = document.getElementById('glossary-count');
      const glosCards = Array.from(glossaryGrid.querySelectorAll('.glossary-card'));

      const applyGlosFilter = () => {
        const q = normalizeText(glosInput ? glosInput.value.trim() : '');
        const terms = q ? q.split(/\s+/).filter(Boolean) : [];
        let visible = 0;
        glosCards.forEach((card) => {
          const hay = normalizeText(card.textContent);
          const show = !terms.length || terms.every((t) => hay.includes(t));
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (glosCount) {
          glosCount.textContent = `${visible} ${visible === 1 ? 'término' : 'términos'}`;
        }
      };

      glosInput?.addEventListener('input', applyGlosFilter);
      applyGlosFilter();
    }
  }

  /* ------------------------------------------------------------------------
     02 · COMPOSICIÓN (composicion.html) — Columna + Simulador SVG de Uniforme
     ------------------------------------------------------------------------ */
  function initComposicion() {
    const grid = document.getElementById('column-grid');
    const inspector = document.getElementById('inspector-card');
    const filterBtns = Array.from(document.querySelectorAll('[data-unit-filter]'));
    const modeBtns = Array.from(document.querySelectorAll('[data-uniform-mode]'));
    const svgStage = document.getElementById('uniform-svg-stage');
    const callout = document.getElementById('uniform-callout-box');
    const modeBadge = document.getElementById('uniform-mode-badge');
    if (!grid || !inspector) return;

    let filter = 'all';
    let selectedOrder = DATA.UNITS[0].order;

    function render() {
      const list = DATA.UNITS.filter((u) => filter === 'all' || u.group === filter);
      if (!list.some((u) => u.order === selectedOrder) && list.length) {
        selectedOrder = list[0].order;
      }

      grid.innerHTML = list
        .map(
          (u) => `
          <button type="button" class="u-node spotlight-card ${u.order === selectedOrder ? 'is-selected' : ''}" data-unit-order="${u.order}" data-cursor="VER">
            <div class="u-node-top">
              <span class="u-node-num">${u.order}</span>
              <span>${u.hasCantinera ? 'Cantinera' : 'Mando'}</span>
            </div>
            <strong>${escapeHtml(u.name)}</strong>
          </button>
        `
        )
        .join('');

      const u = DATA.UNITS.find((item) => item.order === selectedOrder) || list[0];
      if (!u) return;
      inspector.innerHTML = `
        <span style="font-family:var(--f-mono); font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; color:#ff6174;">
          Orden oficial · N.º ${escapeHtml(u.order)} · ${escapeHtml(u.groupLabel)}
        </span>
        <h2>${escapeHtml(u.name)}</h2>
        <p>${escapeHtml(u.description)}</p>
        ${
          u.strength
            ? `<div class="inspector-spec">
                 <span>Efectivos y estructura</span>
                 <div style="font-size:0.88rem;">${escapeHtml(u.strength)}</div>
               </div>`
            : ''
        }
        ${
          u.revista
            ? `<div class="inspector-spec">
                 <span>Revista de Armas / Cita previa</span>
                 <div style="font-size:0.88rem;">${escapeHtml(u.revista)}</div>
               </div>`
            : ''
        }
        <div class="inspector-spec">
          <span>Indumentaria de ordenanza</span>
          <div style="font-size:0.88rem;">${escapeHtml(u.uniform)}</div>
        </div>
        ${
          u.hasCantinera
            ? `<a href="cantineras.html?company=${encodeURIComponent(u.companyKey)}" class="btn btn--red" style="width:100%;" data-cursor="ABRIR">
                 Archivo de Cantineras: ${escapeHtml(u.companyKey)} →
               </a>`
            : `<div style="font-family:var(--f-mono); font-size:0.72rem; color:rgba(255,255,255,0.58);">
                 Unidad de cabecera · Desfila sin figura de Cantinera
               </div>`
        }
      `;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        filter = btn.dataset.unitFilter;
        render();
      });
    });

    grid.addEventListener('click', (e) => {
      const node = e.target.closest('[data-unit-order]');
      if (!node) return;
      selectedOrder = node.dataset.unitOrder;
      render();
    });

    const uniformTexts = {
      manana:
        '<strong>Por la mañana (06:50 – 11:00):</strong> El pañuelo rojo descansa doblado en el bolsillo superior izquierdo de la chaqueta negra, mientras la corbata roja marca la solemnidad de la Arrancada y la Revista.',
      tarde:
        '<strong>Por la tarde (18:30 – 21:30):</strong> Al bajar del Monte San Marcial y retomar el desfile desde Santa Elena, el pañuelo rojo se anuda al cuello sobre la chaqueta negra junto a la corbata, anunciando el clímax festivo.'
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.uniformMode;
        modeBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (svgStage) svgStage.dataset.mode = mode;
        if (callout) callout.innerHTML = uniformTexts[mode] || '';
        if (modeBadge) modeBadge.textContent = mode === 'manana' ? 'PAÑUELO EN EL BOLSILLO · MAÑANA' : 'PAÑUELO AL CUELLO · TARDE';
      });
    });

    // Filtro interactivo de Estado Mayor y unidades especiales en Composición
    const specialFilterBtns = Array.from(document.querySelectorAll('[data-special-filter]'));
    const specialCards = Array.from(document.querySelectorAll('[data-special-group]'));
    if (specialFilterBtns.length && specialCards.length) {
      specialFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.specialFilter;
          specialFilterBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          specialCards.forEach((card) => {
            card.hidden = target !== 'all' && card.dataset.specialGroup !== target;
          });
        });
      });
    }

    // Filtro interactivo de biografías históricas de las 15 Compañías en Composición
    const eraFilterBtns = Array.from(document.querySelectorAll('[data-company-era-filter]'));
    const eraCards = Array.from(document.querySelectorAll('[data-company-era]'));
    if (eraFilterBtns.length && eraCards.length) {
      eraFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.companyEraFilter;
          eraFilterBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          eraCards.forEach((card) => {
            card.hidden = target !== 'all' && card.dataset.companyEra !== target;
          });
        });
      });
    }

    // Compañías desaparecidas 1889-1957 en Composición (mismo formato .timeline-vertical que Las 15 Compañías)
    const vanishedGrid = document.getElementById('vanished-grid');
    if (vanishedGrid && Array.isArray(DATA.COMPANIAS_DESAPARECIDAS)) {
      vanishedGrid.innerHTML = DATA.COMPANIAS_DESAPARECIDAS.map((c) => {
        const era = c.era || 'treinta';
        const detailsHtml =
          Array.isArray(c.details) && c.details.length
            ? `<ul class="lore-list">${c.details.map((d) => `<li>${d}</li>`).join('')}</ul>`
            : '';
        const sourcesHtml = c.sources
          ? `<div class="source-ref"><strong>Fuentes</strong><span>${c.sources}</span></div>`
          : '';
        return `
            <div class="tv-item" id="${escapeHtml(c.id || '')}" data-vanished-era="${escapeHtml(era)}">
              <time>${escapeHtml(c.years)}${c.type ? ` · ${escapeHtml(c.type)}` : ''}</time>
              <h3>${escapeHtml(c.name)}</h3>
              <p>${escapeHtml(c.desc)}</p>
              ${detailsHtml}
              ${sourcesHtml}
            </div>
          `;
      }).join('');

      const vanishedFilterBtns = Array.from(document.querySelectorAll('[data-vanished-filter]'));
      const vanishedCards = Array.from(vanishedGrid.querySelectorAll('[data-vanished-era]'));
      if (vanishedFilterBtns.length && vanishedCards.length) {
        vanishedFilterBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = btn.dataset.vanishedFilter;
            vanishedFilterBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            vanishedCards.forEach((card) => {
              card.hidden = target !== 'all' && card.dataset.vanishedEra !== target;
            });
          });
        });
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     03 · MÚSICA (musica.html) — AnalyserNode Real + Canvas 60fps + Pads
     ------------------------------------------------------------------------ */
  function initMusica() {
    const canvas = document.getElementById('audio-spectrum-canvas');
    const rowsEl = document.getElementById('track-rows');
    const filterBtns = Array.from(document.querySelectorAll('[data-music-filter]'));
    const hudStatus = document.getElementById('spectrum-status');
    const hudTime = document.getElementById('spectrum-time');
    const nowTitle = document.getElementById('deck-now');
    const deckMeta = document.getElementById('deck-meta');
    const progressWrap = document.getElementById('deck-progress-wrap');
    const progressInput = document.getElementById('deck-progress');
    const toggleBtn = document.getElementById('deck-toggle-btn');
    const stopBtn = document.getElementById('deck-stop-btn');
    if (!rowsEl || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    let filter = 'all';
    let playingId = null;
    let isPlaying = false;
    let isSeeking = false;
    let loadToken = 0;

    // Motor principal: Web Audio API (fetch + decodeAudioData -> BufferSource -> AnalyserNode)
    // Funciona con cualquier proxy/servidor estático (sin depender de CORS ni HTTP Range 206)
    let audioCtx = null;
    let analyser = null;
    let freqData = null;
    const bufferCache = new Map();

    let activeSource = null;
    let currentBuffer = null;
    let startedAt = 0;
    let pauseOffset = 0;

    // Respaldo HTMLAudio sin crossOrigin (por si se abre localmente vía file://)
    let usingFallback = false;
    const fallbackAudio = new Audio();
    fallbackAudio.preload = 'auto';

    function ensureAudioGraph() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        audioCtx = new AC();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        analyser.connect(audioCtx.destination);
        freqData = new Uint8Array(analyser.frequencyBinCount);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return true;
    }

    function stopBufferSource() {
      if (activeSource) {
        activeSource.onended = null;
        try {
          activeSource.stop();
        } catch (_) {}
        try {
          activeSource.disconnect();
        } catch (_) {}
        activeSource = null;
      }
    }

    function formatTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '--:--';
      const total = Math.floor(sec);
      const mins = Math.floor(total / 60);
      const rem = total % 60;
      return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    }

    function getDuration() {
      if (usingFallback) {
        return Number.isFinite(fallbackAudio.duration) && fallbackAudio.duration > 0 ? fallbackAudio.duration : 0;
      }
      return currentBuffer ? currentBuffer.duration : 0;
    }

    function getCurrentTime() {
      if (usingFallback) return fallbackAudio.currentTime || 0;
      if (!currentBuffer) return 0;
      if (isPlaying && audioCtx) {
        return Math.min(currentBuffer.duration, pauseOffset + Math.max(0, audioCtx.currentTime - startedAt));
      }
      return Math.min(currentBuffer.duration, pauseOffset);
    }

    function updateProgressUI() {
      const dur = getDuration();
      const cur = getCurrentTime();
      if (hudTime) {
        hudTime.textContent = `${formatTime(cur)} / ${dur ? formatTime(dur) : '--:--'}`;
      }
      if (progressInput && !isSeeking) {
        const pct = dur ? Math.min(100, (cur / dur) * 100) : 0;
        progressInput.value = String(Math.round(pct * 10));
        progressInput.style.setProperty('--progress', `${pct.toFixed(2)}%`);
      }
    }

    function setLiveHUD(state) {
      if (!hudStatus) return;
      if (state === 'live') {
        hudStatus.textContent = 'ANALYSER · EN VIVO';
        hudStatus.classList.add('live');
      } else if (state === 'loading') {
        hudStatus.textContent = 'CARGANDO MARCHA…';
        hudStatus.classList.add('live');
      } else if (state === 'paused') {
        hudStatus.textContent = 'ANALYSER · EN PAUSA';
        hudStatus.classList.remove('live');
      } else {
        hudStatus.textContent = 'ANALYSER · EN ESPERA';
        hudStatus.classList.remove('live');
      }
    }

    function startBufferFrom(offsetSec) {
      if (!audioCtx || !analyser || !currentBuffer) return;
      stopBufferSource();
      const safeOffset = Math.max(0, Math.min(offsetSec, Math.max(0, currentBuffer.duration - 0.05)));
      const src = audioCtx.createBufferSource();
      src.buffer = currentBuffer;
      src.connect(analyser);
      src.onended = () => {
        if (activeSource === src && isPlaying) {
          stopPlayback();
        }
      };
      activeSource = src;
      pauseOffset = safeOffset;
      startedAt = audioCtx.currentTime;
      isPlaying = true;
      src.start(0, safeOffset);
      setLiveHUD('live');
      if (toggleBtn) toggleBtn.textContent = 'Pausar';
      updateProgressUI();
      renderRows();
    }

    // Visualizador Canvas 60fps conectado al AnalyserNode real de los MP3
    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, pageAbort ? { signal: pageAbort.signal } : undefined);

    let idlePhase = 0;
    let musicaAlive = true;
    let spectrumRaf = null;
    function drawSpectrum() {
      if (!musicaAlive) return;
      idlePhase += 0.028;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2 + 6;
      const baseR = Math.min(w, h) * 0.25;
      ctx2d.clearRect(0, 0, w, h);

      if (isPlaying && !usingFallback) {
        updateProgressUI();
      }

      if (analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
      }

      // Energía de graves/parches para latido orgánico del tambor central
      let energy = 0;
      if (freqData && isPlaying && !usingFallback) {
        for (let i = 1; i < 14; i++) energy += freqData[i];
        energy = energy / (13 * 255);
      } else if (isPlaying && usingFallback) {
        energy = 0.22 + (Math.sin(idlePhase * 3.1) * 0.5 + 0.5) * 0.28;
      }

      // Halo radial suave carmesí
      const grad = ctx2d.createRadialGradient(cx, cy, baseR * 0.3, cx, cy, baseR * (1.8 + energy * 0.72));
      grad.addColorStop(0, `rgba(217, 4, 41, ${0.26 + energy * 0.38})`);
      grad.addColorStop(1, 'rgba(217, 4, 41, 0)');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, baseR * 2.1, 0, Math.PI * 2);
      ctx2d.fill();

      // Anillo orbital orgánico exterior (curva continua con rango real graves→agudos)
      const points = 64;
      const usableBins = freqData ? Math.min(72, freqData.length - 2) : 0;
      ctx2d.beginPath();
      for (let i = 0; i <= points; i++) {
        const idx = i % points;
        const angle = (idx / points) * Math.PI * 2 - Math.PI / 2;
        const binIndex = usableBins ? 2 + Math.floor((idx / points) * usableBins) : 0;
        const bin =
          freqData && isPlaying && !usingFallback
            ? freqData[binIndex] / 255
            : isPlaying && usingFallback
              ? (Math.sin(idlePhase * 3.6 + idx * 0.45) * 0.5 + 0.5) * 0.42
              : 0;
        const idle = (Math.sin(idlePhase * 1.4 + idx * 0.35) * 0.5 + 0.5) * 0.1;
        const r = baseR + Math.max(bin, idle) * baseR * 0.88;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.closePath();
      ctx2d.fillStyle = 'rgba(217, 4, 41, 0.14)';
      ctx2d.fill();
      ctx2d.strokeStyle = '#d90429';
      ctx2d.lineWidth = 2.4;
      ctx2d.stroke();

      // Rayos espectrales delicados en blanco y rojo
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2 - Math.PI / 2;
        const binIndex = usableBins ? 2 + Math.floor((i / 48) * usableBins) : 0;
        const bin =
          freqData && isPlaying && !usingFallback
            ? freqData[binIndex] / 255
            : isPlaying && usingFallback
              ? (Math.sin(idlePhase * 4.2 + i * 0.65) * 0.5 + 0.5) * 0.4
              : 0;
        const idle = (Math.sin(idlePhase + i * 0.5) * 0.5 + 0.5) * 0.08;
        const len = 8 + Math.max(bin, idle) * baseR * 0.74;
        const x1 = cx + Math.cos(angle) * (baseR * 0.86);
        const y1 = cy + Math.sin(angle) * (baseR * 0.86);
        const x2 = cx + Math.cos(angle) * (baseR * 0.86 + len);
        const y2 = cy + Math.sin(angle) * (baseR * 0.86 + len);

        ctx2d.beginPath();
        ctx2d.moveTo(x1, y1);
        ctx2d.lineTo(x2, y2);
        ctx2d.strokeStyle = bin > 0.32 ? '#ff4d63' : 'rgba(255, 255, 255, 0.26)';
        ctx2d.lineWidth = 2;
        ctx2d.lineCap = 'round';
        ctx2d.stroke();
      }

      // Núcleo circular interior (como el parche del tambor)
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, baseR * (0.64 + energy * 0.12), 0, Math.PI * 2);
      ctx2d.fillStyle = '#09090b';
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.24)';
      ctx2d.lineWidth = 1.5;
      ctx2d.stroke();

      spectrumRaf = requestAnimationFrame(drawSpectrum);
    }
    spectrumRaf = requestAnimationFrame(drawSpectrum);

    registerPageCleanup(() => {
      musicaAlive = false;
      if (spectrumRaf) {
        cancelAnimationFrame(spectrumRaf);
        spectrumRaf = null;
      }
      stopPlayback();
    });

    function stopPlayback() {
      loadToken += 1;
      stopBufferSource();
      fallbackAudio.pause();
      try {
        fallbackAudio.currentTime = 0;
      } catch (_) {}
      usingFallback = false;
      currentBuffer = null;
      playingId = null;
      isPlaying = false;
      pauseOffset = 0;
      setLiveHUD('idle');
      if (hudTime) hudTime.textContent = '00:00 / --:--';
      if (nowTitle) nowTitle.textContent = 'Elige una marcha del 30 de junio';
      if (deckMeta) deckMeta.textContent = 'Pulsa el botón de reproducción en cualquier marcha de la lista.';
      if (progressWrap) progressWrap.hidden = true;
      if (progressInput) {
        progressInput.value = '0';
        progressInput.style.setProperty('--progress', '0%');
      }
      if (toggleBtn) toggleBtn.textContent = 'Pausar';
      renderRows();
    }

    async function startMarch(march) {
      if (window.ALARDE_SOUNDTRACK && typeof window.ALARDE_SOUNDTRACK.stop === 'function') {
        window.ALARDE_SOUNDTRACK.stop();
      }
      const ready = ensureAudioGraph();
      loadToken += 1;
      const myToken = loadToken;

      stopBufferSource();
      fallbackAudio.pause();
      usingFallback = false;
      currentBuffer = null;
      isPlaying = false;
      pauseOffset = 0;
      playingId = march.id;

      if (nowTitle) nowTitle.textContent = march.title;
      if (deckMeta) deckMeta.textContent = `${march.time} · ${march.place} · ${march.performers}`;
      if (progressWrap) progressWrap.hidden = false;
      if (progressInput) {
        progressInput.value = '0';
        progressInput.style.setProperty('--progress', '0%');
      }
      if (hudTime) hudTime.textContent = '00:00 / --:--';
      if (toggleBtn) toggleBtn.textContent = 'Pausar';
      setLiveHUD('loading');
      renderRows();

      if (ready && audioCtx) {
        try {
          let decoded = bufferCache.get(march.id);
          if (!decoded) {
            const resp = await fetch(march.audio, { credentials: 'same-origin' });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const raw = await resp.arrayBuffer();
            decoded = await audioCtx.decodeAudioData(raw.slice(0));
            bufferCache.set(march.id, decoded);
          }
          if (myToken !== loadToken) return;
          if (audioCtx.state === 'suspended') {
            await audioCtx.resume();
          }
          currentBuffer = decoded;
          startBufferFrom(0);
          return;
        } catch (err) {
          if (myToken !== loadToken) return;
          // Respaldo limpio sin crossOrigin (por ejemplo al abrir desde file://)
          console.warn('Usando reproductor de respaldo para', march.audio, err);
        }
      }

      usingFallback = true;
      fallbackAudio.src = march.audio;
      fallbackAudio.currentTime = 0;
      try {
        await fallbackAudio.play();
        if (myToken !== loadToken) {
          fallbackAudio.pause();
          return;
        }
        isPlaying = true;
        setLiveHUD('live');
        if (toggleBtn) toggleBtn.textContent = 'Pausar';
        updateProgressUI();
        renderRows();
      } catch (err) {
        if (myToken !== loadToken) return;
        isPlaying = false;
        setLiveHUD('paused');
        if (toggleBtn) toggleBtn.textContent = 'Reanudar';
        if (deckMeta) {
          deckMeta.textContent = `No se pudo reproducir ${march.audio}. Comprueba el volumen o recarga la página.`;
        }
        renderRows();
      }
    }

    function togglePauseResume() {
      if (!playingId) return;
      ensureAudioGraph();

      if (usingFallback) {
        if (fallbackAudio.paused) {
          fallbackAudio.play().then(() => {
            isPlaying = true;
            setLiveHUD('live');
            if (toggleBtn) toggleBtn.textContent = 'Pausar';
            renderRows();
          }).catch(() => {});
        } else {
          fallbackAudio.pause();
          isPlaying = false;
          setLiveHUD('paused');
          if (toggleBtn) toggleBtn.textContent = 'Reanudar';
          renderRows();
        }
        return;
      }

      if (!currentBuffer) return;

      if (isPlaying) {
        pauseOffset = getCurrentTime();
        stopBufferSource();
        isPlaying = false;
        setLiveHUD('paused');
        if (toggleBtn) toggleBtn.textContent = 'Reanudar';
        updateProgressUI();
        renderRows();
      } else {
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        startBufferFrom(pauseOffset);
      }
    }

    fallbackAudio.addEventListener('timeupdate', () => {
      if (usingFallback) updateProgressUI();
    });
    fallbackAudio.addEventListener('loadedmetadata', () => {
      if (usingFallback) updateProgressUI();
    });
    fallbackAudio.addEventListener('ended', () => {
      if (usingFallback) stopPlayback();
    });

    if (progressInput) {
      progressInput.addEventListener('input', () => {
        isSeeking = true;
        const pct = Number(progressInput.value) / 10;
        progressInput.style.setProperty('--progress', `${pct.toFixed(2)}%`);
        const dur = getDuration();
        if (dur > 0 && hudTime) {
          hudTime.textContent = `${formatTime((pct / 100) * dur)} / ${formatTime(dur)}`;
        }
      });
      progressInput.addEventListener('change', () => {
        const dur = getDuration();
        if (dur > 0) {
          const target = (Number(progressInput.value) / 1000) * dur;
          if (usingFallback) {
            fallbackAudio.currentTime = target;
          } else if (currentBuffer) {
            pauseOffset = target;
            if (isPlaying) startBufferFrom(target);
          }
        }
        isSeeking = false;
        updateProgressUI();
      });
    }

    function renderRows() {
      const list = DATA.MARCHES.filter((m) => filter === 'all' || m.period === filter || m.period === 'ambos');
      rowsEl.innerHTML = list
        .map((m) => {
          const isCurrent = m.id === playingId;
          const rowPlaying = isCurrent && isPlaying;
          return `
            <article class="t-row ${isCurrent ? 'is-playing' : ''}">
              <button type="button" class="t-play" data-play-id="${m.id}" data-cursor="${rowPlaying ? 'PAUSA' : 'PLAY'}" aria-label="${
            rowPlaying ? 'Pausar' : 'Reproducir'
          } ${escapeHtml(m.title)}">
                ${
                  rowPlaying
                    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>'
                    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
                }
              </button>
              <div>
                <div class="t-meta">${escapeHtml(m.time)} · ${escapeHtml(m.place)}</div>
                <h3>${escapeHtml(m.title)}</h3>
                <p>${escapeHtml(m.description)}</p>
                ${m.origin ? `<div class="t-origin">${escapeHtml(m.origin)}</div>` : ''}
              </div>
              <div class="t-perf">${escapeHtml(m.performers)}</div>
            </article>
          `;
        })
        .join('');
    }

    filterBtns.forEach((b) => {
      b.addEventListener('click', () => {
        filterBtns.forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        filter = b.dataset.musicFilter;
        renderRows();
      });
    });

    rowsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-play-id]');
      if (!btn) return;
      const id = btn.dataset.playId;
      if (id === playingId) {
        togglePauseResume();
        return;
      }
      const m = DATA.MARCHES.find((x) => x.id === id);
      if (m) startMarch(m);
    });

    toggleBtn?.addEventListener('click', togglePauseResume);
    stopBtn?.addEventListener('click', stopPlayback);
    renderRows();

    const directorsGrid = document.getElementById('directors-grid');
    if (directorsGrid && Array.isArray(DATA.DIRECTORES_BANDA)) {
      directorsGrid.innerHTML = DATA.DIRECTORES_BANDA.map(
        (d) => `
          <article class="director-chip">
            <span>${escapeHtml(d.years)}</span>
            <strong>${escapeHtml(d.name)}</strong>
            <small>${escapeHtml(d.note)}</small>
          </article>
        `
      ).join('');
    }
  }

  /* ------------------------------------------------------------------------
     04 · RECORRIDO (recorrido.html) — Trazado Animado + Autoplay Tour
     ------------------------------------------------------------------------ */
  function initRecorrido() {
    const routeBtns = Array.from(document.querySelectorAll('[data-route-key]'));
    const prevBtn = document.getElementById('tour-prev');
    const nextBtn = document.getElementById('tour-next');
    const autoBtn = document.getElementById('tour-auto');
    const fillEl = document.getElementById('route-progress-fill');
    const mapTitle = document.getElementById('map-title');
    const mapBadge = document.getElementById('map-badge');
    const svgBasePath = document.getElementById('svg-base-path');
    const svgActivePath = document.getElementById('svg-active-path');
    const svgNodes = document.getElementById('svg-nodes');
    const streetsEl = document.getElementById('map-streets-text');
    const feedEl = document.getElementById('stops-feed');
    if (!svgActivePath || !feedEl) return;

    let routeKey = 'manana';
    let stopIdx = 0;
    let autoTimer = null;

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      if (autoBtn) autoBtn.textContent = '▶ Reproducir recorrido';
    }

    function selectStop(i) {
      const route = DATA.ROUTES[routeKey];
      if (!route) return;
      stopIdx = (i + route.stops.length) % route.stops.length;
      const pct = ((stopIdx + 1) / route.stops.length) * 100;
      if (fillEl) fillEl.style.width = `${pct}%`;

      // Animar el trazo SVG proporcional al progreso de paradas
      const totalLen = svgActivePath.getTotalLength();
      svgActivePath.style.strokeDasharray = `${totalLen}`;
      const progressFrac = route.stops.length > 1 ? stopIdx / (route.stops.length - 1) : 1;
      svgActivePath.style.strokeDashoffset = `${totalLen * (1 - Math.max(0.08, progressFrac))}`;

      const activeId = route.stops[stopIdx].id;
      svgNodes.querySelectorAll('.map-node-g').forEach((g) => {
        const active = g.dataset.stopId === activeId;
        const dot = g.querySelector('.nd');
        const halo = g.querySelector('.nh');
        if (dot) {
          dot.setAttribute('r', active ? '10' : '6.5');
          dot.setAttribute('fill', active ? '#d90429' : '#ffffff');
        }
        if (halo) {
          halo.setAttribute('r', active ? '20' : '11');
          halo.setAttribute('fill', active ? 'rgba(217, 4, 41, 0.34)' : 'rgba(255, 255, 255, 0.08)');
        }
      });

      feedEl.querySelectorAll('.stop-item').forEach((card) => {
        card.classList.toggle('is-active', card.dataset.stopId === activeId);
      });
    }

    function renderRoute(key) {
      stopAuto();
      routeKey = key;
      stopIdx = 0;
      const route = DATA.ROUTES[key];
      if (!route) return;

      mapTitle.textContent = route.title;
      mapBadge.textContent = route.badge;
      streetsEl.textContent = route.streets;
      svgBasePath.setAttribute('d', route.pathD);
      svgActivePath.setAttribute('d', route.pathD);

      svgNodes.innerHTML = route.stops
        .map(
          (s, i) => `
          <g class="map-node-g" data-stop-id="${s.id}" data-stop-i="${i}" style="cursor:pointer;" tabindex="0" role="button" aria-label="${escapeHtml(
            s.name
          )}">
            <circle class="nh" cx="${s.x}" cy="${s.y}" r="11" fill="rgba(255,255,255,0.08)" />
            <circle class="nd" cx="${s.x}" cy="${s.y}" r="6.5" fill="#ffffff" stroke="#080809" stroke-width="2" />
            <text x="${s.x}" y="${s.y - 17}" text-anchor="middle" class="map-node-label-dark">${i + 1}. ${escapeHtml(
            s.name.split('(')[0].trim()
          )}</text>
          </g>
        `
        )
        .join('');

      feedEl.innerHTML = route.stops
        .map(
          (s, i) => `
          <article class="stop-item" data-stop-id="${s.id}" data-stop-i="${i}">
            <div class="stop-item-top">
              <span class="tm">0${i + 1} · ${escapeHtml(s.time)}</span>
              <span>${escapeHtml(s.music)}</span>
            </div>
            <h3>${escapeHtml(s.name)}</h3>
            <p>${escapeHtml(s.desc)}</p>
          </article>
        `
        )
        .join('');

      selectStop(0);
    }

    routeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        routeBtns.forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        renderRoute(b.dataset.routeKey);
      });
    });

    prevBtn?.addEventListener('click', () => {
      stopAuto();
      selectStop(stopIdx - 1);
    });

    nextBtn?.addEventListener('click', () => {
      stopAuto();
      selectStop(stopIdx + 1);
    });

    autoBtn?.addEventListener('click', () => {
      if (autoTimer) {
        stopAuto();
        return;
      }
      autoBtn.textContent = '■ Pausar recorrido';
      autoTimer = setInterval(() => selectStop(stopIdx + 1), 2400);
    });

    registerPageCleanup(stopAuto);

    svgNodes.addEventListener('click', (e) => {
      const g = e.target.closest('.map-node-g');
      if (g) {
        stopAuto();
        selectStop(Number(g.dataset.stopI));
      }
    });

    feedEl.addEventListener('click', (e) => {
      const card = e.target.closest('.stop-item');
      if (card) {
        stopAuto();
        selectStop(Number(card.dataset.stopI));
      }
    });

    const revistaGrid = document.getElementById('revista-grid');
    if (revistaGrid && Array.isArray(DATA.REVISTA_DE_ARMAS)) {
      revistaGrid.innerHTML = DATA.REVISTA_DE_ARMAS.map(
        (item) => `
          <div class="revista-item">
            <time>${escapeHtml(item.time)}</time>
            <strong>${escapeHtml(item.company)}</strong>
            <span>${escapeHtml(item.place)}</span>
          </div>
        `
      ).join('');
    }

    renderRoute('manana');
  }

  /* ------------------------------------------------------------------------
     UTILIDADES DE ENVÍO PARA REVISIÓN EDITORIAL (FOTOGRAFÍAS Y CANTINERAS)
     ------------------------------------------------------------------------ */
  function bindFilePreview(inputEl, boxEl, thumbsEl, nameEl, sizeEl, statusEl) {
    if (!inputEl || !boxEl) return () => {};
    const cfg = DATA.SUBMISSION_CONFIG || {};
    const maxFiles = cfg.maxFilesPerEmail || 5;
    const maxMB = cfg.maxTotalMB || cfg.maxFileSizeMB || 5;
    const allowedMime = ['image/jpeg', 'image/png', 'image/webp', 'application/zip', 'application/x-zip-compressed'];

    function clearPreview() {
      boxEl.hidden = true;
      if (thumbsEl) thumbsEl.innerHTML = '';
      if (nameEl) nameEl.textContent = '';
      if (sizeEl) sizeEl.textContent = '';
    }

    inputEl.addEventListener('change', () => {
      const files = Array.from(inputEl.files || []);
      if (!files.length) {
        clearPreview();
        return;
      }

      if (files.length > maxFiles) {
        inputEl.value = '';
        clearPreview();
        if (statusEl) {
          statusEl.className = 'form-status is-err';
          statusEl.textContent = `Puedes adjuntar hasta ${maxFiles} archivos aquí. Para enviar más fotos a la vez, cambia a la pestaña «Muchas fotos (enlace a carpeta)».`;
        }
        return;
      }

      let totalBytes = 0;
      for (const f of files) {
        const isZip = f.name.toLowerCase().endsWith('.zip');
        if (!allowedMime.includes(f.type) && !isZip) {
          inputEl.value = '';
          clearPreview();
          if (statusEl) {
            statusEl.className = 'form-status is-err';
            statusEl.textContent = `Formato no admitido (${f.name}). Usa JPG, PNG, WebP o ZIP.`;
          }
          return;
        }
        totalBytes += f.size;
      }

      const totalMB = totalBytes / (1024 * 1024);
      if (totalMB > maxMB) {
        inputEl.value = '';
        clearPreview();
        if (statusEl) {
          statusEl.className = 'form-status is-err';
          statusEl.textContent = `Los archivos suman ${totalMB.toFixed(1)} MB (máximo ${maxMB} MB por correo). Para lotes más pesados, cambia a «Muchas fotos (enlace a carpeta)».`;
        }
        return;
      }

      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      if (thumbsEl) thumbsEl.innerHTML = '';
      files.forEach((f) => {
        if (f.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = () => {
            if (!thumbsEl) return;
            const img = document.createElement('img');
            img.src = reader.result;
            img.alt = f.name;
            thumbsEl.appendChild(img);
          };
          reader.readAsDataURL(f);
        } else if (thumbsEl) {
          const badge = document.createElement('span');
          badge.className = 'upload-preview-zip';
          badge.textContent = `ZIP · ${f.name}`;
          thumbsEl.appendChild(badge);
        }
      });

      if (nameEl) {
        nameEl.textContent =
          files.length === 1 ? files[0].name : `${files.length} archivos seleccionados`;
      }
      if (sizeEl) {
        sizeEl.textContent = `${totalMB.toFixed(2)} MB en total · Listo para enviar a revisión`;
      }
      boxEl.hidden = false;
    });

    return clearPreview;
  }

  function bindSubmitModeSwitch({ prefix, requiredInActive, onReset }) {
    const switchEl = document.querySelector(`[data-mode-switch="${prefix}"]`);
    const filesPane = document.getElementById(`${prefix}-mode-files`);
    const linkPane = document.getElementById(`${prefix}-mode-link`);
    const fileInput = document.getElementById(`${prefix}-file`);
    const linkInput = document.getElementById(`${prefix}-link`);
    const tipEl = document.getElementById(`${prefix}-bulk-tip`);
    if (!switchEl || !filesPane || !linkPane) return { getMode: () => 'files', setMode: () => {} };

    // Si se configuró un buzón externo en js/data.js, añadir acceso directo en el consejo
    const bulkUrl = (DATA.SUBMISSION_CONFIG?.bulkUploadUrl || '').trim();
    if (bulkUrl && tipEl) {
      const extra = document.createElement('div');
      extra.style.marginTop = '0.45rem';
      extra.innerHTML = `También puedes subir el lote directamente en nuestro <a href="${escapeHtml(bulkUrl)}" target="_blank" rel="noopener noreferrer">buzón para lotes grandes →</a>.`;
      tipEl.appendChild(extra);
    }

    const btns = Array.from(switchEl.querySelectorAll('[data-submit-mode]'));
    let currentMode = 'files';

    function setMode(mode) {
      currentMode = mode === 'link' ? 'link' : 'files';
      btns.forEach((b) => {
        const active = b.dataset.submitMode === currentMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      filesPane.hidden = currentMode !== 'files';
      linkPane.hidden = currentMode !== 'link';

      if (currentMode === 'files') {
        if (linkInput) {
          linkInput.value = '';
          linkInput.required = false;
        }
        if (fileInput) fileInput.required = Boolean(requiredInActive);
      } else {
        if (fileInput) {
          fileInput.value = '';
          fileInput.required = false;
        }
        if (typeof onReset === 'function') onReset();
        if (linkInput) linkInput.required = Boolean(requiredInActive);
      }

      // Adaptar textos del formulario según el modo elegido (fotografias.html)
      if (prefix === 'up') {
        const titleLabel = document.querySelector('label[for="up-title"] span');
        const titleInput = document.getElementById('up-title');
        const submitBtn = document.getElementById('up-submit-btn');
        if (titleLabel) {
          titleLabel.textContent =
            currentMode === 'link' ? 'Título del álbum o lote de fotos' : 'Título de la fotografía (o grupo de fotos)';
        }
        if (titleInput) {
          titleInput.placeholder =
            currentMode === 'link'
              ? 'Ej.: Álbum completo Alarde 2025 (35 fotos)'
              : 'Ej.: Arrancada desde el balcón de San Marcial';
        }
        if (submitBtn && !submitBtn.disabled) {
          submitBtn.textContent =
            currentMode === 'link' ? 'Enviar enlace del álbum para revisión' : 'Enviar fotos para revisión';
        }
      }
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => setMode(b.dataset.submitMode));
    });

    setMode('files');
    return { getMode: () => currentMode, setMode };
  }

  async function submitFormForReview({ form, fileInput, statusEl, submitBtn, defaultLabel, successMessage, onSuccess }) {
    const cfg = DATA.SUBMISSION_CONFIG || {};
    const email = (cfg.recipientEmail || '').trim();
    const customEndpoint = (cfg.customEndpoint || '').trim();
    const maxMB = cfg.maxTotalMB || cfg.maxFileSizeMB || 5;
    const files = Array.from(fileInput?.files || []);
    const hasFiles = files.length > 0;
    const totalBytes = files.reduce((acc, f) => acc + f.size, 0);

    if (hasFiles && totalBytes > maxMB * 1024 * 1024) {
      statusEl.className = 'form-status is-err';
      statusEl.textContent = `Los archivos superan el límite de ${maxMB} MB. Usa la opción de enlace a carpeta para lotes grandes.`;
      return;
    }

    // Si aún no se ha configurado el correo real en js/data.js
    const isPlaceholder = !customEndpoint && (!email || email.includes('TU-CORREO@ejemplo.com'));
    if (isPlaceholder) {
      statusEl.className = 'form-status is-info';
      statusEl.innerHTML =
        '<strong>Envío pendiente de activar:</strong> este formulario está listo para funcionar con revisión previa. Solo falta indicar tu correo real en <code>js/data.js</code> (<code>SUBMISSION_CONFIG.recipientEmail</code>).';
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando para revisión…';
    }
    statusEl.className = 'form-status is-info';
    statusEl.textContent = 'Enviando tu propuesta al administrador…';

    try {
      if (customEndpoint) {
        const res = await fetch(customEndpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } else if (hasFiles) {
        // FormSubmit requiere envío multipart nativo (vía iframe oculto para evitar CORS y mantener la página abierta)
        let iframe = document.getElementById('alarde-review-iframe');
        if (!iframe) {
          iframe = document.createElement('iframe');
          iframe.id = 'alarde-review-iframe';
          iframe.name = 'alarde-review-iframe';
          iframe.style.display = 'none';
          document.body.appendChild(iframe);
        }
        form.action = `https://formsubmit.co/${encodeURIComponent(email)}`;
        form.method = 'POST';
        form.enctype = 'multipart/form-data';
        form.target = 'alarde-review-iframe';

        await new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          iframe.addEventListener('load', finish, { once: true });
          HTMLFormElement.prototype.submit.call(form);
          setTimeout(finish, 3500);
        });
      } else {
        // Sin adjunto (ej. enlace a álbum o propuesta de datos): envío AJAX limpio con respuesta JSON real
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      }

      form.reset();
      if (typeof onSuccess === 'function') onSuccess();
      statusEl.className = 'form-status is-ok';
      statusEl.textContent = successMessage;
    } catch (_) {
      statusEl.className = 'form-status is-err';
      statusEl.textContent = 'No se pudo completar el envío en este momento. Comprueba tu conexión e inténtalo de nuevo.';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  }

  /* ------------------------------------------------------------------------
     05 · CANTINERAS (cantineras.html) — Buscador Ctrl+K + Galería/Tabla
     ------------------------------------------------------------------------ */
  function initCantineras() {
    const searchInput = document.getElementById('cantinera-search');
    const yearSelect = document.getElementById('cantinera-year');
    const compSelect = document.getElementById('cantinera-company');
    const resetBtn = document.getElementById('cantinera-reset');
    const sortSelect = document.getElementById('cantinera-sort');
    const quickStrip = document.getElementById('quick-strip');
    const summaryEl = document.getElementById('archive-summary');
    const alertEl = document.getElementById('suspended-alert');
    const resultsEl = document.getElementById('cantineras-results');
    const modeBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
    const statCount = document.getElementById('kpi-cantineras-count');

    const detailModal = document.getElementById('detail-modal');
    const detailCard = document.getElementById('detail-modal-card');
    const addModal = document.getElementById('add-modal');
    const openAddBtn = document.getElementById('open-add-modal');
    const addForm = document.getElementById('add-cantinera-form');
    const addCompSelect = document.getElementById('add-company');
    const addStatus = document.getElementById('add-form-status');
    const addFileInput = document.getElementById('add-file');
    const addSubmitBtn = document.getElementById('add-submit-btn');
    if (!resultsEl) return;

    const clearAddPreview = bindFilePreview(
      addFileInput,
      document.getElementById('add-preview-box'),
      document.getElementById('add-preview-thumbs'),
      document.getElementById('add-preview-name'),
      document.getElementById('add-preview-size'),
      addStatus
    );
    const addModeCtrl = bindSubmitModeSwitch({
      prefix: 'add',
      requiredInActive: false,
      onReset: clearAddPreview
    });

    let viewMode = 'cards';
    let pageLimit = 60;
    const records = DATA.CANTINERAS.map((item, idx) => ({ ...item, id: `base-${idx}` }));

    function syncUrl() {
      const params = new URLSearchParams();
      if (searchInput.value.trim()) params.set('q', searchInput.value.trim());
      if (yearSelect.value !== 'all') params.set('year', yearSelect.value);
      if (compSelect.value !== 'all') params.set('company', compSelect.value);
      const qs = params.toString();
      window.history.replaceState({}, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
    }

    const vanishedRecords = records.filter((r) => r.vanished);
    const vanishedCompaniesInArchive = Array.from(
      new Set(vanishedRecords.map((r) => r.company))
    ).sort((a, b) => a.localeCompare(b, 'es'));
    const vanishedCount = vanishedRecords.length;
    const vanishedMinYear = vanishedRecords.length ? Math.min(...vanishedRecords.map((r) => r.year)) : 1900;
    const vanishedMaxYear = vanishedRecords.length ? Math.max(...vanishedRecords.map((r) => r.year)) : 1957;

    function populateFilters() {
      const yKeep = yearSelect.value || 'all';
      const cKeep = compSelect.value || 'all';

      const allVanishedNames = Array.from(
        new Set([
          ...vanishedCompaniesInArchive,
          ...(DATA.COMPANIAS_DESAPARECIDAS || []).map((v) => v.name.replace(/^Compañía\s+/i, ''))
        ])
      );

      compSelect.innerHTML = [
        `<option value="all">Todas las compañías y unidades (${DATA.COMPANIES_WITH_CANTINERA.length + vanishedCompaniesInArchive.length})</option>`,
        `<option value="__vanished__">★ Solo compañías desaparecidas (${vanishedCount} · ${vanishedMinYear}–${vanishedMaxYear})</option>`,
        `<optgroup label="19 Compañías y Unidades actuales">`,
        ...DATA.COMPANIES_WITH_CANTINERA.map(
          (c, i) => `<option value="${escapeHtml(c)}">${String(i + 1).padStart(2, '0')} · ${escapeHtml(c)}</option>`
        ),
        `</optgroup>`,
        `<optgroup label="Compañías desaparecidas (${vanishedMinYear}–${vanishedMaxYear})">`,
        ...vanishedCompaniesInArchive.map((c) => {
          const n = records.filter((r) => r.company === c).length;
          return `<option value="${escapeHtml(c)}">Histórica · ${escapeHtml(c)} (${n})</option>`;
        }),
        `</optgroup>`
      ].join('');
      compSelect.value = cKeep;

      if (addCompSelect) {
        addCompSelect.innerHTML = [
          `<optgroup label="19 Compañías y Unidades actuales">`,
          ...DATA.COMPANIES_WITH_CANTINERA.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`),
          `</optgroup>`,
          `<optgroup label="Compañías desaparecidas (1889–1957)">`,
          ...allVanishedNames.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)} (desaparecida)</option>`),
          `</optgroup>`
        ].join('');
      }

      const years = Array.from(
        new Set([...records.map((r) => r.year), ...Object.keys(DATA.SUSPENDED_YEARS).map(Number)])
      ).sort((a, b) => b - a);

      yearSelect.innerHTML = [
        `<option value="all">Todos los años (${years.length})</option>`,
        ...years.map((y) => `<option value="${y}">${y}${DATA.SUSPENDED_YEARS[y] ? ' (Sin Alarde)' : ''}</option>`)
      ].join('');
      yearSelect.value = yKeep;

      const quickYears = [2026, 2025, 2024, 2022, 2019, 1997, 1980, 1954, 1936, 1919, 1901, 1887];
      quickStrip.innerHTML = `
        <span class="quick-strip-lbl">Acceso rápido:</span>
        <button type="button" class="chip-btn" data-qy="all">Todos</button>
        <button type="button" class="chip-btn" data-qvanished="1">Desaparecidas (${vanishedCount})</button>
        ${quickYears.map((y) => `<button type="button" class="chip-btn" data-qy="${y}">${y}</button>`).join('')}
      `;

      const fmtCount = records.length.toLocaleString('es-ES');
      if (statCount) statCount.textContent = fmtCount;
      const doorCountEl = document.getElementById('door-cantineras-count');
      if (doorCountEl) doorCountEl.textContent = fmtCount;
    }

    function openArchiveTab(scrollToPanel) {
      const btn = document.querySelector('[data-tab-btn="archivo"]');
      if (btn && !btn.classList.contains('is-active')) {
        btn.click();
      }
      if (scrollToPanel) {
        const doors = document.querySelector('.cantineras-doors');
        if (doors) {
          doors.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (window.innerWidth > 900) {
          setTimeout(() => searchInput.focus({ preventScroll: true }), 260);
        }
      }
    }

    const figuraDoorBtn = document.querySelector('[data-tab-btn="figura"]');
    const archivoDoorBtn = document.querySelector('[data-tab-btn="archivo"]');
    const figuraDoorState = document.querySelector('[data-door-state="figura"]');
    function syncDoorLabels() {
      if (figuraDoorState && figuraDoorBtn) {
        figuraDoorState.textContent = figuraDoorBtn.classList.contains('is-active') ? 'Leyendo' : 'Leer dossier';
      }
    }
    figuraDoorBtn?.addEventListener('click', () => requestAnimationFrame(syncDoorLabels));
    archivoDoorBtn?.addEventListener('click', () => requestAnimationFrame(syncDoorLabels));

    document.querySelectorAll('[data-jump-tab="archivo"]').forEach((el) => {
      el.addEventListener('click', () => {
        openArchiveTab(true);
        requestAnimationFrame(syncDoorLabels);
      });
    });

    document.querySelectorAll('[data-open-add-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        if (openAddBtn) openAddBtn.click();
      });
    });

    function hydrateFromUrl() {
      const p = new URLSearchParams(window.location.search);
      let hasSearchFilter = false;
      if (p.get('q')) {
        searchInput.value = p.get('q');
        hasSearchFilter = true;
      }
      if (p.get('year') && Array.from(yearSelect.options).some((o) => o.value === p.get('year'))) {
        yearSelect.value = p.get('year');
        hasSearchFilter = true;
      }
      if (p.get('company') && Array.from(compSelect.options).some((o) => o.value === p.get('company'))) {
        compSelect.value = p.get('company');
        hasSearchFilter = true;
      }
      if (hasSearchFilter) {
        openArchiveTab(false);
      }
    }

    function render(keepLimit = false) {
      const rawQ = searchInput.value.trim();
      const q = normalizeText(rawQ);
      const yVal = yearSelect.value;
      const cVal = compSelect.value;
      const sortVal = sortSelect.value;

      const step = viewMode === 'table' ? 120 : 60;
      if (!keepLimit) pageLimit = step;

      quickStrip.querySelectorAll('[data-qy]').forEach((b) => {
        b.classList.toggle('is-active', cVal !== '__vanished__' && b.dataset.qy === yVal);
      });
      const vanBtn = quickStrip.querySelector('[data-qvanished]');
      if (vanBtn) vanBtn.classList.toggle('is-active', cVal === '__vanished__');

      const typedY = /^\d{4}$/.test(rawQ) ? Number(rawQ) : null;
      const checkY = yVal !== 'all' ? Number(yVal) : typedY;
      if (checkY && DATA.SUSPENDED_YEARS[checkY]) {
        const info = DATA.SUSPENDED_YEARS[checkY];
        alertEl.hidden = false;
        alertEl.innerHTML = `<strong>${escapeHtml(info.title)}</strong><p>${escapeHtml(info.text)}</p>`;
      } else {
        alertEl.hidden = true;
        alertEl.innerHTML = '';
      }

      const list = records
        .filter((r) => {
          if (yVal !== 'all' && String(r.year) !== yVal) return false;
          if (cVal === '__vanished__') {
            if (!r.vanished) return false;
          } else if (cVal !== 'all' && r.company !== cVal) {
            return false;
          }
          if (q) {
            return normalizeText(
              `${r.name} ${r.company} ${r.year} ${r.note || ''} ${r.source || ''} ${r.vanished ? 'desaparecida historica' : ''}`
            ).includes(q);
          }
          return true;
        })
        .sort((a, b) => {
          if (sortVal === 'year-desc') return b.year - a.year || getCompanyOrderIndex(a.company) - getCompanyOrderIndex(b.company);
          if (sortVal === 'year-asc') return a.year - b.year || getCompanyOrderIndex(a.company) - getCompanyOrderIndex(b.company);
          if (sortVal === 'name-asc') return a.name.localeCompare(b.name, 'es');
          if (sortVal === 'order-asc') return getCompanyOrderIndex(a.company) - getCompanyOrderIndex(b.company) || b.year - a.year;
          return 0;
        });

      const shown = list.slice(0, pageLimit);
      const remaining = list.length - shown.length;

      summaryEl.innerHTML =
        remaining > 0
          ? `Mostrando <strong>${shown.length.toLocaleString('es-ES')}</strong> de <strong>${list.length.toLocaleString('es-ES')}</strong> cantineras encontradas (${records.length.toLocaleString('es-ES')} confirmadas en el archivo)`
          : `Mostrando <strong>${list.length.toLocaleString('es-ES')}</strong> ${
              list.length === 1 ? 'cantinera' : 'cantineras'
            } de ${records.length.toLocaleString('es-ES')} registros confirmados`;
      syncUrl();

      if (!list.length) {
        resultsEl.innerHTML = `
          <div class="archive-empty-box">
            <h3 style="font-family:var(--f-display); margin:0 0 0.5rem;">Sin resultados para esta búsqueda</h3>
            <p style="margin:0 0 1.25rem; color:var(--muted-dark);">Limpia los filtros o añade un nuevo registro histórico al archivo.</p>
            <button type="button" class="btn btn--black btn--sm" id="empty-reset">Ver todo el archivo</button>
          </div>
        `;
        document.getElementById('empty-reset')?.addEventListener('click', resetAll);
        return;
      }

      const loadMoreHtml =
        remaining > 0
          ? `
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.75rem; margin-top:2rem; padding-top:1.25rem; border-top:1px solid var(--border-light);">
              <button type="button" class="btn btn--black btn--sm" id="cantineras-load-more">
                Mostrar ${Math.min(step, remaining)} cantineras más (${remaining.toLocaleString('es-ES')} restantes)
              </button>
              ${
                remaining <= 400
                  ? `<button type="button" class="btn btn--outline-light btn--sm" id="cantineras-show-all">Mostrar las ${list.length.toLocaleString('es-ES')}</button>`
                  : ''
              }
            </div>
          `
          : '';

      if (viewMode === 'table') {
        resultsEl.innerHTML = `
          <div class="c-table-shell">
            <table class="c-table">
              <thead>
                <tr><th>Año</th><th>Cantinera</th><th>Compañía / Unidad</th><th>Orden</th></tr>
              </thead>
              <tbody>
                ${shown
                  .map(
                    (c) => `
                    <tr data-open-id="${escapeHtml(c.id)}">
                      <td style="font-family:var(--f-mono); font-weight:700; color:var(--red);">${c.year}</td>
                      <td style="font-family:var(--f-display); font-weight:700; font-size:1.05rem;">${escapeHtml(c.name)}</td>
                      <td>${escapeHtml(c.company)}${c.vanished ? ' <span class="c-plate-vanished-tag">Desaparecida</span>' : ''}</td>
                      <td style="font-family:var(--f-mono);">${
                        c.vanished ? 'Histórica' : `#${String(getCompanyOrderIndex(c.company) + 1).padStart(2, '0')}`
                      }</td>
                    </tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          ${loadMoreHtml}
        `;
      } else {
        resultsEl.innerHTML = `
          <div class="cantineras-cards">
            ${shown
              .map((c) => {
                const album = getCantineraAlbum(c);
                const cover = album.photos[0];
                return `
                  <article class="c-plate spotlight-card" data-open-id="${escapeHtml(c.id)}" data-cursor="ÁLBUM" tabindex="0" role="button" aria-label="Ver álbum y ficha de ${escapeHtml(
                    c.name
                  )}">
                    <div class="c-plate-photo-wrap">
                      <img src="${escapeHtml(cover.src)}" alt="${escapeHtml(c.name)} — ${escapeHtml(c.company)} ${c.year}" loading="lazy" />
                      <div class="c-plate-photo-badges">
                        <span class="c-plate-year">${c.year}</span>
                        <span class="c-plate-photo-count">${album.photos.length} fotos</span>
                      </div>
                    </div>
                    <div class="c-plate-content">
                      <h3 class="c-plate-name">${escapeHtml(c.name)}</h3>
                      <div class="c-plate-comp">
                        <span>${escapeHtml(c.company)}</span>
                        ${c.vanished ? '<span class="c-plate-vanished-tag">Desaparecida</span>' : ''}
                      </div>
                      ${c.note ? `<p class="c-plate-note">${escapeHtml(c.note)}</p>` : ''}
                      <span class="c-plate-album-cta">Ver álbum fotográfico y ficha →</span>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
          ${loadMoreHtml}
        `;
      }

      document.getElementById('cantineras-load-more')?.addEventListener('click', () => {
        pageLimit += step;
        render(true);
      });
      document.getElementById('cantineras-show-all')?.addEventListener('click', () => {
        pageLimit = list.length;
        render(true);
      });
    }

    function resetAll() {
      searchInput.value = '';
      yearSelect.value = 'all';
      compSelect.value = 'all';
      sortSelect.value = 'year-desc';
      render(false);
    }

    let currentDetailId = null;
    let currentAlbumIdx = 0;

    function openDetail(id, startPhotoIdx = 0) {
      const r = records.find((x) => x.id === id);
      if (!r || !detailModal || !detailCard) return;

      currentDetailId = id;
      const album = getCantineraAlbum(r);
      currentAlbumIdx = Math.max(0, Math.min(startPhotoIdx, album.photos.length - 1));
      const activePhoto = album.photos[currentAlbumIdx];

      const order = getCompanyOrderIndex(r.company) + 1;
      const yCount = records.filter((x) => x.year === r.year).length;
      const cCount = records.filter((x) => x.company === r.company).length;
      const mounted = r.company === 'Escolta de Caballería' || r.company === 'Batería de Artillería';

      const sourceHtml = r.source
        ? `<div class="source-ref" style="margin:0 0 1.25rem;">
            <strong>Fuente verificada</strong>
            <span>${
              r.sourceUrl
                ? `<a href="${escapeHtml(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.source)} ↗</a>`
                : escapeHtml(r.source)
            }</span>
          </div>`
        : '';

      detailCard.classList.add('modal-card--wide');
      detailCard.innerHTML = `
        <div class="modal-top">
          <div>
            <span class="eyebrow" style="margin-bottom:0.25rem;">Álbum y Ficha Confirmada · ${r.year}${
        r.vanished ? ' · Compañía desaparecida' : ''
      }</span>
            <h3>${escapeHtml(r.name)}</h3>
          </div>
          <button type="button" class="modal-close-btn" data-close-modal aria-label="Cerrar">✕</button>
        </div>
        <div class="modal-inner">
          <!-- Apartado dedicado a las fotografías de esta Cantinera -->
          <div class="cantinera-album">
            <div class="album-stage">
              <img src="${escapeHtml(activePhoto.src)}" alt="${escapeHtml(activePhoto.label)}" />
              <button type="button" class="album-nav-btn album-nav-btn--prev" data-album-step="-1" aria-label="Foto anterior">←</button>
              <button type="button" class="album-nav-btn album-nav-btn--next" data-album-step="1" aria-label="Siguiente foto">→</button>
              <div class="album-stage-caption">
                <span>${escapeHtml(activePhoto.label)}</span>
                <strong>${currentAlbumIdx + 1} / ${album.photos.length}</strong>
              </div>
            </div>

            <div class="album-thumbs" role="list" aria-label="Miniaturas de ${escapeHtml(r.name)}">
              ${album.photos
                .map(
                  (ph, i) => `
                  <button type="button" class="album-thumb ${i === currentAlbumIdx ? 'is-active' : ''}" data-album-idx="${i}" aria-label="Ver foto ${
                    i + 1
                  }">
                    <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.label)}" />
                  </button>
                `
                )
                .join('')}
            </div>

            <div class="album-upload-bar">
              <span>¿Tienes fotografías históricas de ${escapeHtml(r.name)} (${r.year})? Envíalas para revisión y publicación en su álbum.</span>
              <button type="button" class="album-upload-label" id="propose-cantinera-photo">
                Proponer foto →
              </button>
            </div>
          </div>

          <div class="spec-grid-2">
            <div class="spec-tile"><span>Compañía / Unidad</span><strong>${escapeHtml(r.company)}</strong></div>
            <div class="spec-tile"><span>Jornada</span><strong>30 de junio de ${r.year}</strong></div>
            <div class="spec-tile"><span>${r.vanished ? 'Estado histórico' : 'Orden oficial'}</span><strong>${
        r.vanished ? 'Compañía desaparecida' : `${order}.ª Cantinera`
      }</strong></div>
            <div class="spec-tile"><span>Desfile</span><strong>${mounted ? 'A caballo · Fusta' : 'A pie · Abanico y barrilito'}</strong></div>
          </div>

          <p style="margin:0 0 1.15rem; color:var(--muted-dark); font-size:0.92rem;">
            ${
              r.note
                ? `<strong>Nota histórica:</strong> ${escapeHtml(r.note)}`
                : `Representó con orgullo a <strong>${escapeHtml(r.company)}</strong> durante el Alarde de San Marcial de ${r.year}, recibiendo el aplauso de toda la ciudad de Irun.`
            }
          </p>

          ${sourceHtml}

          <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
            <button type="button" class="btn btn--red btn--sm" data-m-year="${r.year}">Ver las ${yCount} de ${r.year}</button>
            <button type="button" class="btn btn--outline-light btn--sm" data-m-comp="${escapeHtml(r.company)}">Ver ${escapeHtml(
        r.company
      )} (${cCount})</button>
            ${
              r.companyAnchor
                ? `<a class="btn btn--black btn--sm" href="composicion.html#${escapeHtml(r.companyAnchor)}">Historia de la compañía →</a>`
                : ''
            }
          </div>
        </div>
      `;

      // Proponer fotografía para esta cantinera (abre el modal de envío moderado pre-rellenado)
      const proposeBtn = document.getElementById('propose-cantinera-photo');
      proposeBtn?.addEventListener('click', () => {
        closeModals();
        if (!addModal) return;
        const nameEl = document.getElementById('add-name');
        const yearEl = document.getElementById('add-year');
        if (nameEl) nameEl.value = r.name;
        if (yearEl) yearEl.value = String(r.year);
        if (addCompSelect) addCompSelect.value = r.company;
        clearAddPreview();
        if (addStatus) {
          addStatus.className = 'form-status';
          addStatus.textContent = '';
        }
        addModal.classList.add('is-open');
        addModal.setAttribute('aria-hidden', 'false');
      });

      detailModal.classList.add('is-open');
      detailModal.setAttribute('aria-hidden', 'false');
    }

    function closeModals() {
      currentDetailId = null;
      [detailModal, addModal].forEach((m) => {
        if (!m) return;
        m.classList.remove('is-open');
        m.setAttribute('aria-hidden', 'true');
      });
    }

    // Atajos de teclado: flechas en álbum, Esc para cerrar
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') {
          closeModals();
        } else if (currentDetailId && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          const r = records.find((x) => x.id === currentDetailId);
          if (!r) return;
          const len = getCantineraAlbum(r).photos.length;
          const step = e.key === 'ArrowRight' ? 1 : -1;
          openDetail(currentDetailId, (currentAlbumIdx + step + len) % len);
        }
      },
      pageAbort ? { signal: pageAbort.signal } : undefined
    );

    searchInput.addEventListener('input', render);
    yearSelect.addEventListener('change', render);
    compSelect.addEventListener('change', render);
    sortSelect.addEventListener('change', render);
    resetBtn.addEventListener('click', resetAll);

    quickStrip.addEventListener('click', (e) => {
      const vBtn = e.target.closest('[data-qvanished]');
      if (vBtn) {
        yearSelect.value = 'all';
        compSelect.value = compSelect.value === '__vanished__' ? 'all' : '__vanished__';
        render();
        return;
      }
      const b = e.target.closest('[data-qy]');
      if (!b) return;
      if (compSelect.value === '__vanished__') compSelect.value = 'all';
      yearSelect.value = b.dataset.qy;
      render();
    });

    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        modeBtns.forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        viewMode = b.dataset.viewMode;
        render();
      });
    });

    resultsEl.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open-id]');
      if (t) openDetail(t.dataset.openId);
    });

    detailModal?.addEventListener('click', (e) => {
      if (e.target === detailModal || e.target.closest('[data-close-modal]')) {
        closeModals();
        return;
      }
      const thumb = e.target.closest('[data-album-idx]');
      if (thumb && currentDetailId) {
        openDetail(currentDetailId, Number(thumb.dataset.albumIdx));
        return;
      }
      const stepBtn = e.target.closest('[data-album-step]');
      if (stepBtn && currentDetailId) {
        const r = records.find((x) => x.id === currentDetailId);
        if (r) {
          const len = getCantineraAlbum(r).photos.length;
          openDetail(currentDetailId, (currentAlbumIdx + Number(stepBtn.dataset.albumStep) + len) % len);
        }
        return;
      }
      const yb = e.target.closest('[data-m-year]');
      if (yb) {
        searchInput.value = '';
        compSelect.value = 'all';
        yearSelect.value = yb.dataset.mYear;
        render();
        closeModals();
        return;
      }
      const cb = e.target.closest('[data-m-comp]');
      if (cb) {
        searchInput.value = '';
        yearSelect.value = 'all';
        compSelect.value = cb.dataset.mComp;
        render();
        closeModals();
      }
    });

    openAddBtn?.addEventListener('click', () => {
      addForm?.reset();
      clearAddPreview();
      addModeCtrl.setMode('files');
      addStatus.className = 'form-status';
      addStatus.textContent = '';
      addModal.classList.add('is-open');
      addModal.setAttribute('aria-hidden', 'false');
    });

    addModal?.addEventListener('click', (e) => {
      if (e.target === addModal || e.target.closest('[data-close-modal]')) closeModals();
    });

    addForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('add-name')?.value.trim();
      const year = Number(document.getElementById('add-year')?.value);
      const sender = document.getElementById('add-sender')?.value.trim();
      const consent = document.getElementById('add-consent')?.checked;

      if (!name || !year || year < 1880 || year > 2100) {
        addStatus.className = 'form-status is-err';
        addStatus.textContent = 'Introduce el nombre de la Cantinera y un año válido (1880–2100).';
        return;
      }
      if (!sender || !consent) {
        addStatus.className = 'form-status is-err';
        addStatus.textContent = 'Indica tu nombre y marca la casilla de autorización antes de enviar.';
        return;
      }

      submitFormForReview({
        form: addForm,
        fileInput: addModeCtrl.getMode() === 'files' ? addFileInput : null,
        statusEl: addStatus,
        submitBtn: addSubmitBtn,
        defaultLabel: 'Enviar propuesta para revisión',
        successMessage: `¡Recibida! La propuesta de ${name} (${year}) se ha enviado al administrador y se publicará tras revisión.`,
        onSuccess: () => {
          clearAddPreview();
          addModeCtrl.setMode('files');
        }
      });
    });

    populateFilters();
    hydrateFromUrl();
    render();
  }

  /* ------------------------------------------------------------------------
     FOTOGRAFÍAS (fotografias.html) — Galería Curada + Lightbox + Envío a Revisión
     ------------------------------------------------------------------------ */
  function initFotografias() {
    const mosaicEl = document.getElementById('photo-mosaic');
    const filterBtns = Array.from(document.querySelectorAll('[data-gallery-cat]'));
    const lightbox = document.getElementById('photo-lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbTitle = document.getElementById('lb-title');
    const lbCaption = document.getElementById('lb-caption');
    const lbMeta = document.getElementById('lb-meta');
    const lbCount = document.getElementById('lb-count');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const lbClose = document.getElementById('lb-close');

    const openUploadBtn = document.getElementById('open-upload-photo');
    const uploadModal = document.getElementById('upload-photo-modal');
    const uploadForm = document.getElementById('upload-photo-form');
    const uploadStatus = document.getElementById('upload-photo-status');
    const upFileInput = document.getElementById('up-file');
    const upLinkInput = document.getElementById('up-link');
    const upSubmitBtn = document.getElementById('up-submit-btn');
    if (!mosaicEl) return;

    const clearUpPreview = bindFilePreview(
      upFileInput,
      document.getElementById('up-preview-box'),
      document.getElementById('up-preview-thumbs'),
      document.getElementById('up-preview-name'),
      document.getElementById('up-preview-size'),
      uploadStatus
    );
    const upModeCtrl = bindSubmitModeSwitch({
      prefix: 'up',
      requiredInActive: true,
      onReset: clearUpPreview
    });

    let activeCat = 'all';
    let currentVisible = [];
    let lbIndex = 0;

    // Galería 100% curada por el administrador desde DATA.GALLERY_PHOTOS
    const photos = DATA.GALLERY_PHOTOS || [];

    function renderMosaic() {
      currentVisible = photos.filter((p) => activeCat === 'all' || p.category === activeCat);
      mosaicEl.innerHTML = currentVisible
        .map((p, idx) => {
          const spanClass = p.span === 'wide' ? 'photo-tile--wide' : p.span === 'tall' ? 'photo-tile--tall' : '';
          return `
            <figure class="photo-tile ${spanClass}" style="margin:0;" data-lb-idx="${idx}" tabindex="0" role="button" aria-label="Ampliar fotografía: ${escapeHtml(
            p.title
          )}">
              <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.title)}" loading="lazy" />
              <figcaption class="photo-tile-overlay">
                <span class="photo-tile-cat">${escapeHtml(p.categoryLabel)}</span>
                <div class="photo-tile-info">
                  <h3>${escapeHtml(p.title)}</h3>
                  <span>${escapeHtml(p.place)} · ${escapeHtml(p.time)}</span>
                </div>
              </figcaption>
            </figure>
          `;
        })
        .join('');
    }

    function openLightbox(idx) {
      if (!currentVisible.length || !lightbox) return;
      lbIndex = (idx + currentVisible.length) % currentVisible.length;
      const p = currentVisible[lbIndex];
      lbImg.src = p.src;
      lbImg.alt = p.title;
      lbTitle.textContent = p.title;
      lbCaption.textContent = p.caption;
      lbMeta.textContent = `${p.categoryLabel} · ${p.place} · ${p.time}`;
      lbCount.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(currentVisible.length).padStart(2, '0')}`;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightbox?.classList.remove('is-open');
      lightbox?.setAttribute('aria-hidden', 'true');
    }

    filterBtns.forEach((b) => {
      b.addEventListener('click', () => {
        filterBtns.forEach((x) => x.classList.remove('is-active'));
        b.classList.add('is-active');
        activeCat = b.dataset.galleryCat;
        renderMosaic();
      });
    });

    mosaicEl.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-lb-idx]');
      if (tile) openLightbox(Number(tile.dataset.lbIdx));
    });

    lbPrev?.addEventListener('click', () => openLightbox(lbIndex - 1));
    lbNext?.addEventListener('click', () => openLightbox(lbIndex + 1));
    lbClose?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener(
      'keydown',
      (e) => {
        if (lightbox?.classList.contains('is-open')) {
          if (e.key === 'Escape') closeLightbox();
          if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
          if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
        } else if (e.key === 'Escape') {
          uploadModal?.classList.remove('is-open');
          uploadModal?.setAttribute('aria-hidden', 'true');
        }
      },
      pageAbort ? { signal: pageAbort.signal } : undefined
    );

    // Abrir modal de envío de fotografía para revisión editorial
    openUploadBtn?.addEventListener('click', () => {
      uploadForm?.reset();
      clearUpPreview();
      upModeCtrl.setMode('files');
      uploadStatus.className = 'form-status';
      uploadStatus.textContent = '';
      uploadModal?.classList.add('is-open');
      uploadModal?.setAttribute('aria-hidden', 'false');
    });

    uploadModal?.addEventListener('click', (e) => {
      if (e.target === uploadModal || e.target.closest('[data-close-modal]')) {
        uploadModal.classList.remove('is-open');
        uploadModal.setAttribute('aria-hidden', 'true');
      }
    });

    uploadForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const mode = upModeCtrl.getMode();
      const filesCount = upFileInput?.files?.length || 0;
      const albumLink = upLinkInput?.value.trim() || '';
      const title = document.getElementById('up-title')?.value.trim();
      const author = document.getElementById('up-author')?.value.trim();
      const consent = document.getElementById('up-consent')?.checked;

      if (mode === 'files' && !filesCount) {
        uploadStatus.className = 'form-status is-err';
        uploadStatus.textContent = 'Selecciona entre 1 y 5 imágenes (o cambia a «Muchas fotos» para pegar un enlace).';
        return;
      }
      if (mode === 'link' && !albumLink) {
        uploadStatus.className = 'form-status is-err';
        uploadStatus.textContent = 'Pega el enlace compartido de tu carpeta o álbum (Google Fotos, Drive, WeTransfer, Dropbox…).';
        return;
      }
      if (!title || !author) {
        uploadStatus.className = 'form-status is-err';
        uploadStatus.textContent = 'Escribe un título para la foto o lote e indica tu nombre.';
        return;
      }
      if (!consent) {
        uploadStatus.className = 'form-status is-err';
        uploadStatus.textContent = 'Debes confirmar la autorización antes de enviar las fotografías.';
        return;
      }

      submitFormForReview({
        form: uploadForm,
        fileInput: mode === 'files' ? upFileInput : null,
        statusEl: uploadStatus,
        submitBtn: upSubmitBtn,
        defaultLabel: 'Enviar para revisión',
        successMessage:
          mode === 'link'
            ? `¡Recibido! Tu enlace del lote «${title}» ha pasado a revisión editorial.`
            : `¡Recibida! Tu propuesta «${title}» (${filesCount} ${filesCount === 1 ? 'archivo' : 'archivos'}) ha pasado a revisión editorial y no se publicará hasta ser aprobada.`,
        onSuccess: () => {
          clearUpPreview();
          upModeCtrl.setMode('files');
        }
      });
    });

    renderMosaic();
  }

  /* ------------------------------------------------------------------------
     SOBRE MÍ Y CONTACTO (sobre-mi.html) — Formulario directo de correo
     ------------------------------------------------------------------------ */
  function initSobreMi() {
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');
    const submitBtn = document.getElementById('ct-submit-btn');
    if (!contactForm || !contactStatus) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ct-name')?.value.trim();
      const email = document.getElementById('ct-email')?.value.trim();
      const message = document.getElementById('ct-message')?.value.trim();

      if (!name || !email || !message) {
        contactStatus.className = 'form-status is-err';
        contactStatus.textContent = 'Completa tu nombre, correo electrónico y mensaje antes de enviar.';
        return;
      }

      submitFormForReview({
        form: contactForm,
        fileInput: null,
        statusEl: contactStatus,
        submitBtn,
        defaultLabel: 'Enviar mensaje →',
        successMessage: `¡Gracias, ${name}! Tu mensaje se ha enviado correctamente. Te responderé lo antes posible.`
      });
    });
  }

  /* ------------------------------------------------------------------------
     FUENTES Y BIBLIOGRAFÍA (fuentes.html) — Buscador y filtro por bloque
     ------------------------------------------------------------------------ */
  function initFuentes() {
    const searchInput = document.getElementById('fuentes-search');
    const filterBtns = Array.from(document.querySelectorAll('[data-source-filter]'));
    const chapters = Array.from(document.querySelectorAll('.prose-chapter[data-source-cat]'));
    const countEl = document.getElementById('fuentes-count');
    const emptyEl = document.getElementById('fuentes-empty');
    if (!chapters.length) return;

    let activeCat = 'all';

    function normalize(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function applyFilter() {
      const q = normalize(searchInput ? searchInput.value.trim() : '');
      let visibleItems = 0;

      chapters.forEach((chapter) => {
        const cat = chapter.dataset.sourceCat;
        const catMatches = activeCat === 'all' || cat === activeCat;
        const items = Array.from(chapter.querySelectorAll('.source-item'));
        let chapterVisible = 0;

        items.forEach((item) => {
          const textMatches = !q || normalize(item.textContent).includes(q);
          const show = catMatches && textMatches;
          item.hidden = !show;
          if (show) {
            chapterVisible += 1;
            visibleItems += 1;
          }
        });

        chapter.hidden = chapterVisible === 0;
      });

      if (countEl) {
        countEl.textContent = `${visibleItems} ${visibleItems === 1 ? 'referencia mostrada' : 'referencias mostradas'}`;
      }
      if (emptyEl) {
        emptyEl.hidden = visibleItems > 0;
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.sourceFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    applyFilter();
  }

  function bootCurrentPage() {
    if (pageAbort) {
      try {
        pageAbort.abort();
      } catch (_) {}
    }
    pageCleanups.forEach((fn) => {
      try {
        fn();
      } catch (_) {}
    });
    pageCleanups = [];
    pageAbort = typeof AbortController !== 'undefined' ? new AbortController() : null;

    initClock();
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'historia') initHistoria();
    if (page === 'composicion') initComposicion();
    if (page === 'musica') initMusica();
    if (page === 'recorrido') initRecorrido();
    if (page === 'fotografias') initFotografias();
    if (page === 'cantineras') initCantineras();
    if (page === 'sobre-mi') initSobreMi();
    if (page === 'fuentes') initFuentes();
  }

  window.ALARDE_BOOT_PAGE = bootCurrentPage;

  document.addEventListener('DOMContentLoaded', bootCurrentPage);
})();

