/* ==========================================================================
   ALARDE TRADICIONAL DE SAN MARCIAL DE IRUN
   SHADER WEBGL FLUIDO — SEDA CARMESÍ, ORO FUNDIDO Y HUMO DE PÓLVORA
   Motor GLSL 60fps interactivo con el cursor y limpieza automática PJAX
   ========================================================================== */

(function () {
  'use strict';

  const activeCleanups = [];

  function teardownWebGL() {
    while (activeCleanups.length) {
      const fn = activeCleanups.pop();
      try {
        fn();
      } catch (_) {}
    }
  }

  function isLiteMode() {
    return document.documentElement.dataset.lite === '1';
  }

  function mountFluidShader(canvas) {
    if (!canvas || canvas.dataset.webglMounted === '1') return;
    if (isLiteMode()) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;
    canvas.dataset.webglMounted = '1';

    const vertSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.04;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

        vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));
        float distMouse = length(p - m);
        float mouseGlow = exp(-distMouse * 2.15) * 0.52;

        float t = u_time * 0.16;
        vec2 q = vec2(
          fbm(p * 1.4 + vec2(t, t * 0.55)),
          fbm(p * 1.4 + vec2(-t * 0.65, t * 0.85) + 3.4)
        );
        vec2 r = vec2(
          fbm(p * 1.85 + 2.35 * q + vec2(1.7, 9.2) + t * 0.45 + mouseGlow * 0.65),
          fbm(p * 1.85 + 2.35 * q + vec2(8.3, 2.8) - t * 0.38)
        );

        float f = fbm(p * 1.55 + 2.5 * r);

        // Paleta estricta: Obsidiana, Carmesí San Marcial, Oro Ceremonial y Alabastro
        vec3 obsidian  = vec3(0.024, 0.022, 0.030);
        vec3 deepRed   = vec3(0.38, 0.018, 0.062);
        vec3 brightRed = vec3(0.88, 0.06, 0.18);
        vec3 warmGold  = vec3(0.88, 0.68, 0.34);

        float veil  = smoothstep(0.34, 0.72, f);
        float flare = smoothstep(0.62, 0.90, f + mouseGlow * 0.58);
        float goldEdge = smoothstep(0.76, 0.95, f + mouseGlow * 0.48) * (0.42 + 0.35 * sin(u_time * 0.7 + f * 6.0));

        vec3 col = mix(obsidian, deepRed, veil);
        col = mix(col, brightRed, flare * 0.78);
        col = mix(col, warmGold, clamp(goldEdge, 0.0, 0.55));

        float vig = 1.0 - smoothstep(0.42, 1.38, length(p));
        col *= (0.48 + 0.52 * vig);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    const mouse = { x: 0.55, y: 0.55, tx: 0.55, ty: 0.55 };
    let alive = true;
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    function onMove(e) {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth);
      mouse.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    const start = performance.now();
    function render(now) {
      if (!alive || !canvas.isConnected) return;
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.055;
      mouse.y += (mouse.ty - mouse.y) * 0.055;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);

    activeCleanups.push(() => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      delete canvas.dataset.webglMounted;
    });
  }

  function bootWebGL() {
    teardownWebGL();
    if (isLiteMode()) return;
    document.querySelectorAll('.webgl-fluid-canvas').forEach(mountFluidShader);
  }

  window.ALARDE_MOUNT_WEBGL = bootWebGL;
  window.ALARDE_TEARDOWN_WEBGL = teardownWebGL;
  document.addEventListener('DOMContentLoaded', bootWebGL);
})();
