/* FRATUM 3D tee viewer.
   Drag (or use the arrow keys) to turn the tee; the Front, Side and Back buttons turn it to that view.
   The model is built from the three product photos: each photo is projected along its own axis and
   blended by which way the surface faces. Plain WebGL 2, no libraries. If WebGL 2 is missing, the
   photo stays in place and the buttons swap photos instead. */
(() => {
  const fig = document.getElementById('shot');
  const cv = fig && fig.querySelector('canvas.tee3d');
  if (!cv) return;
  const gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return;

  const BASE = fig.dataset.base || '3d/';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const VS = `#version 300 es
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec4 aNor;
  uniform mat4 uProj, uView, uModel;
  out vec3 vPos; out vec3 vNor; out vec3 vWN; out vec3 vWP; out float vIn;
  void main(){
    vPos = aPos; vNor = aNor.xyz; vIn = aNor.w;
    vec4 wp = uModel * vec4(aPos, 1.0);
    vWP = wp.xyz; vWN = mat3(uModel) * aNor.xyz;
    gl_Position = uProj * uView * wp;
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec3 vPos; in vec3 vNor; in vec3 vWN; in vec3 vWP; in float vIn;
  uniform sampler2D tF, tB, tL, tR;
  uniform vec4 mF, mB, mS;
  uniform vec3 uEye;
  out vec4 o;
  void main(){
    vec3 n = normalize(vNor);
    vec2 uf = vec2(vPos.x*mF.x + mF.y, vPos.y*mF.z + mF.w);
    vec2 ub = vec2(vPos.x*mB.x + mB.y, vPos.y*mB.z + mB.w);
    vec2 us = vec2(vPos.z*mS.x + mS.y, vPos.y*mS.z + mS.w);
    float wf = pow(max( n.z, 0.0), 4.0), wb = pow(max(-n.z, 0.0), 4.0);
    float wl = pow(max(-n.x, 0.0), 7.0), wr = pow(max( n.x, 0.0), 7.0);
    float s = wf + wb + wl + wr + 1e-4;
    vec3 c = (texture(tF, uf).rgb*wf + texture(tB, ub).rgb*wb + texture(tL, us).rgb*wl + texture(tR, us).rgb*wr) / s;
    vec3 N = normalize(vWN), V = normalize(uEye - vWP);
    float key = max(dot(N, normalize(vec3(-0.45, 0.55, 0.8))), 0.0);
    c *= 0.76 + 0.34*key;
    c += vec3(0.03, 0.029, 0.027) * pow(key, 6.0);                 // soft sheen on the cotton
    c += vec3(0.055, 0.053, 0.05) * pow(1.0 - max(dot(N, V), 0.0), 3.0);
    c = mix(c, vec3(0.03, 0.03, 0.028), clamp(vIn, 0.0, 1.0));   // inside of the hem and sleeves
    o = vec4(c, 1.0);
  }`;

  function shader(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  let prog, uni = {}, count = 0, texs = [], ready = false;

  async function loadImage(src) {
    const img = new Image(); img.decoding = 'async'; img.src = src; await img.decode(); return img;
  }
  function texture(img, unit) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const an = gl.getExtension('EXT_texture_filter_anisotropic');
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    return t;
  }

  async function setup() {
    const V = '?v=3';                                    // bump when the model or its photos change
    const get = (n, how) => fetch(BASE + n + V).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r[how](); });
    const [mesh, ...imgs] = await Promise.all([
      get('tee.json', 'json'),
      ...['front', 'back', 'left', 'right'].map(n => loadImage(BASE + 'tee-' + n + '.webp' + V)),
    ]);
    const bytes = b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
    const q = new Int16Array(bytes(mesh.pos)), pos = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) pos[i] = q[i] * mesh.pscale;
    const nor = new Int8Array(bytes(mesh.nor));
    const idx = new Uint16Array(bytes(mesh.idx));
    count = mesh.ni;
    const map = mesh;

    prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    for (const n of ['uProj', 'uView', 'uModel', 'uEye', 'tF', 'tB', 'tL', 'tR', 'mF', 'mB', 'mS']) uni[n] = gl.getUniformLocation(prog, n);

    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const b0 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b0); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const b1 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b1); gl.bufferData(gl.ARRAY_BUFFER, nor, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 4, 0);
    const b2 = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b2); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

    texs = imgs.map((im, i) => texture(im, i));
    gl.uniform1i(uni.tF, 0); gl.uniform1i(uni.tB, 1); gl.uniform1i(uni.tL, 2); gl.uniform1i(uni.tR, 3);
    gl.uniform4fv(uni.mF, map.mapF); gl.uniform4fv(uni.mB, map.mapB); gl.uniform4fv(uni.mS, map.mapS);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
    ready = true;
  }

  // ---- maths ----
  const persp = (fov, a, n, f) => { const t = 1 / Math.tan(fov / 2); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; };
  const model = (yaw, pitch) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // Rx(pitch) * Ry(yaw), column-major
    return [cy, sp * sy, -cp * sy, 0, 0, cp, sp, 0, sy, -sp * cy, cp * cy, 0, 0, 0, 0, 1];
  };

  // ---- state ----
  const S = { yaw: 0, pitch: 0, vyaw: 0, target: null, dragging: false, lastTouch: -1e9, visible: false, raf: 0, t: 0 };
  const VIEWS = { front: 0, side: Math.PI / 2, back: Math.PI };
  const buttons = [...document.querySelectorAll('.view[data-view]')];
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

  function size() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.max(1, Math.round(cv.clientWidth * dpr)), h = Math.max(1, Math.round(cv.clientHeight * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
  function draw() {
    if (!ready) return;
    size();
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const aspect = cv.width / cv.height, fov = 20 * Math.PI / 180, th = Math.tan(fov / 2);
    const dist = Math.max(1.2 / th, 1.0 / (th * aspect));
    gl.uniformMatrix4fv(uni.uProj, false, persp(fov, aspect, 0.1, 50));
    gl.uniformMatrix4fv(uni.uView, false, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0.02, -dist, 1]);
    gl.uniformMatrix4fv(uni.uModel, false, model(S.yaw, S.pitch));
    gl.uniform3f(uni.uEye, 0, -0.02, dist);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    // which view is showing
    const y = wrap(S.yaw);
    for (const b of buttons) b.setAttribute('aria-pressed', Math.abs(wrap(y - VIEWS[b.dataset.view])) < 0.4 ? 'true' : 'false');
  }
  function tick(now) {
    S.raf = 0;
    const dt = Math.min(0.05, (now - (S.t || now)) / 1000); S.t = now;
    let moving = false;
    if (S.target !== null) {
      const d = wrap(S.target - S.yaw);
      S.yaw += d * Math.min(1, dt * 7);
      if (Math.abs(d) < 0.002) { S.yaw = S.target; S.target = null; } else moving = true;
    } else if (!S.dragging && Math.abs(S.vyaw) > 0.002) {
      S.yaw += S.vyaw * dt; S.vyaw *= Math.pow(0.04, dt); moving = true;
    } else if (!S.dragging && !reduce.matches && now - S.lastTouch > 4000) {
      S.yaw += 0.32 * dt; moving = true;                    // slow turn until someone takes over
    }
    if (!S.dragging && Math.abs(S.pitch) > 0.001) { S.pitch *= Math.pow(0.08, dt); moving = true; }
    draw();
    if (moving && S.visible) S.raf = requestAnimationFrame(tick);
  }
  const kick = () => { if (!S.raf && ready) { S.t = 0; S.raf = requestAnimationFrame(tick); } };

  // ---- input ----
  let lx = 0, ly = 0, lt = 0;
  cv.addEventListener('pointerdown', e => {
    if (!ready) return;
    S.dragging = true; S.target = null; S.vyaw = 0; S.lastTouch = performance.now();
    lx = e.clientX; ly = e.clientY; lt = e.timeStamp; cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => {
    if (!S.dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly, dt = Math.max(1, e.timeStamp - lt) / 1000;
    lx = e.clientX; ly = e.clientY; lt = e.timeStamp;
    const k = 6 / Math.max(240, cv.clientWidth);
    S.yaw += dx * k; S.vyaw = 0.7 * S.vyaw + 0.3 * (dx * k / dt);
    if (e.pointerType === 'mouse') S.pitch = Math.max(-0.28, Math.min(0.28, S.pitch + dy * k * 0.5));
    S.lastTouch = performance.now(); draw();
  });
  const end = e => { if (!S.dragging) return; S.dragging = false; S.lastTouch = performance.now(); if (e.type === 'pointercancel') S.vyaw = 0; kick(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    S.target = (S.target ?? S.yaw) + (e.key === 'ArrowRight' ? 1 : -1) * Math.PI / 8;
    S.lastTouch = performance.now() + 2000; kick();
  });

  // called by the page's view buttons
  fig.tee3d = {
    view(name) {
      if (!(name in VIEWS)) return;
      S.target = S.yaw + wrap(VIEWS[name] - S.yaw); S.vyaw = 0;
      S.lastTouch = performance.now() + 3000; kick();
    },
    set(yaw, pitch = 0) { S.yaw = yaw; S.pitch = pitch; S.target = null; S.vyaw = 0; S.lastTouch = 1e12; draw(); },
  };

  // ---- start when the product is near the screen ----
  new ResizeObserver(() => { if (ready) draw(); }).observe(cv);
  const io = new IntersectionObserver(es => {
    for (const e of es) { S.visible = e.isIntersecting; if (S.visible) kick(); }
  });
  let started = false;
  const near = new IntersectionObserver(es => {
    if (started || !es.some(e => e.isIntersecting)) return;
    started = true; near.disconnect();
    setup().then(() => {
      draw();
      fig.classList.add('is-3d');
      io.observe(cv);
    }).catch(err => { console.warn('3D view unavailable:', err.message); delete fig.tee3d; });
  }, { rootMargin: '600px 0px' });
  near.observe(fig);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); fig.classList.remove('is-3d'); delete fig.tee3d; ready = false; });
  reduce.addEventListener('change', kick);
})();
