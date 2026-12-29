// Scroll-driven depth showcase for the case studies.
// Each project is a solid browser slab. Scrolling breaks it open from the centre
// and the next project travels out through the opening.
import * as THREE from './three.module.min.js';

const PH = (x, y, w = 350, h = 734) => [x, y, w, h];
const phones = id => [`work/web-${id}-mobile.webp`, PH(625, 110), PH(1075, 190)];
// glow colour, and the pieces that float in front: [image, crop A, crop B]
const LOOK = {
  yarook: ['#28b6ff', ['work/yarook-nard.webp', [0, 0, 780, 1688], null]],
  salesflow: ['#4a78ff', phones('salesflow')],
  billing: ['#ff9a3c', phones('billing')],
  searchgrowth: ['#2fbf83', phones('searchgrowth')],
  lunapark: ['#a45cff', ['lunapark/island.webp', [640, 60, 560, 560], [180, 330, 420, 420]]],
  masir: ['#2f5bff', phones('masir')],
  astropark: ['#6b4dff', phones('astropark')],
  revpart: ['#ff2b2b', phones('revpart')],
  phonedesk: ['#9a6bff', phones('phonedesk')],
  invoicecheck: ['#2bb5d6', phones('invoicecheck')],
  finalaccount: ['#e0a92e', phones('finalaccount')],
  shopmigration: ['#7cc63a', phones('shopmigration')],
  b2bads: ['#ff6480', phones('b2bads')],
  niru: ['#ff4f7b', ['work/web-niru-mobile.webp', PH(580, 94, 434, 914), PH(110, 124, 434, 914)]],
  nila: ['#c9785a', phones('nila')],
  ayla: ['#e08a62', phones('ayla')],
  darspol: ['#1fa873', ['work/web-darspol.webp', PH(56, 118, 446, 886), PH(576, 64, 446, 886)]],
  arka: ['#a9d420', phones('arka')],
  vira: ['#12bfae', phones('vira')],
  oho: ['#ff6fb5', ['work/oho-rainbow-egg-poster.webp', PH(514, 36, 574, 992), null]],
  hamnafas: ['#4fb890', ['work/web-hamnafas-mobile.webp', PH(590, 64, 418, 884), PH(1076, 116, 418, 884)]],
  solara: ['#ff7a1a', ['solara/item0.jpg', [0, 0, 627, 627], null]],
};

const W = 3.2, H = 2.25, D = 0.13, NX = 12, NY = 8;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

