/* ==========================================================================
   ALARDE DE SAN MARCIAL — SHADER WEBGL FLUIDO (SEDA CARMESÍ Y OBSIDIANA)
   Renderiza un campo orgánico interactivo en GLSL a 60fps que responde al cursor
   ========================================================================== */

(function () {
  'use strict';

  function mountFluidShader(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    const vertSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    // Fragment shader: flujo orgánico de seda carmesí, bruma blanca tenue y negro obsidiana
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
          p = rot * p * 2.02;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

        vec2 m = (u_mouse - 0.5) * vec2(u_res.x / min(u_res.x, u_res.y), u_res.y / min(u_res.x, u_res.y));
        float distMouse = length(p - m);
        float mouseInfluence = exp(-distMouse * 2.4) * 0.42;

        float t = u_time * 0.18;
        vec2 q = vec2(
          fbm(p * 1.45 + vec2(t, t * 0.6)),
          fbm(p * 1.45 + vec2(-t * 0.7, t * 0.9) + 3.2)
        );
        vec2 r = vec2(
          fbm(p * 1.9 + 2.2 * q + vec2(1.7, 9.2) + t * 0.5 + mouseInfluence),
          fbm(p * 1.9 + 2.2 * q + vec2(8.3, 2.8) - t * 0.4)
        );

        float f = fbm(p * 1.6 + 2.4 * r);

        // Paleta estricta: Negro Obsidiana, Carmesí San Marcial y velo Blanco sutil
        vec3 blackCol = vec3(0.032, 0.032, 0.038);
        vec3 deepRed  = vec3(0.42, 0.015, 0.055);
        vec3 brightRed = vec3(0.85, 0.03, 0.14);
        vec3 silkWhite = vec3(0.98, 0.96, 0.95);

        float ribbon = smoothstep(0.38, 0.76, f);
        float crest  = smoothstep(0.66, 0.92, f + mouseInfluence * 0.55);
        float glint  = smoothstep(0.84, 0.98, f + mouseInfluence * 0.45) * 0.22;

        vec3 col = mix(blackCol, deepRed, ribbon);
        col = mix(col, brightRed, crest * 0.82);
        col = mix(col, silkWhite, glint);

        // Viñeta suave para máxima legibilidad tipográfica
        float vig = 1.0 - smoothstep(0.45, 1.35, length(p));
        col *= (0.55 + 0.45 * vig);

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

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth);
      mouse.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    });

    const start = performance.now();
    function render(now) {
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.webgl-fluid-canvas').forEach(mountFluidShader);
  });
})();
