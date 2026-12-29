import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { along, bake, calendarView, dateOf, day, layouts, LIT, mine, N, names, onFloor, PLAYED, project, rand, STRIDE, TOPLAY, withAI } from "./layouts";
import { base, scenes, type Scene, type SceneName, type View } from "./scenes";

export type Solo = { scene: "lost" } | { scene: "mine"; slug: string; bg: string; ink: string; on: string; off: string };

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const keys = Object.keys(base) as (keyof View)[];

/** Draws the blocks into `box` and follows the page's [data-s] sections. Returns the way to undo it. */
export function mount(box: HTMLElement, tip: HTMLElement, solo?: Solo) {
  const html = document.documentElement, quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = box.appendChild(document.createElement("canvas"));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  const small = Math.min(screen.width, screen.height) < 700;
  const all: Record<string, Scene> = solo?.scene === "mine" ? { mine: { bg: solo.bg, ink: solo.ink, ...calendarView(solo.slug) } } : scenes;
  const baked: Record<string, Float32Array> = {};
  const blocksOf = (k: string) => (baked[k] ??= bake(solo?.scene === "mine" ? mine(solo.slug, solo.on, solo.off) : layouts[k as SceneName]));

  /* ── the set ─────────────────────────────────────────────────────── */
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const world = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, 1, 20, 900), paper = new THREE.Color();
  world.background = paper;
  const pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment(), env = pmrem.fromScene(room, 0.03);
  world.environment = env.texture;
  world.environmentIntensity = 0.5;
  const sun = new THREE.DirectionalLight("#fff4e4", 2.35);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 2048 : 4096);
  Object.assign(sun.shadow, { radius: 5, bias: -0.0004, normalBias: 0.12 });
  Object.assign(sun.shadow.camera, { left: -84, right: 84, top: 66, bottom: -66, near: 10, far: 260 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.ShadowMaterial({ color: "#0a1512", opacity: 0.3 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  const material = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 });
  const blocks = new THREE.InstancedMesh(new RoundedBoxGeometry(0.955, 0.955, 0.955, small ? 1 : 2, 0.1), material, N);
  blocks.castShadow = blocks.receiveShadow = true;
  blocks.frustumCulled = false;
  blocks.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3);
  world.add(sun, ground, blocks);

  /* ── contact shadows: read from depth at half size, blurred, multiplied in ── */
  const smooth = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter } as const;
  const shot = new THREE.WebGLRenderTarget(2, 2, { ...smooth, type: THREE.HalfFloatType, samples: 4 });
  const shade = new THREE.WebGLRenderTarget(2, 2, { ...smooth, depthBuffer: false });
  shot.depthTexture = new THREE.DepthTexture(2, 2, THREE.UnsignedIntType);
  const uniforms = { tD: { value: shot.depthTexture }, tC: { value: shot.texture }, tA: { value: shade.texture }, inv: { value: camera.projectionMatrixInverse }, prj: { value: camera.projectionMatrix }, px: { value: new THREE.Vector2() } };
  const lens = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.PlaneGeometry(2, 2);
  const pass = (main: string) => {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(quad, new THREE.ShaderMaterial({
      uniforms, depthTest: false, depthWrite: false,
      vertexShader: "varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }",
      fragmentShader: `varying vec2 v; uniform sampler2D tD, tC, tA; uniform mat4 inv, prj; uniform vec2 px;
        vec3 P(vec2 u) { vec4 q = inv * vec4(vec3(u, texture2D(tD, u).x) * 2. - 1., 1.); return q.xyz / q.w; }\n${main}`,
    })));
    return s;
  };
  const occlude = pass(`void main() {
    vec2 e = clamp(v, px * 1.5, 1. - px * 1.5); // the slopes below need a neighbour on both sides
    vec3 p = P(e);
    if (texture2D(tD, e).x > .99999) { gl_FragColor = vec4(1); return; }
    vec3 dx = P(e + vec2(px.x, 0)) - p, dx2 = p - P(e - vec2(px.x, 0)), dy = P(e + vec2(0, px.y)) - p, dy2 = p - P(e - vec2(0, px.y));
    vec3 n = normalize(cross(abs(dx.z) < abs(dx2.z) ? dx : dx2, abs(dy.z) < abs(dy2.z) ? dy : dy2));
    float r = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), o = 0.;
    for (int i = 0; i < 14; i++) {
      float f = (float(i) + r) / 14., a = float(i) * 2.39996 + r * 6.2832, R = .35 + f * f * 5.5;
      vec4 c = prj * vec4(p + vec3(cos(a), sin(a), 0.) * R + n * .12, 1.);
      vec2 u = c.xy / c.w * .5 + .5;
      if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) continue;
      vec3 s = P(u) - p; float d = length(s);
      o += max(0., dot(n, s / max(d, 1e-3)) - .14) * step(.12, d) * smoothstep(9., 1., d);
    }
    gl_FragColor = vec4(vec3(clamp(1. - o / 14. * 2.1, 0., 1.)), 1.);
  }`);
  const develop = pass(`void main() {
    float z = P(v).z, a = 0., w = 0.;
    for (int x = -2; x < 2; x++) for (int y = -2; y < 2; y++) { vec2 u = v + (vec2(x, y) + .5) * px; float k = exp(-abs(P(u).z - z) * .9); a += texture2D(tA, u).x * k; w += k; }
    a = min(1., a / max(w, 1e-4) * 1.09);
    vec3 c = texture2D(tC, v).rgb;
    c *= mix(vec3(.10, .15, .14) + c * .25, vec3(1), pow(a, 1.35));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`);
  const draw = () => {
    renderer.setRenderTarget(shot); renderer.render(world, camera);
    renderer.setRenderTarget(shade); renderer.render(occlude, lens);
    renderer.setRenderTarget(null); renderer.render(develop, lens);
  };

  /* ── size and scroll ─────────────────────────────────────────────── */
  const sections = solo ? [] : [...document.querySelectorAll<HTMLElement>("[data-s]")];
  const order = solo ? [solo.scene] : sections.map((s) => s.dataset.s!);
  let W = 1, H = 1, dpr = Math.min(devicePixelRatio, small ? 2 : 1.6), phone = false, dirty = true;
  let tops: number[] = [], ends: number[] = [];
  const measure = () => {
    tops = sections.map((s) => s.offsetTop);
    ends = sections.map((s, i) => tops[i] + s.offsetHeight);
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    phone = W < 760 || W < H;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    shot.setSize(w, h); shade.setSize(w >> 1, h >> 1); uniforms.px.value.set(2 / w, 2 / h);
    dirty = true;
  };
  const joined = (i: number) => i + 1 < order.length && tops[i + 1] - ends[i] < 4;
  /** Where the page is, as scene number plus how far it is into the next one. */
  const aim = () => {
    if (solo) return 0;
    const y = scrollY + 1, h = innerHeight;
    let k = 0;
    while (k + 1 < order.length && tops[k + 1] <= y + (joined(k) ? 0 : h)) k++;
    if (!joined(k)) return k;
    const span = Math.min(1.1 * h, (ends[k] - tops[k]) * 0.75), stop = ends[k] - 0.05 * h;
    return k + clamp((y - stop + span) / span);
  };
  const viewOf = (k: string): View => ({ ...base, ...all[k].view, ...(phone ? all[k].m : null) });

  /* ── moving the blocks ───────────────────────────────────────────── */
  const matrix = blocks.instanceMatrix.array as Float32Array, colour = blocks.instanceColor.array as Float32Array;
  for (let i = 0; i < N; i++) matrix[i * 16 + 15] = 1;
  const now = new Float32Array(N * STRIDE), view: View = { ...base };
  let hover: number | null = null;
  function place(A: Float32Array, B: Float32Array, t: number, lift: number, share: (k: SceneName) => number, time: number) {
    const wave = share("floor"), play = share("course"), bob = share("next"), head = (time * 0.05) % 1.12;
    for (let i = 0; i < N; i++) {
      const o = i * STRIDE, m = i * 16, late = 0.44 * (0.7 * (i / N) + 0.3 * rand(i)), k = t <= 0 ? 0 : t >= 1 ? 1 : ease(clamp((t - late) / 0.52)), arc = Math.sin(k * Math.PI) * lift;
      for (let j = 0; j < STRIDE; j++) now[o + j] = mix(A[o + j], B[o + j], k);
      now[o + 1] += arc * (7 + rand(i, 1) * 13);
      let y = now[o + 1];
      const s = now[o + 3] * (1 - 0.18 * arc);
      let glow = 0;
      if (wave) {
        const [x, z] = onFloor(i), crest = 0.5 + 0.5 * Math.sin(time * 4.4 - Math.hypot(x - 20, z - 3) * 0.42);
        y += wave * 3.2 * crest * (0.55 + 0.45 * rand(Math.floor(i / 3)));
        if (i % 3 === 2) glow = wave * crest ** 3;
      }
      if (bob && i === N - 1) y += bob * Math.sin(time * 1.6) * 0.5;
      if (hover === day[i]) y += 1.4;
      matrix[m] = matrix[m + 5] = matrix[m + 10] = s;
      matrix[m + 12] = now[o]; matrix[m + 13] = y; matrix[m + 14] = now[o + 2];
      const paint = glow ? LIT : play && along[i] >= 0 ? (along[i] < head ? PLAYED : TOPLAY) : null;
      for (let j = 0; j < 3; j++) colour[i * 3 + j] = paint ? mix(now[o + 4 + j], paint[j], glow || play) : now[o + 4 + j];
    }
    blocks.instanceMatrix.needsUpdate = blocks.instanceColor!.needsUpdate = true;
    renderer.shadowMap.needsUpdate = true;
  }

  /* ── the loop ────────────────────────────────────────────────────── */
  type Jump = { from: Float32Array; view: View; paper: THREE.Color; to: number; t: number; secs: number; lift: number };
  let p = 0, jump: Jump | null = null, last = 0, raf = 0, slow = 0, frames = 0, was = "", ink = "", clock = 0;
  const lean = { x: 0, y: 0, tx: 0, ty: 0 }, A = new THREE.Color(), B = new THREE.Color(), eye = new THREE.Vector3();
  const seen = () => { const r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && (solo || sections.some((s) => { const q = s.getBoundingClientRect(); return q.bottom > 0 && q.top < innerHeight; })); };

  function frame(ms: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ms - last) / 1000);
    last = ms;
    if (document.hidden || !seen()) return;
    const calm = quiet.matches, loops = !calm && html.dataset.motion !== "off", goal = aim();
    if (loops) clock += dt;

    // Close to the scroll position the blocks follow it. After a jump they fly straight to the new scene.
    if (calm) { p = Math.round(goal); jump = null; }
    else if (Math.abs(goal - (jump ? jump.to : p)) > 1.2) jump = { from: now.slice(), view: { ...view }, paper: paper.clone(), to: Math.round(goal), t: 0, secs: 1.2, lift: 1 };
    else if (!jump) p = Math.abs(goal - p) < 0.0005 || (Math.floor(goal) !== Math.floor(p) && !joined(Math.floor(Math.min(p, goal)))) ? goal : p + (goal - p) * (1 - Math.exp(-dt * 10));
    if (jump) { jump.t += dt / jump.secs; if (jump.t >= 1) { p = jump.to; jump = null; dirty = true; } }
    if (!calm) { const e = 1 - Math.exp(-dt * 4); lean.x += (lean.tx - lean.x) * e; lean.y += (lean.ty - lean.y) * e; }

    const i = jump ? jump.to : Math.min(Math.floor(p), order.length - 1), t = jump ? jump.t : p - i;
    const a = order[i], b = t > 0 && !jump ? order[i + 1] : a, k = jump ? ease(jump.t) : ease(clamp((t - 0.1) / 0.8));
    const share = (n: SceneName) => (jump ? (a === n ? k : 0) : (a === n ? 1 - k : 0) + (b === n && b !== a ? k : 0));
    const alive = loops && (share("floor") > 0 || share("course") > 0 || share("next") > 0);
    const state = `${a} ${b} ${t.toFixed(4)} ${hover} ${jump ? 1 : 0}`, pose = `${lean.x.toFixed(3)} ${lean.y.toFixed(3)}`;
    if (!dirty && !alive && state + pose === was) return;
    if (dirty || alive || !was.startsWith(state)) place(jump ? jump.from : blocksOf(a), blocksOf(b), t, jump ? jump.lift : 1, share, clock);
    was = state + pose;
    dirty = false;

    const from = jump ? jump.view : viewOf(a), to = viewOf(b);
    for (const n of keys) view[n] = mix(from[n], to[n], k);
    const wide = W / H, fit = phone ? clamp(0.47 / wide, H < 620 ? 0.86 : 0.6, 1.2) : clamp(1.6 / wide, 0.86, 1.5);
    const az = THREE.MathUtils.degToRad(view.az + lean.x * 5), el = THREE.MathUtils.degToRad(view.el - lean.y * 2.5), d = view.d * fit;
    eye.set(view.x, view.y, 0);
    camera.position.set(eye.x + Math.sin(az) * Math.cos(el) * d, eye.y + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d);
    camera.aspect = wide; camera.near = d * 0.35; camera.far = d * 3.2;
    camera.setViewOffset(W, H, -view.ox * W, view.oy * H * (phone ? 1 : -1), W, H);
    camera.lookAt(eye);
    sun.position.set(view.sx + view.x, view.sy, view.sz);
    sun.target.position.set(view.x, 0, 0);
    sun.target.updateMatrixWorld();

    A.set(all[a].bg); B.set(all[b].bg);
    paper.copy(jump ? jump.paper : A).lerp(B, k);
    if (!solo) {
      html.style.setProperty("--bg", `#${paper.getHexString()}`);
      const tone = all[k < 0.5 ? a : b].ink;
      if (tone !== ink) html.style.setProperty("--ink", (ink = tone));
    }
    draw();
    if (!frames++) html.dataset.gl = "";
    // Too slow for this screen: fewer pixels, never less motion.
    slow = dt > 0.024 && frames > 40 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 24 && dpr > 1) { dpr = Math.max(1, dpr - 0.25); slow = 0; measure(); }
  }

  /* ── a day under the pointer rises and says what was made ────────── */
  const ray = new THREE.Raycaster(), spot = new THREE.Vector2(), calendar = () => order[Math.round(p)] === "days" || order[0] === "mine";
  const point = (e: PointerEvent | MouseEvent) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let hit: number | null = null;
    if (calendar() && !jump && p % 1 < 0.05 && x > 0 && y > 0 && y < r.height && !(e.target as Element).closest?.("a, button")) {
      ray.setFromCamera(spot.set((x / r.width) * 2 - 1, 1 - (y / r.height) * 2), camera);
      const id = ray.intersectObject(blocks)[0]?.instanceId;
      if (id !== undefined) hit = day[id];
    }
    tip.hidden = hit === null;
    if (hit !== null) {
      if (hit !== hover) {
        const those = day.flatMap((d, i) => (d === hit ? [i] : [])), ai = those.filter((i) => withAI[i]).length, by = new Map<string, number>();
        those.forEach((i) => names[project[i]] !== "Other" && by.set(names[project[i]], (by.get(names[project[i]]) ?? 0) + 1));
        const title = document.createElement("b");
        title.textContent = dateOf(hit).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
        const line = (s: string) => { const e = document.createElement("span"); e.textContent = s; return e; };
        const top = [...by].sort((x, y) => y[1] - x[1]).slice(0, 3).map(([n]) => n).join(", ");
        tip.replaceChildren(title, line(`${those.length} commit${those.length > 1 ? "s" : ""}, ${ai} with AI`), ...(top ? [line(top)] : []));
      }
      tip.style.translate = `${Math.min(e.clientX + 18, innerWidth - tip.offsetWidth - 12)}px ${Math.max(12, e.clientY - 90)}px`;
    }
    hover = hit;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (!quiet.matches) { lean.tx = (e.clientX / innerWidth) * 2 - 1; lean.ty = (e.clientY / innerHeight) * 2 - 1; }
    point(e);
  };
  const scrolled = () => { if (hover !== null) { hover = null; tip.hidden = true; } };
  const lostContext = () => { delete html.dataset.gl; html.dataset.nogl = ""; };
  const backContext = () => { delete html.dataset.nogl; html.dataset.gl = ""; dirty = true; };
  const stop = new AbortController(), on = { signal: stop.signal, passive: true };
  addEventListener("pointermove", move, on);
  addEventListener("click", point, on);
  addEventListener("scroll", scrolled, on);
  canvas.addEventListener("webglcontextlost", lostContext, on);
  canvas.addEventListener("webglcontextrestored", backContext, on);
  const sizes = new ResizeObserver(measure);
  sizes.observe(canvas);
  if (!solo) sizes.observe(document.body);

  /* ── opening: the commits fall in, oldest first ──────────────────── */
  measure();
  p = Math.round(aim());
  const first = blocksOf(order[p]);
  now.set(first);
  Object.assign(view, viewOf(order[p]));
  paper.set(all[order[p]].bg);
  if (!quiet.matches && (solo || scrollY < innerHeight / 2)) {
    const from = first.slice();
    for (let i = 0; i < N; i++) { from[i * STRIDE + 1] += 30; from[i * STRIDE + 3] = 0; }
    jump = { from, view: { ...view, az: view.az - 12, d: view.d * 1.08 }, paper: paper.clone(), to: p, t: 0, secs: 2.6, lift: 0 };
  }
  raf = requestAnimationFrame((ms) => { last = ms; frame(ms); });

  return () => {
    cancelAnimationFrame(raf);
    stop.abort();
    sizes.disconnect();
    [env, pmrem, room, shot, shade, quad, blocks.geometry, material, blocks, ground.geometry, ground.material as THREE.Material, renderer].forEach((x) => x.dispose());
    renderer.forceContextLoss();
    canvas.remove();
    tip.hidden = true;
    delete html.dataset.gl;
    html.style.removeProperty("--bg"); html.style.removeProperty("--ink");
  };
}