export function start(CASES, root) {
  const stage = root.querySelector('.x3-stage'), canvas = root.querySelector('canvas');
  const panels = [...root.querySelectorAll('.x3-p')], hit = root.querySelector('.x3-hit');
  const nEl = root.querySelector('.x3-n'), barEl = root.querySelector('.x3-bar i');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  const world = new THREE.Group();
  scene.add(world);

  /* ---------- shared geometry ---------- */
  const tileGeo = new THREE.InstancedBufferGeometry();
  {
    const b = new THREE.BoxGeometry(W / NX, H / NY, D);
    tileGeo.index = b.index;
    tileGeo.setAttribute('position', b.attributes.position);
    tileGeo.setAttribute('normal', b.attributes.normal);
    const c = [], r = [];
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      c.push((x + 0.5) / NX * W - W / 2, (y + 0.5) / NY * H - H / 2);
      r.push(rnd(), rnd(), rnd(), rnd());
    }
    tileGeo.setAttribute('aC', new THREE.InstancedBufferAttribute(new Float32Array(c), 2));
    tileGeo.setAttribute('aR', new THREE.InstancedBufferAttribute(new Float32Array(r), 4));
    tileGeo.instanceCount = NX * NY;
  }

  const LIGHT = `
    vec3 lit(vec3 base, vec3 n, vec3 wp, vec3 glow, float front, float gloss){
      vec3 v = normalize(cameraPosition - wp);
      vec3 l = normalize(vec3(-2.5, 3.5, 5.) - wp);
      float dif = max(dot(n, l), 0.), rim = pow(1. - abs(dot(n, v)), 3.);
      float sp = pow(max(dot(reflect(-l, n), v), 0.), 34.);
      vec3 c = base * mix(.35 + .9 * dif, .86 + .2 * dif, front);
      return c + glow * rim * .55 + vec3(sp) * gloss;
    }`;
  const slabMat = () => new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, has: { value: 0 }, open: { value: 0 }, glow: { value: new THREE.Color() }, time: { value: 0 }, sweep: { value: 0 } },
    vertexShader: `
      attribute vec2 aC; attribute vec4 aR; uniform float open, time;
      varying vec3 vL, vN, vW, vF; varying float vK;
      mat3 rot(vec3 a, float t){ float c = cos(t), s = sin(t), o = 1. - c;
        return mat3(o*a.x*a.x+c, o*a.x*a.y+a.z*s, o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s, o*a.y*a.y+c, o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s, o*a.y*a.z-a.x*s, o*a.z*a.z+c); }
      void main(){
        float r = length(aC / vec2(${(W / 2).toFixed(3)}, ${(H / 2).toFixed(3)})) / 1.42;
        float k = clamp(open * 1.75 - r * .62 - aR.x * .13, 0., 1.);
        float e = k * k * (1.6 - .6 * k);
        vec2 dir = normalize(aC + (aR.xy - .5) * .3);
        float a = e * 1.1; dir = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir;
        mat3 m = rot(normalize(aR.yzw - .5 + vec3(.01)), e * (2.5 + aR.z * 4.));
        float s = 1. - smoothstep(.72, 1., k);
        // neighbours overlap by a hair so the closed slab shows no seams
        vec2 half2 = vec2(1.600, 1.125);
        vec3 lp = vec3(clamp(aC + position.xy * 1.02, -half2, half2) - aC, position.z);
        vec3 p = m * (lp * s) + vec3(aC, 0.);
        p.xy += dir * e * (2.3 + aR.y * 2.4);
        p.z += e * (.6 + aR.w * 5.2);
        vL = vec3(aC + lp.xy, lp.z); vF = normal; vK = k;
        vN = normalize(mat3(modelMatrix) * (m * normal));
        vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform float has, open, sweep; uniform vec3 glow;
      varying vec3 vL, vN, vW, vF; varying float vK; ${LIGHT}
      void main(){
        vec2 h = vec2(${(W / 2).toFixed(3)}, ${(H / 2).toFixed(3)}), q = abs(vL.xy) - h + .09;
        if (length(max(q, 0.)) > .092) discard;
        if (vK < .001 && abs(vF.z) < .5 && max(q.x, q.y) < .085) discard; // inner walls stay hidden while closed
        vec3 n = normalize(vN); float front = step(.5, vF.z);
        vec3 body = mix(vec3(.10, .11, .14), glow, .22 + .6 * vK);
        vec3 tex = mix(glow * .35, texture2D(map, vL.xy / (h * 2.) + .5).rgb, has);
        vec3 c = lit(mix(body, tex, front), n, vW, glow, front, mix(.5, .08, front));
        float band = vL.x * .8 + vL.y * .5 - sweep;
        c += front * vec3(.09) * exp(-band * band * 14.) * (1. - vK);
        c += glow * vK * (1. - vK) * 1.3 * mix(1., .55, front);
        gl_FragColor = vec4(c, 1.);
      }`,
  });

  const cardGeo = (w, h) => {
    const r = Math.min(w, h) * 0.13, s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
    s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
    s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
    s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    return new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 10 });
  };
  const cardMat = (w, h) => new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, has: { value: 0 }, glow: { value: new THREE.Color() }, size: { value: new THREE.Vector2(w, h) }, crop: { value: new THREE.Vector4(0, 0, 1, 1) } },
    vertexShader: `varying vec3 vL, vN, vW, vF; void main(){ vL = position; vF = normal; vN = normalize(mat3(modelMatrix) * normal);
      vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D map; uniform float has; uniform vec3 glow; uniform vec2 size; uniform vec4 crop;
      varying vec3 vL, vN, vW, vF; ${LIGHT}
      void main(){ float front = step(.9, vF.z); vec2 uv = clamp(vL.xy / size + .5, .004, .996);
        vec3 tex = mix(glow * .3, texture2D(map, crop.xy + uv * crop.zw).rgb, has);
        gl_FragColor = vec4(lit(mix(vec3(.12, .13, .16), tex, front), normalize(vN), vW, glow, front, mix(.7, .12, front)), 1.); }`,
  });
  const shadowMat = (w, h) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { a: { value: 0 }, size: { value: new THREE.Vector2(w, h) } },
    vertexShader: `varying vec2 u; void main(){ u = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float a; uniform vec2 size; varying vec2 u; void main(){
      vec2 q = abs(u) - size * .5 + .1; float d = length(max(q, 0.)) - .1; gl_FragColor = vec4(0., 0., 0., a * (1. - smoothstep(-.12, .3, d))); }`,
  });

  /* ---------- atmosphere ---------- */
  const cA = new THREE.Color(), cB = new THREE.Color(), cNow = new THREE.Color();
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { glow: { value: cNow }, core: { value: 0 }, c: { value: new THREE.Vector2() }, asp: { value: 1 }, time: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = position.xy; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: `uniform vec3 glow; uniform float core, asp, time; uniform vec2 c; varying vec2 u;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); }
      void main(){
        vec2 d = (u - c) * vec2(asp, 1.) / max(min(asp, 1.), .6); float r = length(d), a = atan(d.y, d.x);
        float rays = .5 + .25 * sin(a * 7. + time * .3) + .25 * sin(a * 13. - time * .2);
        vec3 col = vec3(.035, .035, .05) + glow * (.42 * exp(-r * 1.25) + .06);
        col += glow * core * exp(-r * 1.1) * rays * .75;
        gl_FragColor = vec4(col + (h(gl_FragCoord.xy) - .5) / 128., 1.); }`,
  }));
  back.frustumCulled = false; back.renderOrder = -10;
  scene.add(back);

  const core = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { glow: { value: cNow }, a: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 glow; uniform float a; varying vec2 u; void main(){ float r = length(u) * 2.;
      float f = pow(max(1. - r, 0.), 2.4); gl_FragColor = vec4(mix(glow, vec3(1., .96, .9), f * f) * f * a, 1.); }`,
  }));
  core.position.z = -13.5; world.add(core);

  // receding frames make the tunnel the projects travel through
  const frames = [];
  {
    const pts = new THREE.Path();
    const x = 2.7, y = 2.0, r = 0.35;
    pts.moveTo(-x + r, -y); pts.lineTo(x - r, -y); pts.absarc(x - r, -y + r, r, -Math.PI / 2, 0); pts.lineTo(x, y - r); pts.absarc(x - r, y - r, r, 0, Math.PI / 2);
    pts.lineTo(-x + r, y); pts.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); pts.lineTo(-x, -y + r); pts.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    const g = new THREE.BufferGeometry().setFromPoints(pts.getPoints(8));
    for (let i = 0; i < 11; i++) {
      const l = new THREE.LineLoop(g, new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      l.material.color = cNow; world.add(l); frames.push(l);
    }
  }

  const DUST = 420, DEPTH = 26;
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: DUST * 3 }, (_, i) => (Math.random() - 0.5) * [13, 13, 1][i % 3]), 3));
  dustGeo.setAttribute('s', new THREE.BufferAttribute(Float32Array.from({ length: DUST * 2 }, () => Math.random()), 2));
  const dust = new THREE.Points(dustGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { glow: { value: cNow }, run: { value: 0 }, px: { value: 1 } },
    vertexShader: `attribute vec2 s; uniform float run, px; varying float a; void main(){
      vec3 p = position; p.z = mod(s.x * ${DEPTH}. + run * (.7 + s.y * .6), ${DEPTH}.) - 19.;
      vec4 v = modelViewMatrix * vec4(p, 1.); a = smoothstep(-19., -9., p.z) * (.25 + .75 * s.y) * smoothstep(.6, 2.5, -v.z);
      gl_PointSize = min(px * (.018 + .03 * s.y) / -v.z, 26.); gl_Position = projectionMatrix * v; }`,
    fragmentShader: `uniform vec3 glow; varying float a; void main(){ float r = length(gl_PointCoord - .5) * 2.;
      gl_FragColor = vec4(mix(glow, vec3(1.), .45) * pow(max(1. - r, 0.), 1.6) * a, 1.); }`,
  }));
  dust.frustumCulled = false; world.add(dust);

  /* ---------- projects ---------- */
  const bitmap = async src => createImageBitmap(await (await fetch(src)).blob());
  const texture = (img, flip) => {
    const t = new THREE.Texture(img);
    t.flipY = flip; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true;
    return t;
  };
  // the project's screenshot inside a browser window, as one picture
  const slabPicture = (img, host) => {
    const c = document.createElement('canvas'), bar = 58, w = 1536, h = Math.round(w * H / W);
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = '#1E2430'; g.fillRect(0, 0, w, bar);
    ['#FF5F57', '#FEBC2E', '#28C840'].forEach((k, i) => { g.fillStyle = k; g.beginPath(); g.arc(44 + i * 30, bar / 2, 9, 0, 7); g.fill(); });
    g.fillStyle = '#141922'; g.beginPath(); g.roundRect(150, 11, 640, bar - 22, 12); g.fill();
    g.fillStyle = '#9AA2B1'; g.font = '500 21px SG, sans-serif'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(host, 172, bar / 2 + 1);
    const ah = h - bar, k = Math.max(w / img.width, ah / img.height), iw = img.width * k;
    g.drawImage(img, (w - iw) / 2, bar, iw, img.height * k);
    return c;
  };

  const items = CASES.map((c, i) => {
    const [glow, sat] = LOOK[c.id] || [c.bg, null];
    const g = new THREE.Group(), mat = slabMat();
    mat.uniforms.glow.value.set(glow).convertLinearToSRGB();
    const slab = new THREE.Mesh(tileGeo, mat); slab.frustumCulled = false; g.add(slab);
    const sats = [];
    if (sat) sat.slice(1).forEach((r, k) => {
      if (!r) return;
      const tall = r[3] > r[2] * 1.2, h = tall ? (k ? 1.4 : 1.72) : (k ? 0.85 : 1.15), w = h * r[2] / r[3];
      const m = new THREE.Mesh(cardGeo(w, h), cardMat(w, h)), sh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.7, h + 0.7), shadowMat(w, h));
      m.material.uniforms.glow.value.copy(mat.uniforms.glow.value);
      sh.renderOrder = 2; g.add(sh, m); sats.push({ m, sh, r, k, w });
    });
    g.visible = false; world.add(g);
    return { c, i, g, mat, sats, sat, glow: mat.uniforms.glow.value, state: 0 };
  });

  const fonts = document.fonts ? document.fonts.load('500 21px SG').catch(() => {}) : Promise.resolve();
  async function load(it) {
    if (it.state) return;
    it.state = 1;
    try {
      const [img, s] = await Promise.all([bitmap(it.c.img), it.sat ? bitmap(it.sat[0]) : null, fonts]);
      const u = it.mat.uniforms;
      u.map.value = texture(slabPicture(img, it.c.host), true); u.has.value = 1; img.close();
      renderer.initTexture(u.map.value);
      if (it.c.id==='yarook' && it.c.video){
        const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='metadata';v.src=it.c.video;
        it.video=v;it.videoTime=-1;it.videoPlaying=false;u.map.value.generateMipmaps=false;u.map.value.minFilter=THREE.LinearFilter;
      }
      if (s) {
        const t = texture(s, false);
        it.sats.forEach(({ m, r }) => {
          const q = m.material.uniforms;
          q.map.value = t; q.has.value = 1;
          q.crop.value.set(r[0] / s.width, (r[1] + r[3]) / s.height, r[2] / s.width, -r[3] / s.height);
        });
        renderer.initTexture(t);
      }
      it.state = 2;
    } catch (_) { it.state = 0; it.fail = (it.fail || 0) + 1; }
  }
  function unload(it) {
    if (it.state !== 2) return;
    if(it.video){it.video.pause();it.video.removeAttribute('src');it.video.load();it.video=null;it.videoPlaying=false;}
    const u = it.mat.uniforms; u.map.value.dispose(); u.map.value = null; u.has.value = 0;
    it.sats.forEach(({ m }) => { const q = m.material.uniforms; if (q.map.value) q.map.value.dispose(); q.map.value = null; q.has.value = 0; });
    it.state = 0;
  }

  /* ---------- layout ---------- */
  let list = items, vw = 1, vh = 1, portrait = false, dpr = Math.min(devicePixelRatio || 1, 2), step = 1;
  const UNIT = 1.35;
  function layout() {
    vw = stage.clientWidth; vh = stage.clientHeight; portrait = vw < 900;
    renderer.setPixelRatio(dpr); renderer.setSize(vw, vh, false);
    const rtl = document.documentElement.dir === 'rtl';
    const area = portrait ? { x: 0, y: 64, w: vw, h: vh * 0.52 - 40 } : { x: rtl ? 0 : vw * 0.38, y: 60, w: vw * 0.62, h: vh - 90 };
    const cx = area.x + area.w / 2, cy = area.y + area.h / 2;
    const unit = Math.min(area.w / (portrait ? 3.55 : 4.55), area.h / (portrait ? 2.75 : 3.3));
    cam.aspect = vw / vh;
    cam.position.z = vh / 2 / Math.tan(cam.fov * Math.PI / 360) / unit;
    cam.setViewOffset(vw, vh, vw / 2 - cx, vh / 2 - cy, vw, vh);
    back.material.uniforms.c.value.set(cx / vw * 2 - 1, 1 - cy / vh * 2); back.material.uniforms.asp.value = vw / vh;
    dust.material.uniforms.px.value = vh * dpr / Math.tan(cam.fov * Math.PI / 360) / 2 * 1.6;
    Object.assign(hit.style, { left: cx - unit * 1.6 + 'px', top: cy - unit * 1.1 + 'px', width: unit * 3.2 + 'px', height: unit * 2.2 + 'px' });
    step = vh * UNIT;
    root.style.height = Math.round((list.length - 1 + 0.35) * step + vh) + 'px';
  }

  /* ---------- frame ---------- */
  let pos = -1, last = 0, px = 0, py = 0, tx = 0, ty = 0, shown = -1, slow = 0, count = 0;
  const target = () => { const raw = -root.getBoundingClientRect().top / step; return clamp(raw < 0 ? raw * 0.8 : raw, -0.6, list.length - 1 + 0.35); };

  function place(it, t, time) {
    const g = it.g, inn = ss(-0.62, 0, t), open = clamp((t - 0.4) / 0.58), hold = clamp((t + 0.1) / 0.6);
    const side = it.i % 2 ? -1 : 1, far = 1 - inn;
    g.visible = t > -0.62 && t < 0.99;
    if (!g.visible) return;
    g.position.set(Math.sin(far * 3) * 0.5 * side * far, Math.sin(time * 0.7 + it.i) * 0.025 - far * 0.25, mix(0, -13, Math.pow(far, 1.35)) + open * 0.5);
    g.rotation.set(mix(0.1, -0.05, hold) + far * 0.55 - py * 0.12, side * (mix(0.3, -0.2, hold) - far * 1.25) + px * 0.2, side * far * 0.7);
    g.scale.setScalar(mix(0.22, 1, inn));
    it.mat.uniforms.open.value = open;
    it.mat.uniforms.sweep.value = mix(-3, 3, clamp((t + 0.25) / 0.65));
    it.sats.forEach(({ m, sh, k, w }) => {
      const s = ss(-0.3 + k * 0.05, 0.08 + k * 0.05, t), out = ss(0.34, 0.8, t), d = k ? -1 : 1;
      const x = d * ((portrait ? 1.48 : 1.75) - w / 2), y = k ? (portrait ? -0.42 : -0.38) : (portrait ? -0.4 : -0.28), z = k ? 0.5 : 0.85;
      m.visible = s > 0.02 && out < 0.98; sh.visible = m.visible;
      const fx = x * s + d * out * 3.2, fy = y * s + Math.sin(time * 0.9 + k * 2 + it.i) * 0.035 + out * (k ? 1.1 : -0.8), fz = mix(-0.3, z, s) + out * 4.5;
      m.position.set(fx, fy, fz); m.rotation.set(0.04 + out * 0.8, d * (-0.34 * s + (1 - s) * 2.4 - out * 1.6), d * (-0.05 + out * 0.6));
      m.scale.setScalar(mix(0.1, 1, s));
      sh.position.set(fx * 0.94, fy - 0.1, D / 2 + 0.012); sh.scale.setScalar(mix(0.1, 1, s)); sh.material.uniforms.a.value = 0.5 * s * (1 - ss(0.34, 0.46, t));
    });
  }

  function draw(time) {
    const i = clamp(Math.floor(pos + 0.5), 0, list.length - 1), base = clamp(Math.floor(pos), 0, list.length - 1), f = clamp(pos - base);
    items.forEach(it => { it.g.visible = false; });
    list.forEach((it, k) => { if (Math.abs(k - pos) < 1.7) place(it, pos - k, time); });
    const nxt = list[Math.min(base + 1, list.length - 1)];
    cA.copy(list[base].glow); cB.copy(nxt.glow); cNow.copy(cA).lerp(cB, ss(0.45, 0.95, f));
    const burst = base < list.length - 1 ? ss(0.4, 0.62, f) * (1 - ss(0.72, 1, f)) : 0;
    core.material.uniforms.a.value = burst * 1.1; core.scale.setScalar(1.6 + burst * 1.6);
    back.material.uniforms.core.value = burst; back.material.uniforms.time.value = time;
    frames.forEach((l, k) => { const z = (((k * 2 + pos * 6) % 22) + 22) % 22 - 20; l.position.z = z; l.rotation.z = z * 0.035; l.material.opacity = 0.34 * ss(-20, -12, z) * (1 - ss(-3.5, 0.5, z)); });
    dust.material.uniforms.run.value = pos * 13 + time * 0.25;
    cam.position.x = px * 0.35 + Math.sin(pos * 2.4) * 0.12; cam.position.y = -py * 0.25; cam.rotation.z = Math.sin(pos * Math.PI) * 0.02;
    items.forEach(it=>{
      const v=it.video;if(!v)return;
      const active=it.g.visible && list.includes(it) && Math.abs(list.indexOf(it)-pos)<.7;
      if(active&&!it.videoPlaying){it.videoPlaying=true;v.play().catch(()=>{});}
      if(!active&&it.videoPlaying){v.pause();it.videoPlaying=false;}
      if(active&&v.readyState>=2&&Math.floor(v.currentTime*24)!==it.videoTime){
        const tex=it.mat.uniforms.map.value, c=tex.image, g=c.getContext('2d'), bar=58, k=Math.min(c.width/v.videoWidth,(c.height-bar)/v.videoHeight);
        g.fillStyle='#0a1021';g.fillRect(0,bar,c.width,c.height-bar);g.drawImage(v,(c.width-v.videoWidth*k)/2,bar+(c.height-bar-v.videoHeight*k)/2,v.videoWidth*k,v.videoHeight*k);tex.needsUpdate=true;it.videoTime=Math.floor(v.currentTime*24);
      }
    });
    renderer.render(scene, cam);

    list.forEach((it, k) => {
      const t = pos - k, a = ss(-0.3, -0.06, t) * (k === list.length - 1 ? 1 : 1 - ss(0.36, 0.52, t)), el = panels[it.i];
      const on = a > 0.01;
      if (el._on !== on) { el._on = on; el.style.visibility = on ? 'visible' : 'hidden'; if (!on) el.style.opacity = 0; }
      if (on) { el.style.opacity = a; el.style.transform = `perspective(900px) translate3d(0,${(-t * 90).toFixed(1)}px,${((a - 1) * 160).toFixed(1)}px) rotateX(${(clamp(t, -0.5, 0.5) * -28 * (1 - a)).toFixed(1)}deg)`; }
    });
    if (shown !== list[i]) {
      shown = list[i]; hit.dataset.open = shown.c.id; hit.setAttribute('aria-label', 'Open ' + shown.c.id);
      nEl.textContent = `${i + 1} / ${list.length}`;
    }
    barEl.style.transform = `scaleX(${clamp((pos + 0.3) / (list.length - 0.7))})`;
  }

  function stream() {
    const near = Math.round(pos);
    list.forEach((it, k) => { const d = Math.abs(k - near); if (d <= 2 && (it.fail || 0) < 4) load(it); });
    items.forEach(it => { const k = list.indexOf(it); if (k < 0 || Math.abs(k - near) > 3) unload(it); });
  }

  let running = false, raf = 0;
  function loop(now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    pos += (target() - pos) * (1 - Math.exp(-dt * 9));
    px += (tx - px) * (1 - Math.exp(-dt * 4)); py += (ty - py) * (1 - Math.exp(-dt * 4));
    if (++count % 12 === 0) stream();
    draw(now / 1000);
    // drop resolution once or twice on devices that cannot keep up
    slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && dpr > 1) { dpr = Math.max(1, dpr * 0.75); slow = -60; layout(); }
  }
  const play = on => { if (on === running) return; running = on; if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else {cancelAnimationFrame(raf);items.forEach(it=>{if(it.video){it.video.pause();it.videoPlaying=false;}});} };
  new IntersectionObserver(es => play(es[es.length - 1].isIntersecting && !window.__still), { rootMargin: '20%' }).observe(root);

  if (matchMedia('(hover:hover)').matches) stage.addEventListener('pointermove', e => { tx = e.clientX / vw * 2 - 1; ty = e.clientY / vh * 2 - 1; });
  else addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = clamp(e.gamma / 30, -1, 1); ty = clamp((e.beta - 45) / 35, -1, 1); });

  new ResizeObserver(layout).observe(stage);
  new MutationObserver(layout).observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); play(false); document.documentElement.classList.remove('x3-on'); });

  const go = k => scrollTo({ top: root.getBoundingClientRect().top + scrollY + clamp(k, 0, list.length - 1) * step + step * 0.1, behavior: 'smooth' });
  root.querySelector('.x3-prev').onclick = () => go(Math.round(target()) - 1);
  root.querySelector('.x3-next').onclick = () => go(Math.round(target()) + 1);

  layout(); pos = target(); stream();
  return {
    filter(f) {
      list = items.filter(it => f === 'all' || it.c.f.split(' ').includes(f));
      root.hidden = !list.length;
      if (!list.length) { list = items; return; }
      panels.forEach(p => { p._on = false; p.style.visibility = 'hidden'; p.style.opacity = 0; });
      shown = -1; layout(); pos = target(); stream();
    },
    still(p, time = 1) { pos = p; stream(); draw(time); },
    ready: () => items.filter(it => it.state === 2).length,
  };
}
