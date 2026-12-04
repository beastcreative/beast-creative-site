import * as THREE from "three";

// Ported from the Brain Chemistry Labs site build (components/brain-scene.ts in
// COBRAskulls/brain-chemistry-labs) for the BCL case study. Only change: a
// pointer lean, so visitors can nudge the brain with their cursor.
//
// A stylised brain: points on a noise-displaced, fissured ellipsoid, joined by
// short links that carry travelling pulses ("currents"). Three stages driven by
// scroll progress: 0 cause (toxin drifts in), 1 diagnose (scan sweep), 2 treat
// (toxin cleared, steady signal).

function hash(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number, z: number) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const c = (dx: number, dy: number, dz: number) => hash(ix + dx, iy + dy, iz + dz);
  const x00 = c(0, 0, 0) + (c(1, 0, 0) - c(0, 0, 0)) * u, x10 = c(0, 1, 0) + (c(1, 1, 0) - c(0, 1, 0)) * u;
  const x01 = c(0, 0, 1) + (c(1, 0, 1) - c(0, 0, 1)) * u, x11 = c(0, 1, 1) + (c(1, 1, 1) - c(0, 1, 1)) * u;
  const y0 = x00 + (x10 - x00) * v, y1 = x01 + (x11 - x01) * v;
  return y0 + (y1 - y0) * w;
}

function brainPoint(out: THREE.Vector3) {
  // random direction
  const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
  let x = r * Math.cos(t), y = u, z = r * Math.sin(t);
  // gyri: layered noise along the normal
  const n = noise(x * 2.6 + 7, y * 2.6, z * 2.6) * 0.5 + noise(x * 6 + 3, y * 6, z * 6) * 0.35 + noise(x * 12, y * 12 + 5, z * 12) * 0.15;
  const rad = 1 + (n - 0.5) * 0.26;
  x *= rad; y *= rad; z *= rad;
  // ellipsoid proportions, front-back longer
  x *= 0.98; y *= 0.8; z *= 1.28;
  // longitudinal fissure along z on top
  if (y > 0) y -= 0.3 * Math.exp(-(x * x) / 0.02) * y;
  // frontal lobe rounder, occipital narrower
  if (z > 0) z *= 1.02; else { x *= 0.92; y *= 0.95; }
  // flatter underside, temporal lobes bulge low and forward
  if (y < 0) { y *= 0.72; x *= 1.1; if (z > -0.2 && z < 0.6) y -= 0.08; }
  // brain stem stub at the back-bottom
  if (z < -0.35 && y < -0.25 && Math.abs(x) < 0.25) { y -= 0.22; z -= 0.05; }
  out.set(x, y, z);
}

export type Scene = { dispose: () => void; setProgress: (p: number) => void; setReduced: (r: boolean) => void; setPointer: (x: number, y: number) => void };

