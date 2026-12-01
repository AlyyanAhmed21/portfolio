/* "Latent Landscape" — site-wide WebGL backdrop.
   A slowly flowing, domain-warped gradient (Stripe-style silk) in the site palette,
   overlaid with topographic isolines so it reads like a loss surface.
   The cursor acts as the optimiser: the terrain sinks into a well under the pointer
   and nearby contours brighten. Scrolling travels through the landscape.
   Rendered at DPR 1; paused in hidden tabs; one static frame under
   prefers-reduced-motion; CSS gradient fallback without WebGL. */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCALE = 1;   // internal resolution (DPR 1): full size keeps the isolines crisp

  const canvas = document.createElement('canvas');
  canvas.className = 'bg-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) { canvas.remove(); fallback(); return; }
  const deriv = gl.getExtension('OES_standard_derivatives');

  const vert = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const frag = (deriv ? '#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV\n' : '') + `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uMouseOn; uniform float uScroll;

// Value noise + fbm: cheap, used only for the soft colour "silk"
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}

// 2D simplex (gradient) noise: smooth, continuous slopes for clean isolines
vec2 g2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return -1.0 + 2.0 * fract(sin(p) * 43758.5453123); }
float snoise(vec2 p){
  const float K1 = 0.366025404, K2 = 0.211324865;
  vec2 i = floor(p + (p.x + p.y) * K1); vec2 a = p - i + (i.x + i.y) * K2;
  float m = step(a.y, a.x); vec2 o = vec2(m, 1.0 - m);
  vec2 b = a - o + K2; vec2 c = a - 1.0 + 2.0 * K2;
  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 n = h * h * h * h * vec3(dot(a, g2(i)), dot(b, g2(i + o)), dot(c, g2(i + 1.0)));
  return dot(n, vec3(70.0));
}
// Broad, calm terrain for the contours
float terrain(vec2 p){
  return 0.5 + 0.5 * (0.62 * snoise(p) + 0.26 * snoise(p * 2.03 + 7.1) + 0.12 * snoise(p * 4.01 - 3.3));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y) * 1.25;
  p.y -= uScroll * 0.55;
  float t = uTime * 0.035;

  // Domain-warped colour field
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.6 * t), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.5 * t));

  // Terrain height: smooth simplex terrain with a smooth simplex warp (no kinks)
  vec2 w = vec2(snoise(p * 0.55 + vec2(0.0, t)), snoise(p * 0.55 + vec2(5.0, -t))) * 0.32;
  float h = terrain(p * 0.85 + w + vec2(0.0, 0.3 * t));

  // Cursor = optimiser: a smooth well in the surface
  vec2 m = vec2(uMouse.x * asp, uMouse.y) * 1.25; m.y -= uScroll * 0.55;
  float d = distance(p, m);
  float well = exp(-d * d * 7.0) * uMouseOn;
  float lamp = exp(-d * d * 1.6) * uMouseOn;      // wide 'reveal' around the cursor
  h -= 0.16 * well;

  // Vibrant light palette: cream base with sky, violet, peach and a touch of mint
  vec3 cream  = vec3(0.972, 0.957, 0.937);
  vec3 sky    = vec3(0.640, 0.770, 0.985);
  vec3 violet = vec3(0.790, 0.730, 0.990);
  vec3 peach  = vec3(1.000, 0.805, 0.680);
  vec3 mint   = vec3(0.700, 0.915, 0.870);
  vec3 col = mix(cream, sky, smoothstep(0.22, 0.72, q.x));
  col = mix(col, peach, smoothstep(0.45, 0.90, r.y) * 0.48);
  col = mix(col, violet, smoothstep(0.45, 0.85, q.y) * 0.6);
  col = mix(col, mint, smoothstep(0.62, 0.95, r.x) * 0.30);
  col = mix(col, cream, 0.06);

  // 3D relief: shade the terrain with a light that follows the cursor
  vec2 lightUV = mix(vec2(0.18, 0.92), uMouse, uMouseOn);
#ifdef HAS_DERIV
  vec3 n = normalize(vec3(-dFdx(h) * 260.0, -dFdy(h) * 260.0, 1.0));
  vec3 L = normalize(vec3((lightUV - uv) * vec2(asp, 1.0) * 1.4, 0.75));
  float diff = dot(n, L);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
  col *= 0.90 + 0.16 * diff;
  col += vec3(1.0, 0.98, 0.95) * spec * 0.09;
#endif

  // Topographic isolines (every 5th is a slightly stronger index line)
  vec3 ink = vec3(0.122, 0.373, 0.659);
  float lv = h * 8.5;
#ifdef HAS_DERIV
  float fw = max(fwidth(lv), 1e-4);
  float dist = 0.5 - abs(fract(lv) - 0.5);              // distance to nearest isoline (in levels)
  float line = 1.0 - smoothstep(0.25, 1.0, dist / fw);   // thin anti-aliased stroke
  float lv5 = lv / 5.0; float fw5 = max(fwidth(lv5), 1e-4);
  float dist5 = 0.5 - abs(fract(lv5) - 0.5);
  float iline = 1.0 - smoothstep(0.5, 1.4, dist5 / fw5);
#else
  float line = 1.0 - smoothstep(0.02, 0.05, 0.5 - abs(fract(lv) - 0.5));
  float iline = 0.0;
#endif
  // Faint everywhere; the cursor 'lamp' reveals the landscape, strongest in the well
  col = mix(col, ink, line * (0.10 + 0.24 * lamp + 0.25 * well));
  col = mix(col, ink, iline * (0.09 + 0.2 * lamp + 0.2 * well));

  // Soft glow at the bottom of the well
  col = mix(col, vec3(1.0), well * 0.18);

  // Film grain
  col += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.022;
  gl_FragColor = vec4(col, 1.0);
}`;

  function compile(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  const vs = compile(gl.VERTEX_SHADER, vert), fs = compile(gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) { canvas.remove(); fallback(); return; }
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); fallback(); return; }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uMouseOn = U('uMouseOn'), uScroll = U('uScroll');

  const mouse = { x: 0.7, y: 0.55, tx: 0.7, ty: 0.55, on: 0, ton: 0 };
  let running = false, raf = 0;
  const t0 = performance.now(), frozenT = 40;

  function resize() {
    const w = Math.max(1, Math.round(window.innerWidth * SCALE));
    const h = Math.max(1, Math.round(window.innerHeight * SCALE));
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    if (!running) render(frozenT);
  }
  function render(seconds) {
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    mouse.on += (mouse.ton - mouse.on) * 0.05;
    gl.uniform1f(uTime, seconds);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uMouseOn, mouse.on);
    gl.uniform1f(uScroll, window.scrollY / Math.max(1, window.innerHeight));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { render((now - t0) / 1000 + 40); if (running) raf = requestAnimationFrame(loop); }
  function start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mouse.tx = e.clientX / window.innerWidth;
    mouse.ty = 1 - e.clientY / window.innerHeight;
    mouse.ton = 1;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.ton = 0; });
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
  if (reduce) window.addEventListener('scroll', () => requestAnimationFrame(() => render(frozenT)), { passive: true });

  resize();
  start();

  function fallback() {
    const a = document.createElement('div');
    a.className = 'bg-aurora'; a.setAttribute('aria-hidden', 'true');
    a.innerHTML = '<i></i><i></i><i></i>';
    document.body.prepend(a);
  }
})();
