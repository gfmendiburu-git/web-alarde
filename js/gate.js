/* ==========================================================================
   ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN
   PANTALLA PROVISIONAL «WEB EN CONSTRUCCIÓN» + ACCESO PRIVADO DEL AUTOR
   Para desactivar el día del estreno: quitar esta carga y el script de bloqueo.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'alarde_preview_unlocked_v1';
  const PASS_CODE = 'sanmarcial1522';

  const html = document.documentElement;
  if (!html.classList.contains('is-construction-locked')) return;

  function mountGate() {
    if (document.getElementById('construction-gate')) return;

    const style = document.createElement('style');
    style.textContent = `
      #construction-gate {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 2rem 1.5rem;
        background:
          radial-gradient(ellipse 70% 55% at 50% 35%, rgba(229, 25, 55, 0.2), transparent 68%),
          radial-gradient(ellipse 45% 40% at 80% 80%, rgba(212, 168, 83, 0.1), transparent 65%),
          #050507;
        color: #f6f1e7;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        text-align: center;
        overflow-y: auto;
      }
      #construction-gate .cg-card {
        position: relative;
        width: min(640px, 100%);
        padding: clamp(2.4rem, 5vw, 3.8rem) clamp(1.6rem, 4vw, 3.2rem);
        border-radius: 10px;
        border: 1px solid rgba(212, 168, 83, 0.28);
        background: rgba(12, 11, 16, 0.8);
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
        box-shadow: 0 36px 96px rgba(0, 0, 0, 0.72), 0 0 60px rgba(229, 25, 55, 0.14);
      }
      #construction-gate .cg-logo {
        width: 56px;
        height: 56px;
        margin: 0 auto 1.4rem;
        display: block;
        opacity: 0.94;
      }
      #construction-gate .cg-eyebrow {
        display: inline-block;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.72rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: #f1d392;
        margin-bottom: 0.9rem;
      }
      #construction-gate h1 {
        margin: 0 0 0.9rem;
        font-family: 'Newsreader', Georgia, serif;
        font-weight: 500;
        font-size: clamp(2.2rem, 5vw, 3.5rem);
        line-height: 1.04;
        letter-spacing: -0.03em;
        color: #ffffff;
      }
      #construction-gate h1 em {
        font-style: italic;
        color: #f1d392;
      }
      #construction-gate .cg-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.38rem 0.95rem;
        margin-bottom: 1.35rem;
        border-radius: 999px;
        border: 1px solid rgba(229, 25, 55, 0.45);
        background: rgba(229, 25, 55, 0.14);
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.72rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #ff6b80;
      }
      #construction-gate p {
        margin: 0 auto 2rem;
        max-width: 46ch;
        font-size: 0.98rem;
        line-height: 1.7;
        color: rgba(246, 241, 231, 0.78);
      }
      #construction-gate .cg-timer {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0.65rem;
        padding: 1.15rem 0.9rem;
        border-radius: 6px;
        border: 1px solid rgba(246, 241, 231, 0.1);
        background: rgba(6, 6, 9, 0.72);
      }
      #construction-gate .cg-unit strong {
        display: block;
        font-family: 'Newsreader', Georgia, serif;
        font-size: clamp(1.55rem, 3.4vw, 2.2rem);
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        color: #ffffff;
        line-height: 1;
      }
      #construction-gate .cg-unit--red strong {
        color: #ff3150;
      }
      #construction-gate .cg-unit span {
        display: block;
        margin-top: 0.32rem;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.62rem;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: rgba(246, 241, 231, 0.56);
      }
      #construction-gate .cg-tricolor {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        margin-top: 1.8rem;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: rgba(246, 241, 231, 0.52);
      }
      #construction-gate .cg-tricolor i {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        display: inline-block;
      }
      #construction-gate .cg-admin-trigger {
        position: fixed;
        right: 1.1rem;
        bottom: 1rem;
        padding: 0.35rem 0.7rem;
        border-radius: 999px;
        border: 1px solid rgba(246, 241, 231, 0.12);
        background: rgba(10, 9, 14, 0.65);
        color: rgba(246, 241, 231, 0.42);
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        font-size: 0.66rem;
        letter-spacing: 0.08em;
        cursor: pointer;
        transition: all 180ms ease;
      }
      #construction-gate .cg-admin-trigger:hover {
        color: #f1d392;
        border-color: rgba(212, 168, 83, 0.45);
      }
      #construction-gate .cg-form-wrap {
        margin-top: 1.35rem;
        padding-top: 1.2rem;
        border-top: 1px solid rgba(246, 241, 231, 0.1);
      }
      #construction-gate .cg-form {
        display: flex;
        gap: 0.5rem;
        justify-content: center;
        flex-wrap: wrap;
      }
      #construction-gate .cg-input {
        flex: 1 1 200px;
        max-width: 240px;
        padding: 0.6rem 0.85rem;
        border-radius: 4px;
        border: 1px solid rgba(212, 168, 83, 0.35);
        background: rgba(6, 6, 9, 0.9);
        color: #ffffff;
        font-size: 0.88rem;
        outline: none;
      }
      #construction-gate .cg-submit {
        padding: 0.6rem 1.1rem;
        border-radius: 4px;
        border: none;
        background: #e51937;
        color: #ffffff;
        font-size: 0.84rem;
        font-weight: 600;
        cursor: pointer;
      }
      #construction-gate .cg-err {
        margin: 0.65rem 0 0;
        font-size: 0.78rem;
        color: #ff6b80;
        min-height: 1.1em;
      }
    `;
    document.head.appendChild(style);

    const gate = document.createElement('div');
    gate.id = 'construction-gate';
    gate.setAttribute('role', 'region');
    gate.setAttribute('aria-label', 'Web en construcción');
    gate.innerHTML = `
      <div class="cg-card">
        <img class="cg-logo" src="assets/images/logo-white.svg" alt="Escudo Alarde Tradicional de San Marcial de Irun" />
        <span class="cg-eyebrow">Irun · Gipuzkoa · 30 de Junio</span>
        <h1>Alarde Tradicional de <em>San Marcial</em></h1>
        <div class="cg-badge">Web en construcción · Próximamente</div>
        <p>
          Estamos preparando un archivo histórico, sonoro y visual dedicado íntegramente al
          <strong>Alarde Tradicional de San Marcial de Irun</strong>. Muy pronto abriremos las puertas.
        </p>
        <div class="cg-timer" aria-label="Cuenta atrás hasta el próximo 30 de junio">
          <div class="cg-unit"><strong id="cg-d">---</strong><span>Días</span></div>
          <div class="cg-unit"><strong id="cg-h">--</strong><span>Horas</span></div>
          <div class="cg-unit"><strong id="cg-m">--</strong><span>Min</span></div>
          <div class="cg-unit cg-unit--red"><strong id="cg-s">--</strong><span>Seg</span></div>
        </div>
        <div class="cg-tricolor" aria-hidden="true">
          <i style="background:#ffffff;"></i>
          <i style="background:#e51937;"></i>
          <i style="background:#101012; border:1px solid rgba(255,255,255,0.35);"></i>
          Blanco · Rojo · Negro
        </div>
        <div class="cg-form-wrap" id="cg-form-wrap" hidden>
          <form class="cg-form" id="cg-form" autocomplete="off">
            <input type="password" class="cg-input" id="cg-pass" placeholder="Clave de acceso privado" aria-label="Clave de acceso privado" />
            <button type="submit" class="cg-submit">Entrar</button>
          </form>
          <div class="cg-err" id="cg-err"></div>
        </div>
      </div>
      <button type="button" class="cg-admin-trigger" id="cg-admin-trigger">Acceso privado</button>
    `;

    document.body.appendChild(gate);

    function tick() {
      const now = new Date();
      let y = now.getFullYear();
      let target = new Date(y, 5, 30, 4, 0, 0);
      if (now > target && !(now.getMonth() === 5 && now.getDate() === 30)) {
        target = new Date(y + 1, 5, 30, 4, 0, 0);
      }
      const diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);
      const dEl = document.getElementById('cg-d');
      const hEl = document.getElementById('cg-h');
      const mEl = document.getElementById('cg-m');
      const sEl = document.getElementById('cg-s');
      if (dEl) dEl.textContent = String(d);
      if (hEl) hEl.textContent = String(h).padStart(2, '0');
      if (mEl) mEl.textContent = String(m).padStart(2, '0');
      if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);

    const triggerBtn = document.getElementById('cg-admin-trigger');
    const formWrap = document.getElementById('cg-form-wrap');
    const form = document.getElementById('cg-form');
    const passInput = document.getElementById('cg-pass');
    const errEl = document.getElementById('cg-err');

    triggerBtn?.addEventListener('click', () => {
      if (!formWrap) return;
      formWrap.hidden = !formWrap.hidden;
      if (!formWrap.hidden) setTimeout(() => passInput?.focus(), 40);
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (passInput?.value || '').trim().toLowerCase();
      if (val === PASS_CODE) {
        try {
          localStorage.setItem(STORAGE_KEY, '1');
        } catch (_) {}
        window.location.reload();
      } else if (errEl) {
        errEl.textContent = 'Clave incorrecta. Inténtalo de nuevo.';
        passInput?.select();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountGate);
  } else {
    mountGate();
  }
})();