export function createBrainScene(canvas: HTMLCanvasElement, colors: { signal: string; soft: string; toxin: string }): Scene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.2, 6.6);

  const group = new THREE.Group();
  scene.add(group);

  // --- points
  const N = 6500;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  const v = new THREE.Vector3();
  for (let i = 0; i < N; i++) { brainPoint(v); pos.set([v.x, v.y, v.z], i * 3); seed[i] = Math.random(); }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pg.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  const pu = { uTime: { value: 0 }, uColor: { value: new THREE.Color(colors.signal) }, uSoft: { value: new THREE.Color(colors.soft) }, uScan: { value: -2 }, uGlow: { value: 0.6 }, uPR: { value: renderer.getPixelRatio() } };
  const pm = new THREE.ShaderMaterial({
    uniforms: pu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float seed; uniform float uTime; uniform float uScan; uniform float uPR; varying float vA; varying float vScan;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        float tw = 0.6 + 0.4*sin(uTime*1.3 + seed*40.0);
        vScan = exp(-pow((position.y - uScan)*6.0, 2.0));
        vA = tw;
        gl_PointSize = (1.6 + seed*1.6 + vScan*2.5) * uPR * (3.2 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform vec3 uSoft; uniform float uGlow; varying float vA; varying float vScan;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.1, d);
        vec3 col = mix(uSoft, uColor, clamp(vScan*1.5 + uGlow*0.5, 0.0, 1.0));
        gl_FragColor = vec4(col, a * (0.35 + 0.65*vA) * (0.55 + 0.45*uGlow + vScan));
      }`,
  });
  group.add(new THREE.Points(pg, pm));

  // --- links with pulses: pick a subset and connect near neighbours
  const S = 520;
  const idx = Array.from({ length: S }, () => Math.floor(Math.random() * N));
  const segs: number[] = []; const segT: number[] = []; const segPhase: number[] = [];
  for (let a = 0; a < S; a++) {
    const ax = pos[idx[a] * 3], ay = pos[idx[a] * 3 + 1], az = pos[idx[a] * 3 + 2];
    let links = 0;
    for (let b = a + 1; b < S && links < 3; b++) {
      const bx = pos[idx[b] * 3], by = pos[idx[b] * 3 + 1], bz = pos[idx[b] * 3 + 2];
      const d = Math.hypot(ax - bx, ay - by, az - bz);
      if (d > 0.12 && d < 0.42) {
        const ph = Math.random();
        segs.push(ax, ay, az, bx, by, bz); segT.push(0, 1); segPhase.push(ph, ph); links++;
      }
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(segs), 3));
  lg.setAttribute("t", new THREE.BufferAttribute(new Float32Array(segT), 1));
  lg.setAttribute("phase", new THREE.BufferAttribute(new Float32Array(segPhase), 1));
  const lu = { uTime: { value: 0 }, uColor: { value: new THREE.Color(colors.signal) }, uIntensity: { value: 0.5 }, uSpeed: { value: 0.35 } };
  const lm = new THREE.ShaderMaterial({
    uniforms: lu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float t; attribute float phase; varying float vT; varying float vP; void main(){ vT=t; vP=phase; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; uniform float uIntensity; uniform float uSpeed; varying float vT; varying float vP;
      void main(){
        float p = fract(uTime*uSpeed + vP*3.0);
        float pulse = exp(-pow((vT - p)*7.0, 2.0));
        float a = 0.05 + pulse * uIntensity;
        gl_FragColor = vec4(uColor, a);
      }`,
  });
  group.add(new THREE.LineSegments(lg, lm));

  // --- toxin particles (stage 0 in, stage 2 out)
  const T = 140;
  const tpos = new Float32Array(T * 3); const tdir = new Float32Array(T * 3); const tseed = new Float32Array(T);
  for (let i = 0; i < T; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    tdir.set([r * Math.cos(th), u * 0.8, r * Math.sin(th)], i * 3); tseed[i] = Math.random();
  }
  const tg = new THREE.BufferGeometry();
  tg.setAttribute("position", new THREE.BufferAttribute(tpos, 3));
  const tm = new THREE.PointsMaterial({ color: new THREE.Color(colors.toxin), size: 0.045, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
  const toxin = new THREE.Points(tg, tm);
  scene.add(toxin);

  let px = 0, py = 0, lx = 0, ly = 0;
  let progress = 0, reduced = false, raf = 0, running = true, time = 0, last = performance.now();
  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  const frame = (now: number) => {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!reduced) time += dt;
    const stage = Math.min(2, Math.floor(progress * 3));
    const local = progress * 3 - stage;

    lx += (px - lx) * 0.06; ly += (py - ly) * 0.06;
    group.rotation.y = Math.PI * 0.5 + progress * Math.PI * 1.2 + time * 0.05 + lx * 0.45;
    group.rotation.x = Math.sin(time * 0.15) * 0.06 - 0.12 + ly * 0.25;

    // stage-driven parameters
    const glow = stage === 0 ? 0.35 + local * 0.1 : stage === 1 ? 0.6 + local * 0.3 : 1.0;
    pu.uGlow.value += (glow - pu.uGlow.value) * 0.08;
    lu.uIntensity.value += ((stage === 0 ? 0.25 : stage === 1 ? 0.8 : 1.1) - lu.uIntensity.value) * 0.08;
    lu.uSpeed.value = stage === 2 ? 0.5 : 0.35;
    pu.uScan.value = stage === 1 ? -1.1 + local * 2.2 : -3;
    pu.uTime.value = time; lu.uTime.value = time;

    // toxin: radius 3 -> 1.1 during stage 0, hold in stage 1, expel in stage 2
    const rad = stage === 0 ? 3.2 - local * 2.0 : stage === 1 ? 1.2 : 1.2 + local * 3.0;
    const op = stage === 0 ? local * 0.9 : stage === 1 ? 0.9 : Math.max(0, 0.9 - local * 1.2);
    for (let i = 0; i < T; i++) {
      const jitter = 1 + 0.12 * Math.sin(time * 1.5 + tseed[i] * 20);
      const rr = rad * (0.85 + tseed[i] * 0.3) * jitter;
      tpos[i * 3] = tdir[i * 3] * rr; tpos[i * 3 + 1] = tdir[i * 3 + 1] * rr; tpos[i * 3 + 2] = tdir[i * 3 + 2] * rr;
    }
    tg.attributes.position.needsUpdate = true;
    tm.opacity += (op - tm.opacity) * 0.1;
    toxin.rotation.y = group.rotation.y * 0.6;

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
  });
  io.observe(canvas);

  return {
    setProgress: (p) => { progress = Math.max(0, Math.min(1, p)); },
    setReduced: (r) => { reduced = r; },
    setPointer: (x, y) => { px = Math.max(-1, Math.min(1, x)); py = Math.max(-1, Math.min(1, y)); },
    dispose: () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); pg.dispose(); lg.dispose(); tg.dispose(); pm.dispose(); lm.dispose(); tm.dispose(); renderer.dispose(); },
  };
}
