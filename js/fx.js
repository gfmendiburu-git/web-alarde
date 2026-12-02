/* ==========================================================================
   ALARDE DE SAN MARCIAL — MOTOR DE MICRO-INTERACCIONES Y CANVAS CREATIVO
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Cursor Magnético Contextual (solo puntero fino)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

      const target = e.target.closest('[data-cursor]');
      if (target) {
        ring.textContent = target.dataset.cursor;
        ring.classList.add('is-expanded');
      } else {
        ring.textContent = '';
        ring.classList.remove('is-expanded');
      }
    });

    document.addEventListener('mouseleave', () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    function animate() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    // Efecto magnético sutil en botones .magnetic
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Canvas Cinético de Pólvora y Ondas Carmesí (Portada)
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -999, y: -999, active: false };
    const particles = [];

    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 64; i++) {
      particles.push({
        x: Math.random() * (w || 1200),
        y: Math.random() * (h || 800),
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.18 - Math.random() * 0.55,
        r: 1 + Math.random() * 2.2,
        isRed: Math.random() < 0.65,
        alpha: 0.25 + Math.random() * 0.55
      });
    }

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    let t = 0;
    function frame() {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);

      // Tres ondas finas rítmicas (evocando el redoble de tambores)
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        const baseY = h * (0.28 + k * 0.24);
        for (let x = 0; x <= w; x += 18) {
          const wave = Math.sin(x * 0.0055 + t * (1.2 + k * 0.35) + k * 1.4) * (16 + k * 8);
          const pull = mouse.active ? Math.exp(-Math.hypot(x - mouse.x, baseY - mouse.y) / 220) * -28 : 0;
          const y = baseY + wave + pull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = k === 1 ? 'rgba(217, 4, 41, 0.22)' : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = k === 1 ? 1.6 : 1;
        ctx.stroke();
      }

      // Chispas sutiles de pólvora en rojo y blanco
      for (const p of particles) {
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            p.vx += (dx / dist) * 0.08;
            p.vy += (dy / dist) * 0.08;
          }
        }
        p.vx *= 0.985;
        p.vy = Math.max(-1.4, p.vy * 0.99 - 0.003);
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isRed
          ? `rgba(217, 4, 41, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.45})`;
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     3. Tilt 3D + Spotlight interactivo
     ------------------------------------------------------------------------ */
  function initCardFx() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }

  /* ------------------------------------------------------------------------
     4. Galería Horizontal Arrastrable (Portada)
     ------------------------------------------------------------------------ */
  function initHorizontalRail() {
    const rail = document.getElementById('chapters-rail');
    const prevBtn = document.getElementById('rail-prev');
    const nextBtn = document.getElementById('rail-next');
    if (!rail) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    rail.addEventListener('mousedown', (e) => {
      isDown = true;
      rail.classList.add('is-dragging');
      startX = e.pageX - rail.offsetLeft;
      scrollLeft = rail.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      rail.classList.remove('is-dragging');
    });

    rail.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - rail.offsetLeft;
      rail.scrollLeft = scrollLeft - (x - startX) * 1.35;
    });

    prevBtn?.addEventListener('click', () => {
      rail.scrollBy({ left: -390, behavior: 'smooth' });
    });

    nextBtn?.addEventListener('click', () => {
      rail.scrollBy({ left: 390, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. Menú Fullscreen con vista previa fotográfica interactiva
     ------------------------------------------------------------------------ */
  function initFullscreenMenu() {
    const openBtn = document.getElementById('fs-open-btn');
    const closeBtn = document.getElementById('fs-close-btn');
    const menu = document.getElementById('fs-menu');
    const previewImg = document.getElementById('fs-preview-img');
    const previewCap = document.getElementById('fs-preview-caption');
    if (!menu) return;

    function toggle(open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    openBtn?.addEventListener('click', () => toggle(true));
    closeBtn?.addEventListener('click', () => toggle(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) toggle(false);
    });

    menu.querySelectorAll('[data-preview-img]').forEach((link) => {
      link.addEventListener('mouseenter', () => {
        if (previewImg && link.dataset.previewImg) previewImg.src = link.dataset.previewImg;
        if (previewCap && link.dataset.previewCap) previewCap.textContent = link.dataset.previewCap;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initHeroCanvas();
    initCardFx();
    initHorizontalRail();
    initFullscreenMenu();
  });
})();
