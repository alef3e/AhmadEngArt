import * as THREE from './three.module.min.js';

const host = document.getElementById('three-host');
if (host) init(host);

function init(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0b0c, 9, 20);
  const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  cam.position.set(0, 0.6, 9);

  // Twin-peak monogram (big peak + inner peak)
  const chevron = (cx, base, w, h, t) => {
    const sh = new THREE.Shape();
    sh.moveTo(cx - w, base); sh.lineTo(cx, base + h); sh.lineTo(cx + w, base);
    sh.lineTo(cx + w - t * 1.25, base); sh.lineTo(cx, base + h - t * 1.6); sh.lineTo(cx - w + t * 1.25, base); sh.closePath();
    return sh;
  };
  const opts = { depth: 0.5, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 6 };
  const g1 = new THREE.ExtrudeGeometry(chevron(0.45, -1.3, 2.5, 3.2, 0.62), opts);
  const g2 = new THREE.ExtrudeGeometry(chevron(-1.15, -1.3, 1.45, 1.9, 0.5), { ...opts, depth: 0.5 });
  g2.translate(0, 0, 0.35);
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xff5a1f, metalness: 0.55, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 });
  const logo = new THREE.Group();
  const m1 = new THREE.Mesh(g1, mat), m2 = new THREE.Mesh(g2, new THREE.MeshPhysicalMaterial({ color: 0xf4efe6, metalness: 0.3, roughness: 0.25, clearcoat: 1 }));
  logo.add(m1, m2);
  const box = new THREE.Box3().setFromObject(logo); const c = box.getCenter(new THREE.Vector3()); logo.children.forEach(m => m.position.sub(c));
  const group = new THREE.Group(); group.add(logo); scene.add(group);

  // glossy floor
  const floor = new THREE.Mesh(new THREE.CircleGeometry(7, 64), new THREE.MeshStandardMaterial({ color: 0x111113, metalness: 0.9, roughness: 0.35 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -2.1; scene.add(floor);

  // ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.02, 16, 160), new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.55 }));
  ring.rotation.x = Math.PI / 2.3; scene.add(ring);

  // particles
  const N = 260, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const r = 3 + Math.random() * 4, a = Math.random() * Math.PI * 2; pos[i*3] = Math.cos(a) * r; pos[i*3+1] = (Math.random() - 0.4) * 5; pos[i*3+2] = Math.sin(a) * r; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffb08a, size: 0.035, transparent: true, opacity: 0.8 }));
  scene.add(pts);

  // lights
  scene.add(new THREE.HemisphereLight(0xfff1e6, 0x0b0b0c, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(4, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(0xff5a1f, 60, 20); rim.position.set(-4, 1, -3); scene.add(rim);
  const rim2 = new THREE.PointLight(0x7aa7ff, 30, 20); rim2.position.set(4, -1, -3); scene.add(rim2);
  const sweep = new THREE.PointLight(0xffffff, 25, 8); scene.add(sweep);

  // drag to rotate
  let drag = false, lx = 0, vy = 0, ry = 0;
  const el = renderer.domElement;
  el.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (!drag) return; vy = (e.clientX - lx) * 0.01; lx = e.clientX; });
  el.addEventListener('pointerup', () => drag = false);

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(host); resize();

  let visible = false;
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(host);
  const clock = new THREE.Clock();
  const reveal = { t: 0 };
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();
    reveal.t = Math.min(1, reveal.t + 0.012);
    const e = 1 - Math.pow(1 - reveal.t, 3);
    logo.scale.setScalar(0.4 + 0.6 * e);
    ry += 0.006 + vy; vy *= 0.92;
    group.rotation.y = ry + Math.sin(t * 0.6) * 0.15 + (1 - e) * 3;
    group.position.y = 0.35 + Math.sin(t * 1.2) * 0.12;
    ring.rotation.z = t * 0.25; ring.material.opacity = 0.25 + 0.3 * e;
    pts.rotation.y = -t * 0.05;
    sweep.position.set(Math.sin(t * 0.9) * 4, 1.2, 2.5);
    renderer.render(scene, cam);
  })();
}
