import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { bat, batPalette } from "./bat";
import { blocks, stops } from "./stops";

const P = 26;
let s = 7;
const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
const col = (h: string) => new THREE.Color(h);

/* ── light through the day ─────────────────────────────────────── */
type Sky = { h: number; top: string; hor: string; sun: string; i: number; hemi: number; ground: string; night: number };
const day: Sky[] = [
  { h: 0, top: "#101a56", hor: "#3d4a9e", sun: "#9db4ff", i: 1.5, hemi: 1.9, ground: "#343c86", night: 1 },
  { h: 5.4, top: "#101a4c", hor: "#4a4f9c", sun: "#9db4ff", i: 1.4, hemi: 1.8, ground: "#3a4188", night: 1 },
  { h: 7.2, top: "#5f8fdc", hor: "#ffd2b4", sun: "#ffb98c", i: 2.9, hemi: 1.2, ground: "#b58f8a", night: 0.25 },
  { h: 9.5, top: "#3f9be8", hor: "#cdeaff", sun: "#fff0d8", i: 4.3, hemi: 1.35, ground: "#c9b8a2", night: 0 },
  { h: 16, top: "#3f97e6", hor: "#d5ecff", sun: "#ffe9c4", i: 4.3, hemi: 1.3, ground: "#c9b49a", night: 0 },
  { h: 18.4, top: "#5a87d6", hor: "#ffd79a", sun: "#ffc27a", i: 4, hemi: 1.5, ground: "#c39a86", night: 0.12 },
  { h: 19.75, top: "#3a3f9a", hor: "#ff8f63", sun: "#ff9a62", i: 2.9, hemi: 1.7, ground: "#8a5a86", night: 0.72 },
  { h: 21.3, top: "#141a58", hor: "#5b4596", sun: "#9db4ff", i: 1.4, hemi: 1.8, ground: "#3c3c84", night: 1 },
  { h: 24, top: "#101a56", hor: "#3d4a9e", sun: "#9db4ff", i: 1.5, hemi: 1.9, ground: "#343c86", night: 1 },
];
const skyAt = (h: number) => {
  h %= 24;
  let k = 0;
  while (k < day.length - 2 && day[k + 1].h <= h) k++;
  const a = day[k], z = day[k + 1], t = (h - a.h) / (z.h - a.h);
  const m = (x: string, y: string) => col(x).lerp(col(y), t);
  const n = (x: number, y: number) => x + (y - x) * t;
  return { top: m(a.top, z.top), hor: m(a.hor, z.hor), sun: m(a.sun, z.sun), ground: m(a.ground, z.ground), i: n(a.i, z.i), hemi: n(a.hemi, z.hemi), night: n(a.night, z.night) };
};

/* ── façades: one mesh, windows drawn in the shader ─────────────── */
class Walls {
  pos: number[] = []; nor: number[] = []; wall: number[] = []; color: number[] = []; idx: number[] = [];
  quad(a: number[], b: number[], c: number[], d: number[], n: number[], w: number[][], k: THREE.Color) {
    const o = this.pos.length / 3;
    [a, b, c, d].forEach((v, i) => { this.pos.push(...v); this.nor.push(...n); this.wall.push(...w[i]); this.color.push(k.r, k.g, k.b); });
    this.idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  building(poly: [number, number][], h: number, k: THREE.Color, plain = 0) {
    const seed = rnd() * 90 + 1;
    const cx = poly.reduce((t, p) => t + p[0], 0) / poly.length, cz = poly.reduce((t, p) => t + p[1], 0) / poly.length;
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length];
      const dx = q[0] - p[0], dz = q[1] - p[1], len = Math.hypot(dx, dz);
      let n = [dz / len, 0, -dx / len];
      if (n[0] * ((p[0] + q[0]) / 2 - cx) + n[2] * ((p[1] + q[1]) / 2 - cz) < 0) n = [-n[0], 0, -n[2]];
      const cells = Math.max(1, Math.round(len / 1.12)), top = h + 0.42;
      const sd = plain ? -1 : seed;
      this.quad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], top, q[1]], [p[0], top, p[1]], n, [[0, 0, h, sd], [cells, 0, h, sd], [cells, top, h, sd], [0, top, h, sd]], k);
    });
    const roof = plain ? k : col("#c98a6c").lerp(k, 0.35);
    const o = this.pos.length / 3;
    poly.forEach((p) => { this.pos.push(p[0], h, p[1]); this.nor.push(0, 1, 0); this.wall.push(0, -1, h, seed); this.color.push(roof.r, roof.g, roof.b); });
    for (let i = 1; i < poly.length - 1; i++) this.idx.push(o, o + i, o + i + 1);
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, k: THREE.Color) {
    const X = [x - w / 2, x + w / 2], Z = [z - d / 2, z + d / 2], t = y + h, W = [[0, -1, 0, 0], [0, -1, 0, 0], [0, -1, 0, 0], [0, -1, 0, 0]];
    this.quad([X[0], t, Z[0]], [X[0], t, Z[1]], [X[1], t, Z[1]], [X[1], t, Z[0]], [0, 1, 0], W, k);
    this.quad([X[0], y, Z[1]], [X[1], y, Z[1]], [X[1], t, Z[1]], [X[0], t, Z[1]], [0, 0, 1], W, k);
    this.quad([X[1], y, Z[1]], [X[1], y, Z[0]], [X[1], t, Z[0]], [X[1], t, Z[1]], [1, 0, 0], W, k);
    this.quad([X[0], y, Z[0]], [X[0], y, Z[1]], [X[0], t, Z[1]], [X[0], t, Z[0]], [-1, 0, 0], W, k);
  }
  mesh(mat: THREE.Material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("aWall", new THREE.Float32BufferAttribute(this.wall, 4));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.color, 3));
    g.setIndex(this.idx);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

// The normals are already right on every face, so the double-sided flip has to go.
const keepNormals = (f: string) => f.replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0"));

const wallMaterial = (night: { value: number }) => {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNight = night;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aWall; varying vec4 vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW = aWall;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec4 vW; uniform float uNight; vec3 gGlow;
float hs(vec3 p){ return fract(sin(dot(p, vec3(12.99,78.23,37.72)))*43758.55); }
float bx(vec2 f, vec4 r){ vec2 w = clamp(fwidth(f), .002, .4); vec2 a = smoothstep(r.xy - w, r.xy + w, f), b = smoothstep(r.zw - w, r.zw + w, f); return a.x*a.y*(1.-b.x)*(1.-b.y); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
gGlow = vec3(0.);
if (vW.y >= 0. && vW.w > 0.) {
  float fl = vW.y / 1.08; vec2 cell = vec2(floor(vW.x), floor(fl)); vec2 f = vec2(fract(vW.x), fract(fl));
  float r = hs(vec3(cell, vW.w)), r2 = hs(vec3(cell.yx, vW.w + 3.)), b = hs(vec3(vW.w)), top = floor(vW.z / 1.08);
  float far = clamp(max(fwidth(vW.x), fwidth(fl)) * 1.6, 0., 1.);
  vec3 glass = mix(vec3(.13,.2,.3), vec3(.32,.42,.5), r2 * .6);
  diffuseColor.rgb *= mix(.8, 1.04, smoothstep(0., 3.5, vW.y));
  if (cell.y < 1.) {
    float shop = bx(f, vec4(.1, .0, .9, .66));
    vec3 aw = b < .25 ? vec3(.75,.16,.12) : b < .5 ? vec3(.1,.38,.3) : b < .75 ? vec3(.93,.68,.2) : vec3(.12,.25,.55);
    float awn = bx(f, vec4(.06, .68, .94, .9));
    diffuseColor.rgb = mix(diffuseColor.rgb * .82, glass * .8, shop * (1.-far*.6));
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(aw, vec3(.96), step(.5, fract(f.x*4.))*.75), awn * (1.-far));
    gGlow = vec3(1.,.72,.38) * shop * step(.35, r) * 1.5 * uNight;
  } else if (cell.y < top) {
    float win = bx(f, vec4(.3, .16, .7, .82)), frame = bx(f, vec4(.23, .1, .77, .9));
    diffuseColor.rgb = mix(diffuseColor.rgb, min(diffuseColor.rgb * 1.2 + .06, vec3(1.)), frame * (1.-far));
    float blind = step(.62, r2) * bx(f, vec4(.3, mix(.2,.62,r), .7, .84));
    vec3 g = mix(glass, b > .5 ? vec3(.2,.42,.32) : vec3(.45,.3,.2), blind);
    diffuseColor.rgb = mix(diffuseColor.rgb, g, win * (1.-far*.45));
    float bal = step(.35, b) * bx(f, vec4(.14, .04, .86, .3));
    float bars = mix(.55, 1., step(.45, fract(f.x * 11.)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.1,.1,.13), bal * bars * (1.-far) * .85);
    float lit = step(1. - .46 * uNight, r) * (1. - blind);
    gGlow = mix(vec3(1.,.52,.16), vec3(1.,.74,.4), r2) * win * (1.-bal*.6) * lit * 1.35 * smoothstep(.1, .6, uNight);
  } else { diffuseColor.rgb = min(diffuseColor.rgb * 1.12 + .04, vec3(1.)); }
}`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += gGlow;");
    sh.fragmentShader = keepNormals(sh.fragmentShader);
  };
  return m;
};

/* ── an Eixample block: an octagon with its corners cut ─────────── */
const OUT: [number, number][] = [[-6, -10], [6, -10], [10, -6], [10, 6], [6, 10], [-6, 10], [-10, 6], [-10, -6]];
const IN: [number, number][] = [[-4.26, -5.8], [4.26, -5.8], [5.8, -4.26], [5.8, 4.26], [4.26, 5.8], [-4.26, 5.8], [-5.8, 4.26], [-5.8, -4.26]];
const paint = ["#f3dcbd", "#eabf96", "#f6cfae", "#e9a78c", "#dd9275", "#f4e8d6", "#d3dcc8", "#f3d891", "#e2ccd9", "#cbdbe2", "#f0b9a0", "#fbefdc"].map(col);
const lerp2 = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function block(w: Walls, cx: number, cz: number, sides: number[], low = 0) {
  for (const i of sides) {
    const A = OUT[i], B = OUT[(i + 1) % 8], a = IN[i], b = IN[(i + 1) % 8];
    const cuts = i % 2 ? [0, 1] : rnd() > 0.45 ? [0, 0.3 + rnd() * 0.08, 0.64 + rnd() * 0.06, 1] : [0, 0.42 + rnd() * 0.16, 1];
    for (let k = 0; k < cuts.length - 1; k++) {
      const q = [lerp2(A, B, cuts[k]), lerp2(A, B, cuts[k + 1]), lerp2(a, b, cuts[k + 1]), lerp2(a, b, cuts[k])].map(([x, z]) => [x + cx, z + cz] as [number, number]);
      const h = 1.08 * (5 + Math.floor(rnd() * 3) - low) + 0.5;
      w.building(q, h, pick(paint));
      const mx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, mz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      w.box(mx, h, mz, 1.5, 1, 1.3, col("#f0e0cc"));
      if (rnd() > 0.5) w.box(mx + 1.2, h, mz + 0.9, 0.7, 0.55, 0.7, col("#d8d3cb"));
      if (rnd() > 0.7) w.box(mx - 1.4, h, mz - 0.6, 1.6, 0.12, 0.9, col("#28406e"));
    }
  }
}

/* ── small helpers for the landmarks ─────────────────────────────── */
const std = (c: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  return o;
};
const rbox = (w: number, h: number, d: number, r: number) => {
  const sh = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  sh.absarc(x, y, r, 0, Math.PI / 2); sh.absarc(-x, y, r, Math.PI / 2, Math.PI); sh.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); sh.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
  const g = new THREE.ExtrudeGeometry(sh, { depth: d - r * 0.7, bevelEnabled: true, bevelSize: r * 0.35, bevelThickness: r * 0.35, bevelSegments: 3, curveSegments: 6 });
  g.translate(0, 0, -(d - r * 0.7) / 2);
  return g;
};
const sign = (text: string, fg: string, bg: string | null, w = 512, h = 160, font = "900 110px 'Sofia Sans Extra Condensed', Impact, sans-serif") => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d")!;
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
  x.fillStyle = fg; x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, w / 2, h / 2 + 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
const glowTex = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.2, "rgba(255,255,255,.42)"); g.addColorStop(0.5, "rgba(255,255,255,.1)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
};

export type City = { set: (p: number) => void; pin: (slug: string) => { x: number; y: number; on: boolean }; pickAt: (x: number, y: number) => string | null; resize: () => void; pause: (b: boolean) => void; dispose: () => void };

export function createCity(canvas: HTMLCanvasElement, onFrame: (p: number) => void, base = "/estils"): City {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  const cam = new THREE.PerspectiveCamera(24, 1, 5, 900);
  const night = { value: 0 };
  const glow = glowTex();
  const nightly: ((n: number, t: number) => void)[] = [];
  const hits: THREE.Object3D[] = [];

  /* sky and hills */
  const skyU = { top: { value: col("#fff") }, hor: { value: col("#fff") }, sun: { value: col("#fff") }, dir: { value: new THREE.Vector3() } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: "varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 p; uniform vec3 top,hor,sun; void main(){ float y = clamp(p.y*2.6, 0., 1.); vec3 c = mix(hor, top, pow(y,.72)); vec2 d = normalize(p.xz); float s = max(0., dot(d, normalize(vec2(-.95,-.62)))); c += sun*pow(s,5.)*exp(-max(p.y,0.)*9.)*.35; gl_FragColor = vec4(c,1.); #include <colorspace_fragment>\n }".replace("#include", "\n#include"),
  }));
  scene.add(dome);
  scene.fog = new THREE.Fog("#fff", 150, 460);
  const hillMat: THREE.MeshBasicMaterial[] = [];
  [[330, 26, 0.34], [390, 44, 0.2]].forEach(([d, h, k], n) => {
    const pts: number[] = [], N = 90;
    for (let i = 0; i <= N; i++) {
      const a = Math.PI + (i / N) * Math.PI * 0.75 - 0.35, x = Math.cos(a) * d, z = Math.sin(a) * d;
      const y = h * (0.45 + 0.3 * Math.sin(i * 0.13 + n * 2) + 0.16 * Math.sin(i * 0.31 + n) + 0.06 * Math.sin(i * 0.9));
      pts.push(x, -6, z, x, Math.max(4, y), z);
    }
    const g = new THREE.BufferGeometry(), idx: number[] = [];
    for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); g.setIndex(idx);
    const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false });
    m.userData.k = k; hillMat.push(m);
    scene.add(new THREE.Mesh(g, m));
  });

  const sun = new THREE.DirectionalLight("#fff", 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06; sun.shadow.radius = 5;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight("#fff", "#fff", 1);
  scene.add(hemi);

  /* ground, pavements, crossings */
  const ground = mesh(new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2), std("#7d7f92", { roughness: 1 }));
  ground.castShadow = false;
  scene.add(ground);
  const pave = new Walls(), paint2 = new Walls(), walls = new Walls();
  const special = new Map(Object.entries(blocks).map(([k, [c, r]]) => [`${c},${r}`, k]));
  const trees: [number, number, number][] = [], lamps: [number, number][] = [];
  const octa = (cx: number, cz: number, g: number) => OUT.map(([x, z]) => [cx + x * g, cz + z * g] as [number, number]);
  for (let c = -11; c <= 6; c++) for (let r = -12; r <= 5; r++) {
    const x = (c - 1.5) * P, z = (r - 1) * P, name = special.get(`${c},${r}`), near = c > -3 && r > -4;
    pave.building(octa(x, z, 1.16), -0.22, col("#d9cfc6"), 1);
    if (name === "scachs") block(walls, x, z, [6, 7, 0], 1);
    else if (name === "home") block(walls, x, z, [0, 1, 2, 5, 6, 7, 3, 4], 0);
    else if (name) block(walls, x, z, [6, 7, 0], name === "traingenio" ? 1 : 0);
    else if (c === -2 && r === -6) { /* the basilica stands here */ }
    else block(walls, x, z, [0, 1, 2, 3, 4, 5, 6, 7]);
    if (!name) pave.building(octa(x, z, 0.55), 0.06, col("#8fae72"), 1);
    if (!near) continue;
    for (const d of [-4.2, 0, 4.2]) trees.push([x + d, z + 11.1, 1], [x + 11.1, z + d, 1], [x + d, z - 11.1, 1], [x - 11.1, z + d, 1]);
    if (!name) for (let i = 0; i < 4; i++) trees.push([x + (rnd() - 0.5) * 7, z + (rnd() - 0.5) * 7, 0.9]);
    lamps.push([x + 7, z + 11.3], [x + 11.3, z - 7], [x - 7, z + 11.3], [x + 11.3, z + 7]);
    for (let i = 0; i < 6; i++) {
      paint2.box(x - 3.2 + i * 1.25, 0.012, z + 13, 0.62, 0.02, 2.2, col("#f4f1ea"));
      paint2.box(x + 13, 0.012, z - 3.2 + i * 1.25, 2.2, 0.02, 0.62, col("#f4f1ea"));
    }
  }
  const plainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide });
  plainMat.onBeforeCompile = (sh) => { sh.fragmentShader = keepNormals(sh.fragmentShader); };
  const pv = pave.mesh(plainMat); pv.position.y = 0.36; pv.castShadow = false;
  scene.add(pv, walls.mesh(wallMaterial(night)));
  const cross = paint2.mesh(plainMat); cross.castShadow = false; cross.position.set(6.5, 0, 0);
  // Crossings sit where the pavements stop, at the four corners of every junction.
  scene.add(cross);

  const crown = new THREE.IcosahedronGeometry(1.15, 1), trunk = new THREE.CylinderGeometry(0.1, 0.14, 1.5, 5);
  const cr = new THREE.InstancedMesh(crown, std("#ffffff", { flatShading: true, roughness: 1 }), trees.length * 2), tk = new THREE.InstancedMesh(trunk, std("#7c6350"), trees.length);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3();
  const leaf = ["#6f9c55", "#7fae5e", "#8cb765", "#5f8f52", "#a3bf62"].map(col);
  trees.forEach(([x, z, k], i) => {
    const e = 0.8 + rnd() * 0.45;
    Q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 6, 0));
    cr.setMatrixAt(i * 2, M.compose(V.set(x, 2.2 * k + 0.4, z), Q, S.set(e, e * 1.1, e)));
    cr.setMatrixAt(i * 2 + 1, M.compose(V.set(x + 0.35, 2.95 * k + 0.4, z - 0.25), Q, S.setScalar(e * 0.72)));
    const c = pick(leaf); cr.setColorAt(i * 2, c); cr.setColorAt(i * 2 + 1, c.clone().lerp(col("#dfe88a"), 0.22));
    tk.setMatrixAt(i, M.compose(V.set(x, 0.9, z), Q.identity(), S.setScalar(1)));
  });
  cr.castShadow = cr.receiveShadow = tk.castShadow = true;
  scene.add(cr, tk);

  /* street lamps: a pool on the ground and a point of light */
  const poolMat = new THREE.MeshBasicMaterial({ map: glow, color: "#ffb35c", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(9, 9).rotateX(-Math.PI / 2), poolMat, lamps.length);
  const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.08, 3.2, 5), std("#2c2f45"), lamps.length);
  const bulbG = new THREE.BufferGeometry();
  bulbG.setAttribute("position", new THREE.Float32BufferAttribute(lamps.flatMap(([x, z]) => [x, 3.7, z]), 3));
  const bulbs = new THREE.Points(bulbG, new THREE.PointsMaterial({ map: glow, color: "#ffd9a0", size: 3.4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  lamps.forEach(([x, z], i) => { pools.setMatrixAt(i, M.makeTranslation(x, 0.42, z)); poles.setMatrixAt(i, M.makeTranslation(x, 1.9, z)); });
  scene.add(pools, poles, bulbs);
  nightly.push((n) => { poolMat.opacity = n * 0.5; (bulbs.material as THREE.PointsMaterial).opacity = n; pools.visible = bulbs.visible = n > 0.03; });

  /* traffic, with Barcelona's black and yellow taxis */
  type Car = { ax: 0 | 1; lane: number; v: number; o: number };
  const cars: Car[] = Array.from({ length: 64 }, () => ({ ax: rnd() > 0.5 ? 0 : 1, lane: (Math.floor(rnd() * 7) - 3.5 + (rnd() > 0.5 ? 0.5 : 0.5)) * P + (P / 2) * 0 + (rnd() > 0.5 ? 1.15 : -1.15), v: 0, o: rnd() * 260 }) as Car);
  cars.forEach((c) => { c.lane = (Math.floor(rnd() * 6) - 2.5 - 0.5) * P + (c.ax ? 0 : P / 2) + (c.lane > 0 ? 1.2 : -1.2); c.v = (c.lane > 0 ? 1 : -1) * (3 + rnd() * 2.5); });
  const carBody = new THREE.InstancedMesh(rbox(2.3, 0.62, 1.05, 0.14), std("#ffffff", { roughness: 0.35, metalness: 0.1, envMap: env, envMapIntensity: 0.5 }), cars.length);
  const carTop = new THREE.InstancedMesh(rbox(1.25, 0.5, 0.95, 0.16), std("#ffffff", { roughness: 0.3, envMap: env, envMapIntensity: 0.5 }), cars.length);
  const beamMat = new THREE.MeshBasicMaterial({ map: glow, color: "#ffe9bf", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const beams = new THREE.InstancedMesh(new THREE.PlaneGeometry(5, 2.6).rotateX(-Math.PI / 2), beamMat, cars.length);
  const carCol = ["#f4f1ea", "#c8402f", "#2d5c9e", "#3b3f4f", "#e7e2d6", "#7fa08a"].map(col);
  cars.forEach((_, i) => {
    const taxi = i % 4 === 0;
    carBody.setColorAt(i, taxi ? col("#1b1b20") : pick(carCol));
    carTop.setColorAt(i, taxi ? col("#ffc917") : col("#39445a"));
  });
  carBody.castShadow = carTop.castShadow = true;
  scene.add(carBody, carTop, beams);
  const drive = (t: number) => {
    const one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
    cars.forEach((c, i) => {
      const L = 260, u = ((((c.o + t * c.v) % L) + L) % L) - 150, f = c.v > 0 ? 1 : -1;
      const x = c.ax ? c.lane : u, z = c.ax ? u : c.lane;
      Q.setFromAxisAngle(up, c.ax ? Math.PI / 2 : 0);
      carBody.setMatrixAt(i, M.compose(V.set(x, 0.5, z), Q, one));
      carTop.setMatrixAt(i, M.compose(V.set(x - (c.ax ? 0 : 0.12 * f), 0.98, z - (c.ax ? 0.12 * f : 0)), Q, one));
      beams.setMatrixAt(i, M.compose(V.set(x + (c.ax ? 0 : 2.8 * f), 0.1, z + (c.ax ? 2.8 * f : 0)), Q, one));
    });
    carBody.instanceMatrix.needsUpdate = carTop.instanceMatrix.needsUpdate = beams.instanceMatrix.needsUpdate = true;
  };
  nightly.push((n) => { beamMat.opacity = n * 0.65; });

  /* people */
  const folk: [number, number, number, string][] = [];
  const someone = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.17, 0.5, 3, 8), std("#ffffff"), 220), head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 10, 8), std("#ffffff"), 220);
  const wear = ["#e2543f", "#2f63b8", "#f2c230", "#2f8f63", "#f4efe6", "#2a2c3d", "#d977a8", "#7b5cc4"], skin = ["#f0c5a0", "#c98d63", "#8a5a3c", "#f6d7bb"];

  /* ── landmarks ── */
  const at = (k: string) => { const g = new THREE.Group(), [c, r] = blocks[k]; g.position.set((c - 1.5) * P, 0.16, (r - 1) * P); g.userData.slug = k; scene.add(g); hits.push(g); return g; };
  const plaza = (g: THREE.Group, c: string, r = 0.98) => {
    const sh = new THREE.Shape(OUT.map(([x, z]) => new THREE.Vector2(x * r, -z * r)));
    const m = mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), std(c, { roughness: 0.95 }), 0, 0.02, 0);
    m.castShadow = false; g.add(m);
  };
  const lit = (m: THREE.MeshStandardMaterial, dayI: number, nightI: number) => { nightly.push((n) => { m.emissiveIntensity = dayI + (nightI - dayI) * n; }); return m; };
  const halo = (g: THREE.Object3D, c: string, size: number, x: number, y: number, z: number, k = 1) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    sp.scale.setScalar(size); sp.position.set(x, y, z); g.add(sp);
    nightly.push((n) => { sp.material.opacity = n * k; sp.visible = n > 0.03; });
  };
  const board = (tex: THREE.Texture, w: number, h: number, dayI = 0.15, nightI = 1.5) => lit(new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", roughness: 0.6, transparent: true }), dayI, nightI) && mesh(new THREE.PlaneGeometry(w, h), lit(new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", roughness: 0.6, transparent: true }), dayI, nightI));
  const tl = new THREE.TextureLoader();
  const pic = (u: string) => { const t = tl.load(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  { // Scachs: a board in the square, with the app's own glass pieces
    const g = at("scachs"); plaza(g, "#cbbfb4");
    const n = 8, q = 1.62, off = -q * 3.5;
    const lightM = std("#f7efe2", { roughness: 0.35, envMap: env, envMapIntensity: 0.4 }), darkM = std("#4b3a86", { roughness: 0.3, envMap: env, envMapIntensity: 0.5 });
    g.add(mesh(rbox(q * 8 + 0.9, q * 8 + 0.9, 0.34, 0.3).rotateX(-Math.PI / 2), std("#2c2256", { roughness: 0.4 }), 1.4, 0.18, 1.4));
    const tile = new THREE.BoxGeometry(q, 0.1, q);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const t = mesh(tile, (i + j) % 2 ? darkM : lightM, 1.4 + off + i * q, 0.42, 1.4 + off + j * q); t.castShadow = false; g.add(t); }
    // White to move: Rd8 is mate. Nothing black has reaches d8, e8 or f8.
    const men: [string, number, number, 0 | 1][] = [["k", 6, 0, 1], ["p", 5, 1, 1], ["p", 6, 1, 1], ["p", 7, 1, 1], ["r", 0, 1, 1], ["b", 1, 1, 1], ["q", 1, 6, 1], ["r", 3, 7, 0], ["k", 6, 7, 0], ["p", 5, 6, 0], ["p", 6, 6, 0], ["p", 7, 5, 0], ["n", 4, 4, 0], ["q", 4, 5, 0], ["b", 2, 5, 0], ["p", 0, 6, 0]];
    const gem = (c: string, e: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.06, metalness: 0, envMap: env, envMapIntensity: 1.7, clearcoat: 1, iridescence: 0.55, iridescenceIOR: 1.7, transparent: true, opacity: 0.93, flatShading: true, emissive: e, emissiveIntensity: 0.28 });
    const mats = [gem("#c4ecf7", "#5fc4e0"), gem("#7a3df0", "#4a12c8")];
    const cache = new Map<string, Promise<THREE.BufferGeometry>>();
    const load = (k: string) => {
      if (!cache.has(k)) cache.set(k, fetch(`${base}/mesh/${k}.mesh`).then((r) => r.arrayBuffer()).then((b) => {
        const n = Math.floor(b.byteLength / 32), a = new Float32Array(b.slice(b.byteLength - n * 32)), geo = new THREE.BufferGeometry(), ib = new THREE.InterleavedBuffer(a, 8);
        geo.setAttribute("position", new THREE.InterleavedBufferAttribute(ib, 3, 0)); geo.setAttribute("normal", new THREE.InterleavedBufferAttribute(ib, 3, 3));
        return geo;
      }));
      return cache.get(k)!;
    };
    men.forEach(([k, i, j, w]) => load(k).then((geo) => { const m = mesh(geo, mats[w], 1.4 + off + i * q, 0.47, 1.4 + off + j * q); m.scale.setScalar(1.12); m.rotation.y = (w ? 0.6 : 3.6) + (k === "n" ? 0.4 : 0); g.add(m); }));
    folk.push([8.6, 5, 0, ""], [9, 6.2, 0, ""], [-5.2, 9, 0, ""], [9.2, -3, 0, ""]);
  }

  { // Traingenio: its own logo, five bars, built as five towers
    const g = at("traingenio"); plaza(g, "#cfe8c0");
    const hs = [9, 15, 11, 17, 7.6], cs = ["#4fb526", "#3b9a1c", "#5dd62c", "#eafbe0", "#3b9a1c"];
    hs.forEach((h, i) => {
      const x = -6.4 + i * 3.6 + 0.8, m = std(cs[i], { roughness: 0.35, envMap: env, envMapIntensity: 0.55 });
      const t = mesh(new THREE.CapsuleGeometry(1.38, h - 2.76, 10, 28), m, x, h / 2, 3.2 - i * 0.55); g.add(t);
      const ring = lit(std(i === 3 ? "#3b9a1c" : "#f0ffe6", { emissive: "#eaffd8", roughness: 0.4 }), 0, 1.6);
      for (let y = 2.2; y < h - 1.6; y += 1.15) { const o = mesh(new THREE.TorusGeometry(1.385, 0.075, 6, 32).rotateX(Math.PI / 2), ring, x, y, 3.2 - i * 0.55); o.castShadow = false; g.add(o); }
    });
    folk.push([-3, 8.4, 0, ""], [-1.6, 8.8, 0, ""], [5, 7.6, 0, ""], [6.6, 7, 0, ""], [8.8, 2, 0, ""]);
  }

  { // Picgenio: a photo studio with the armchair from its own campaign
    const g = at("picgenio"); plaza(g, "#ff6a45");
    const prof = new THREE.Shape(); prof.moveTo(5, 0); prof.lineTo(-2.6, 0); prof.quadraticCurveTo(-5, 0, -5, 2.4); prof.lineTo(-5, 7.6); prof.lineTo(-5.3, 7.6); prof.lineTo(-5.3, -0.2); prof.lineTo(5, -0.2);
    const cyc = mesh(new THREE.ExtrudeGeometry(prof, { depth: 11, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -5.5), std("#fff6ee", { roughness: 0.95, side: THREE.DoubleSide }), 1.2, 0.25, 1.4);
    cyc.rotation.y = -Math.PI / 4; g.add(cyc);
    const ch = new THREE.Group(), le = std("#b8461f", { roughness: 0.42, envMap: env, envMapIntensity: 0.6 }), wood = std("#5b2f1c");
    ch.add(mesh(rbox(3.2, 1.05, 2.8, 0.4), le, 0, 1.1, 0), mesh(rbox(3.5, 2.5, 0.85, 0.42), le, 0, 2, -1.35), mesh(rbox(0.85, 1.55, 3, 0.4), le, -1.85, 1.45, 0), mesh(rbox(0.85, 1.55, 3, 0.4), le, 1.85, 1.45, 0), mesh(rbox(1.7, 1.0, 0.5, 0.3), std("#c9552a", { roughness: 0.45 }), 0, 2.05, -0.62));
    [[-1.5, 1.1], [1.5, 1.1], [-1.5, -1.2], [1.5, -1.2]].forEach(([x, z]) => ch.add(mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.6, 8), wood, x, 0.3, z)));
    ch.position.set(1.2, 0.3, 1.2); ch.rotation.y = Math.PI / 4 + 0.25; ch.scale.setScalar(1.12); g.add(ch);
    const steel = std("#22242e", { roughness: 0.5 });
    ([[7.4, 0.6, -0.62], [0.4, 7.8, 2.1]] as const).forEach(([x, z, ry]) => {
      const l = new THREE.Group();
      l.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 5, 6), steel, 0, 2.5, 0));
      for (let i = 0; i < 3; i++) { const leg = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 5), steel, Math.cos(i * 2.1) * 0.6, 0.5, Math.sin(i * 2.1) * 0.6); leg.rotation.set(Math.sin(i * 2.1) * 0.8, 0, -Math.cos(i * 2.1) * 0.8); l.add(leg); }
      const bx = new THREE.Group(); bx.add(mesh(new THREE.CylinderGeometry(1.75, 0.5, 1.2, 4, 1).rotateY(Math.PI / 4).rotateX(-Math.PI / 2), steel, 0, 0, 0.1));
      const f = lit(std("#ffffff", { emissive: "#fff3dc" }), 1.1, 2.2), p = mesh(new THREE.PlaneGeometry(2.4, 2.4), f, 0, 0, 0.72); bx.add(p);
      bx.position.y = 5.2; bx.rotation.set(0.32, Math.atan2(1.2 - x, 1.2 - z) + ry * 0, 0, "YXZ"); l.add(bx); l.position.set(x, 0.2, z); g.add(l);
    });
    const cm = new THREE.Group(); cm.add(mesh(rbox(1.1, 0.8, 0.6, 0.14), steel, 0, 2.5, 0), mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.7, 16).rotateX(Math.PI / 2), steel, 0, 2.5, -0.6));
    for (let i = 0; i < 3; i++) { const leg = mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 5), steel, Math.cos(i * 2.1) * 0.45, 1.15, Math.sin(i * 2.1) * 0.45); leg.rotation.set(Math.sin(i * 2.1) * 0.36, 0, -Math.cos(i * 2.1) * 0.36); cm.add(leg); }
    cm.position.set(3.6, 0.2, 7.4); cm.rotation.y = 0.36; g.add(cm);
    folk.push([4.1, 8.5, 0, ""], [-3.6, 8.6, 0, ""]);
  }

  { // QusAP: the school with Brot on the roof
    const g = at("qusap"); plaza(g, "#bfe3c6");
    const w = std("#f6fbf4"), gr = std("#1f8a4c"), gl = lit(std("#27506a", { roughness: 0.2, emissive: "#ffd48a", envMap: env }), 0, 1);
    g.add(mesh(new THREE.BoxGeometry(12, 4.6, 7), w, 1.4, 2.3, 0.4), mesh(new THREE.BoxGeometry(12.6, 0.5, 7.6), gr, 1.4, 4.8, 0.4));
    for (let i = 0; i < 6; i++) g.add(mesh(new THREE.BoxGeometry(1.3, 1.5, 0.14), gl, -3.6 + i * 2, 3.1, 3.93), mesh(new THREE.BoxGeometry(1.3, 1.1, 0.14), i === 2 || i === 3 ? gr : gl, -3.6 + i * 2, 1.0, 3.93));
    for (let i = 0; i < 3; i++) g.add(mesh(new THREE.BoxGeometry(0.14, 1.5, 1.3), gl, 7.43, 3.1, -1.6 + i * 2));
    const b = new THREE.Group(), clay = std("#d98a5e", { roughness: 0.7 }), pot = [[0, 0], [1.75, 0], [1.95, 0.2], [2.45, 3.3], [2.9, 3.35], [2.98, 3.6], [2.95, 4.3], [2.75, 4.5], [2.45, 4.45], [2.35, 4.1], [0, 4.1]].map(([x, y]) => new THREE.Vector2(x, y));
    b.add(mesh(new THREE.LatheGeometry(pot, 48), clay), mesh(new THREE.CylinderGeometry(2.36, 2.36, 0.1, 40), std("#4a2f22"), 0, 4.12, 0));
    const face = new THREE.Group(), eye = std("#0f2a1c", { roughness: 0.1, envMap: env, envMapIntensity: 0.8 });
    [-0.86, 0.86].forEach((x) => { const e = mesh(new THREE.SphereGeometry(0.44, 20, 16), eye, x, 2.35, 1.98); e.scale.set(0.9, 1.15, 0.5); face.add(e, mesh(new THREE.SphereGeometry(0.13, 10, 8), std("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.6 }), x + 0.12, 2.6, 2.2)); const c = mesh(new THREE.SphereGeometry(0.34, 14, 10), std("#f0a487"), x * 1.75, 1.75, 1.72); c.scale.z = 0.4; face.add(c); });
    const smile = mesh(new THREE.TorusGeometry(0.34, 0.07, 8, 20, Math.PI).rotateZ(Math.PI), eye, 0, 1.75, 2.2); face.add(smile);
    face.rotation.y = 0.72; b.add(face);
    const leafS = new THREE.Shape(); leafS.moveTo(0, 0); leafS.bezierCurveTo(1.9, 0.5, 2.3, 2.9, 0.3, 4.4); leafS.bezierCurveTo(-1.5, 3, -1.3, 0.9, 0, 0);
    const lg = new THREE.ExtrudeGeometry(leafS, { depth: 0.12, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 3 });
    const l1 = mesh(lg, std("#3fae5f", { roughness: 0.5 }), 0.1, 4, 0), l2 = mesh(lg, std("#7fd08a", { roughness: 0.5 }), -0.1, 4, 0.1);
    l1.rotation.set(0.1, 0.72, -0.62); l2.rotation.set(-0.1, 0.72 + Math.PI, -0.75); b.add(l1, l2);
    b.position.set(1.4, 5.05, 0.4); b.scale.setScalar(1.02); g.add(b);
    nightly.push((_, t) => { l1.rotation.z = -0.62 + Math.sin(t * 1.1) * 0.05; l2.rotation.z = -0.75 + Math.sin(t * 1.1 + 1) * 0.05; });
    for (let i = 0; i < 16; i++) folk.push([-3 + (i % 8) * 1.2 + rnd() * 0.4, 6.2 + Math.floor(i / 8) * 1.2 + rnd() * 0.5, 0, ""]);
  }

  { // The council: a town hall, and the lorry that takes the sofa away
    const g = at("voice"); plaza(g, "#ded6c8");
    const st = std("#efe2c6"), sl = std("#7d6a8f"), dk = lit(std("#3a3550", { emissive: "#ffcf86" }), 0, 0.9);
    g.add(mesh(new THREE.BoxGeometry(11.5, 6, 6), st, 0.6, 3, -1.4), mesh(new THREE.BoxGeometry(12.2, 0.4, 6.7), st, 0.6, 6.1, -1.4), mesh(new THREE.BoxGeometry(3, 4.2, 3), st, 0.6, 8.2, -1.4), mesh(new THREE.ConeGeometry(2.5, 2.4, 4).rotateY(Math.PI / 4), sl, 0.6, 11.4, -1.4));
    const arch = new THREE.Shape(); arch.moveTo(-0.62, 0); arch.lineTo(-0.62, 1.5); arch.absarc(0, 1.5, 0.62, Math.PI, 0, true); arch.lineTo(0.62, 0);
    const ag = new THREE.ShapeGeometry(arch, 12);
    for (let i = 0; i < 6; i++) { const a = mesh(ag, dk, -4 + i * 1.84, 0, 1.63); a.castShadow = false; g.add(a); const v = mesh(new THREE.PlaneGeometry(0.8, 1.5), dk, -4 + i * 1.84, 4.3, 1.63); v.castShadow = false; g.add(v); }
    for (let i = 0; i < 3; i++) { const a = mesh(ag, dk, 6.38, 0, -3.2 + i * 1.84); a.rotation.y = Math.PI / 2; g.add(a); }
    const ck = lit(std("#fffaf0", { emissive: "#fff1cf" }), 0.1, 1.2), face = mesh(new THREE.CircleGeometry(0.95, 28), ck, 0.6, 8.7, 0.13), hand = std("#2b2740");
    g.add(face, mesh(new THREE.BoxGeometry(0.09, 0.7, 0.03), hand, 0.6, 9, 0.16)); const h2 = mesh(new THREE.BoxGeometry(0.5, 0.09, 0.03), hand, 0.8, 8.7, 0.16); g.add(h2);
    [["#ffcb2e", -0.5], ["#d5392f", 0.5]].forEach(([c, o]) => g.add(mesh(new THREE.BoxGeometry(1.5, 0.35, 0.04), std(c as string), 5.2, 7.8 - (o as number) * 0.36, 1.2)));
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), hand, 4.4, 7.4, 1.2));
    const tr = new THREE.Group(), wh = std("#f3f5f2", { roughness: 0.4 }), gn = std("#2f9e62", { roughness: 0.4 }), tire = new THREE.CylinderGeometry(0.62, 0.62, 0.42, 18).rotateX(Math.PI / 2), rb = std("#23242c");
    tr.add(mesh(rbox(5, 2.5, 2.3, 0.25), gn, -0.6, 2.05, 0), mesh(rbox(1.9, 2.2, 2.25, 0.32), wh, 3, 1.85, 0), mesh(new THREE.BoxGeometry(0.1, 0.95, 1.8), std("#243b52", { roughness: 0.15, envMap: env }), 3.98, 2.3, 0), mesh(new THREE.BoxGeometry(5, 0.35, 2.32), wh, -0.6, 1.9, 0));
    [[-2.3, 1], [-0.9, 1], [2.9, 1], [-2.3, -1], [-0.9, -1], [2.9, -1]].forEach(([x, z]) => tr.add(mesh(tire, rb, x, 0.62, z * 1.06)));
    tr.position.set(3.1, 0.05, 6.6); g.add(tr);
    const so = new THREE.Group(), sf = std("#3d7fc0"), s2 = std("#5c9bd6");
    so.add(mesh(rbox(3, 0.7, 1.3, 0.22), sf, 0, 0.5, 0), mesh(rbox(3, 1.3, 0.45, 0.2), sf, 0, 0.95, -0.55), mesh(rbox(0.45, 1, 1.3, 0.2), sf, -1.5, 0.7, 0), mesh(rbox(0.45, 1, 1.3, 0.2), sf, 1.5, 0.7, 0), mesh(rbox(1.2, 0.3, 1, 0.13), s2, -0.63, 0.95, 0.06), mesh(rbox(1.2, 0.3, 1, 0.13), s2, 0.63, 0.95, 0.06));
    so.position.set(-4.2, 0.05, 7.4); so.rotation.y = 0.5; so.scale.setScalar(1.25); g.add(so);
    const mt = mesh(rbox(2.6, 1.6, 0.38, 0.17), std("#f6eedd"), -6.9, 0.9, 4.6); mt.rotation.set(-0.22, 0.9, 0); g.add(mt);
    folk.push([-2.6, 7.6, 0, ""], [-6, 7.4, 0, ""], [7.4, 4, 0, ""], [8.2, 4.6, 0, ""]);
  }

  const ticket = (d: number) => {
    const sh = new THREE.Shape(), W = 4.4, H = 2.3, r = 0.85, k = 0.42;
    sh.moveTo(-W + k, -H); sh.lineTo(W - k, -H); sh.quadraticCurveTo(W, -H, W, -H + k); sh.lineTo(W, -r); sh.absarc(W, 0, r, -Math.PI / 2, Math.PI / 2, true); sh.lineTo(W, H - k); sh.quadraticCurveTo(W, H, W - k, H);
    sh.lineTo(-W + k, H); sh.quadraticCurveTo(-W, H, -W, H - k); sh.lineTo(-W, r); sh.absarc(-W, 0, r, Math.PI / 2, -Math.PI / 2, true); sh.lineTo(-W, -H + k); sh.quadraticCurveTo(-W, -H, -W + k, -H);
    for (let i = 0; i < 4; i++) { const y = -1.62 + i * 1.08, p = new THREE.Path(); p.moveTo(1.62, y - 0.3); p.absarc(1.8, y - 0.3, 0.17, Math.PI, 0); p.absarc(1.8, y + 0.3, 0.17, 0, Math.PI); sh.holes.push(p); }
    return new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 4, curveSegments: 18 }).translate(0, 0, -d / 2);
  };
  { // bitllets.cat: the ticket office, with the ticket that looks at you
    const g = at("bitllets"); plaza(g, "#a7ff9c");
    const ink = std("#101312", { roughness: 0.32, envMap: env, envMapIntensity: 0.7 }), mint = lit(std("#8ff286", { emissive: "#7dff70", roughness: 0.5 }), 0, 0.32), t = new THREE.Group();
    g.add(mesh(rbox(9.4, 3.4, 5.4, 0.7), mint, 0.8, 1.75, 1));
    const wn = lit(std("#fff6d8", { emissive: "#ffe3a0" }), 0.3, 2.2);
    [-2.2, 0.8, 3.8].forEach((x) => { g.add(mesh(rbox(2, 1.5, 0.2, 0.3), wn, x, 2.05, 3.78), mesh(rbox(2.3, 0.18, 0.8, 0.08), ink, x, 1.15, 4)); });
    const nm = mesh(new THREE.PlaneGeometry(3.6, 1.1), new THREE.MeshStandardMaterial({ map: sign("bitllets.cat", "#101312", null, 720, 220, "900 150px 'Sofia Sans Extra Condensed', Impact"), transparent: true, roughness: 0.7 }), 5.62, 1.8, 1); nm.rotation.y = Math.PI / 2; nm.castShadow = false; g.add(nm);
    t.add(mesh(ticket(0.9), ink));
    const wt = lit(std("#ffffff", { emissive: "#ffffff" }), 0.35, 1.7), eyes = [-2.05, -0.35].map((x) => { const e = mesh(new THREE.SphereGeometry(0.56, 20, 16), wt, x, 0.05, 0.5); e.scale.set(0.8, 1.2, 0.35); t.add(e); return e; });
    t.position.set(0.8, 6.5, 1); t.rotation.set(0, 0.5, 0.12); g.add(t);
    nightly.push((_, tm) => { const b = Math.sin(tm * 0.9) > 0.985 ? 0.12 : 1.2; eyes.forEach((e) => { e.scale.y += (b - e.scale.y) * 0.5; }); t.position.y = 6.5 + Math.sin(tm * 0.8) * 0.16; });
    halo(g, "#7dff70", 26, 0.8, 5, 1, 0.34);
    for (let i = 0; i < 11; i++) folk.push([-4.4 + i * 0.95, 6 + Math.sin(i * 0.8) * 0.5, 0, ""]);
  }

  { // La Nit: a black box, a red line, a queue
    const g = at("lanit"); plaza(g, "#3a2430");
    const bk = std("#15131a", { roughness: 0.45, envMap: env, envMapIntensity: 0.4 }), red = lit(std("#ff2233", { emissive: "#ff1428" }), 0.9, 4.2);
    g.add(mesh(rbox(12, 6.6, 9, 0.2), bk, 0, 3.4, -0.6));
    [6.2, 0.4].forEach((y) => g.add(mesh(new THREE.BoxGeometry(12.14, 0.16, 9.14), red, 0, y, -0.6)));
    const nm = board(sign("LA NIT", "#ff4a55", null, 900, 300, "900 290px 'Sofia Sans Extra Condensed', Impact"), 7.6, 2.55, 1.2, 4); nm.position.set(-1.4, 4.3, 4.02); g.add(nm);
    const nm2 = nm.clone(); nm2.position.set(6.12, 4.3, -0.6); nm2.rotation.y = Math.PI / 2; g.add(nm2);
    const dr = lit(std("#ff6b5a", { emissive: "#ff5038" }), 0.3, 3); g.add(mesh(new THREE.PlaneGeometry(2.4, 2.7), dr, 4, 1.5, 4.03));
    g.add(mesh(new THREE.BoxGeometry(2.6, 0.06, 4.6), std("#b3121f"), 4, 0.06, 6.4));
    const cone = new THREE.ConeGeometry(2.6, 30, 28, 1, true).translate(0, -15, 0).rotateX(Math.PI);
    const cm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { a: { value: 0 } }, vertexShader: "varying float h; void main(){ h = position.y/30.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying float h; uniform float a; void main(){ gl_FragColor = vec4(1.,.16,.2, a*.5*pow(1.-h,2.)); }" });
    const sweeps = [-4, 0, 4].map((x, i) => { const c = new THREE.Mesh(cone, cm); c.position.set(x, 6.7, -1.5 + (i % 2)); g.add(c); return c; });
    nightly.push((n, t) => { cm.uniforms.a.value = Math.max(0, n - 0.6) * 2.2; sweeps.forEach((c, i) => c.rotation.set(Math.sin(t * 0.5 + i * 2) * 0.42, 0, Math.cos(t * 0.37 + i * 1.7) * 0.5)); });
    halo(g, "#ff2030", 34, 0, 4, 4, 0.5);
    for (let i = 0; i < 26; i++) folk.push([2.2 - (i % 13) * 0.8, 5.4 + Math.floor(i / 13) * 0.9 + rnd() * 0.25, 0, ""]);
    folk.push([2.5, 5, 0, "#101014"], [5.5, 5, 0, "#101014"]);
  }

  { // MOST: a harvest tent with the mask from the client's own identity
    const g = at("most"); plaza(g, "#7a1738");
    const A = std("#c12147", { roughness: 0.8, side: THREE.DoubleSide }), W = std("#ffe9e4", { roughness: 0.85, side: THREE.DoubleSide });
    const seg = 16, prof = (y: number) => 6.6 * Math.pow(1 - y, 1.5) + 0.12;
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2, da = (Math.PI * 2) / seg, pts = Array.from({ length: 13 }, (_, k) => new THREE.Vector2(prof(k / 12), 3 + (k / 12) * 6.2));
      pts.unshift(new THREE.Vector2(6.62, 0));
      g.add(mesh(new THREE.LatheGeometry(pts, 3, a0, da), i % 2 ? A : W, 0, 0, 0));
    }
    const drr = lit(std("#ffcf6a", { emissive: "#ffb43a" }), 0.4, 2.6), door = new THREE.Shape(); door.moveTo(-1.3, 0); door.quadraticCurveTo(-1.1, 2.4, 0, 2.7); door.quadraticCurveTo(1.1, 2.4, 1.3, 0);
    const dm = mesh(new THREE.ShapeGeometry(door, 12), drr, 4.72, 0.05, 4.72); dm.rotation.y = Math.PI / 4; g.add(dm);
    g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 3, 6), std("#ffe9e4"), 0, 10.4, 0)); const fl = mesh(new THREE.PlaneGeometry(2.2, 1.1), A, 1.15, 11.3, 0); g.add(fl);
    const mk = pic("/work/most/mascot.webp"), mb = mesh(new THREE.PlaneGeometry(5.6, 4.6), new THREE.MeshBasicMaterial({ map: mk, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }), 7.2, 4.4, -4.4);
    const pole = std("#2b0f1c"); const sg = new THREE.Group(); sg.add(mesh(rbox(6.8, 5.8, 0.3, 0.4), lit(std("#ffe9e4", { emissive: "#ffd9d0" }), 0.1, 0.75), 0, 4.8, 0)); mb.position.set(0, 4.8, 0.22); sg.add(mb, mesh(new THREE.CylinderGeometry(0.14, 0.14, 4, 8), pole, -2, 1.5, 0), mesh(new THREE.CylinderGeometry(0.14, 0.14, 4, 8), pole, 2, 1.5, 0)); sg.position.set(-5.4, 0, 6.6); sg.rotation.y = 0.62; g.add(sg);
    const bl = new THREE.BufferGeometry(), bp: number[] = [];
    for (let k = 0; k < 6; k++) { const a = k * 1.047 + 0.4; for (let i = 0; i <= 9; i++) { const u = i / 9; bp.push(Math.cos(a) * (0.3 + u * 9.2), 9.2 - u * 5.6 - Math.sin(u * Math.PI) * 1.1, Math.sin(a) * (0.3 + u * 9.2)); } }
    bl.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); const pm2 = new THREE.PointsMaterial({ map: glow, color: "#ffd98a", size: 1.5, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); g.add(new THREE.Points(bl, pm2)); nightly.push((n) => { pm2.opacity = 0.25 + n * 0.75; });
    halo(g, "#ff5a6e", 30, 0, 5, 2, 0.36);
    for (let i = 0; i < 22; i++) folk.push([4 + rnd() * 4.5, 4 + rnd() * 4.5 - (i % 2) * 5, 0, ""]);
  }

  { // Rebost: the corner shop and its jar
    const g = at("rebost"); plaza(g, "#b9cbd8");
    const bl = std("#2b4a66"), cr2 = std("#f4ecd9"), gl = lit(std("#ffe7b0", { emissive: "#ffd070" }), 0.15, 1.6);
    g.add(mesh(rbox(10, 4, 7, 0.4), bl, 0.8, 2, 0.6), mesh(new THREE.BoxGeometry(10.4, 0.4, 7.4), cr2, 0.8, 4.15, 0.6));
    for (let i = 0; i < 9; i++) { const a = mesh(new THREE.BoxGeometry(1.12, 0.12, 1.9), i % 2 ? cr2 : std("#e2ab3a"), -3.7 + i * 1.12, 2.95, 4.7); a.rotation.x = 0.5; g.add(a); }
    g.add(mesh(new THREE.PlaneGeometry(6.4, 2), gl, -0.3, 1.45, 4.16), mesh(new THREE.PlaneGeometry(1.6, 2.5), gl, 4.4, 1.35, 4.16));
    [["#d9463a", -3], ["#f0a92e", -1.4], ["#6fa53c", 0.2]].forEach(([c, x]) => { g.add(mesh(new THREE.BoxGeometry(1.4, 0.6, 1), std("#a7764a"), x as number, 0.4, 5.6)); for (let i = 0; i < 9; i++) g.add(mesh(new THREE.SphereGeometry(0.2, 8, 6), std(c as string), (x as number) - 0.45 + (i % 3) * 0.45, 0.78, 5.3 + Math.floor(i / 3) * 0.3)); });
    const pr = [[0, 0], [2.6, 0], [3.1, 0.4], [3.15, 5], [2.9, 5.7], [2.05, 6.3], [2.05, 6.9]].map(([x, y]) => new THREE.Vector2(x, y));
    const jar = new THREE.Group(), glass = new THREE.MeshPhysicalMaterial({ color: "#dff1ff", roughness: 0.05, transparent: true, opacity: 0.17, envMap: env, envMapIntensity: 1.6, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    const gj = mesh(new THREE.LatheGeometry(pr, 48), glass); gj.castShadow = false; gj.renderOrder = 2;
    const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.5, 0.13, 20), std("#f5a51a", { metalness: 0.55, roughness: 0.3, envMap: env, envMapIntensity: 1.3 }), 170);
    for (let i = 0; i < 170; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 2.45, y = 0.25 + (i / 170) * 3.1 + Math.sin(a) * 0.25 * (i / 170); Q.setFromEuler(new THREE.Euler((rnd() - 0.5) * 1.4, rnd() * 6, (rnd() - 0.5) * 1.4)); coins.setMatrixAt(i, M.compose(V.set(Math.cos(a) * r, y, Math.sin(a) * r), Q, S.setScalar(1))); }
    coins.castShadow = true;
    jar.add(coins, gj, mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.15, 40), std("#e9b23c", { metalness: 0.5, roughness: 0.32, envMap: env }), 0, 7.35, 0)); jar.position.set(0.8, 4.35, 0.6); jar.scale.setScalar(0.98); g.add(jar);
    folk.push([1.8, 6.4, 0, ""], [3, 6.8, 0, ""], [-5, 6.6, 0, ""], [7.6, 3.4, 0, ""]);
  }

  { // Batty: the record shop, and the bat itself, one cube per pixel
    const g = at("batty"); plaza(g, "#cdbcf6");
    const li = std("#b5f23d", { roughness: 0.6 }), vi = std("#3a2a72"), gl = lit(std("#efe6ff", { emissive: "#c9a8ff" }), 0.2, 1.9);
    g.add(mesh(rbox(11, 4.4, 7, 0.5), li, 0.6, 2.2, 0.2), mesh(rbox(11.5, 0.5, 7.5, 0.2), vi, 0.6, 4.55, 0.2));
    [-3.2, 0.6, 4.4].forEach((x, i) => { g.add(mesh(rbox(2.9, 2.4, 0.2, 0.4), i === 1 ? vi : gl, x, 1.75, 3.72)); });
    [-3.2, 4.4].forEach((x) => { const v = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 32).rotateX(Math.PI / 2), std("#17131f", { roughness: 0.3, envMap: env }), x, 1.75, 3.9); g.add(v, mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.14, 24).rotateX(Math.PI / 2), li, x, 1.75, 3.92)); });
    const px: [number, number, string][] = []; bat.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px.push([x, y, c])));
    const u = 0.35, vox = new THREE.InstancedMesh(new THREE.BoxGeometry(u * 0.98, u * 0.98, u * 2.4), std("#ffffff", { roughness: 0.55 }), px.length);
    px.forEach(([x, y, c], i) => { const d = "GHF".includes(c) ? 0.22 : c === "A" ? -0.1 : 0; vox.setMatrixAt(i, M.makeTranslation((x - 13.5) * u, (24 - y) * u, d)); vox.setColorAt(i, col(batPalette[c])); });
    vox.castShadow = vox.receiveShadow = true; const bt = new THREE.Group(); bt.add(vox); bt.position.set(0.6, 5, 0.6); bt.rotation.y = 0.68; g.add(bt);
    nightly.push((_, t) => { bt.position.y = 5 + Math.abs(Math.sin(t * 2.1)) * 0.28; bt.rotation.z = Math.sin(t * 2.1) * 0.03; });
    halo(g, "#b79cff", 24, 0.6, 6, 3, 0.3);
    folk.push([-1, 6, 0, ""], [0.4, 6.6, 0, ""], [1.6, 5.9, 0, ""], [6.6, 5, 0, ""]);
  }

  { // Fresnel: a film set for a phone
    const g = at("fresnel"); plaza(g, "#2b2320");
    const gold = std("#e3b47a", { metalness: 0.4, roughness: 0.35, envMap: env }), dk = std("#191512", { roughness: 0.5, envMap: env, envMapIntensity: 0.5 });
    [[4.6, 0.5, 0], [3.7, 0.5, 0.5], [2.8, 0.5, 1]].forEach(([r, h, y], i) => g.add(mesh(new THREE.CylinderGeometry(r, r, h, 64), i % 2 ? gold : dk, 0, y + 0.25, 0)));
    const ph = new THREE.Group(); ph.add(mesh(rbox(3.5, 7.3, 0.42, 0.62), std("#3b322b", { metalness: 0.6, roughness: 0.3, envMap: env }))); const sc = pic("/estils/screens/batty-1.webp"), scr = new THREE.MeshBasicMaterial({ map: sc, toneMapped: false });
    const ss = new THREE.ShapeGeometry(new THREE.Shape().setFromPoints(rboxPts(3.22, 7, 0.52)), 8); const uv = ss.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, ss.attributes.position.getX(i) / 3.22 + 0.5, ss.attributes.position.getY(i) / 7 + 0.5);
    ph.add(new THREE.Mesh(ss, scr)); ph.children[1].position.z = 0.37; ph.position.set(0, 5.3, 0); g.add(ph);
    nightly.push((n, t) => { ph.rotation.y = 0.75 + Math.sin(t * 0.45) * 0.42; scr.color.setScalar(0.85 + n * 0.2); });
    ([[6.8, -4.6, 0], [-4.8, 6.6, 0]] as const).forEach(([x, z, ry], i) => {
      const l = new THREE.Group(); l.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 5, 6), dk, 0, 2.5, 0)); for (let k = 0; k < 3; k++) { const leg = mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 5), dk, Math.cos(k * 2.1) * 0.7, 0.7, Math.sin(k * 2.1) * 0.7); leg.rotation.set(Math.sin(k * 2.1) * 0.75, 0, -Math.cos(k * 2.1) * 0.75); l.add(leg); }
      const hd = new THREE.Group(); hd.add(mesh(new THREE.CylinderGeometry(1.05, 0.85, 1.9, 28).rotateX(Math.PI / 2), dk)); [0.95, 0.7, 0.45, 0.2].forEach((r) => hd.add(mesh(new THREE.TorusGeometry(r, 0.06, 8, 36), gold, 0, 0, 0.98))); hd.add(mesh(new THREE.CircleGeometry(0.98, 32), lit(std("#fff3d6", { emissive: "#ffdf9e" }), 0.9, 3), 0, 0, 0.96));
      [[0, 1.25, 0], [0, -1.25, 0], [1.25, 0, 1], [-1.25, 0, 1]].forEach(([a, b, v]) => { const f = mesh(new THREE.BoxGeometry(v ? 0.06 : 1.9, v ? 1.9 : 0.06, 1), dk, a, b, 1.35); f.rotation.set(v ? 0 : b * -0.32, v ? a * 0.32 : 0, 0); hd.add(f); });
      hd.position.y = 5.4; hd.rotation.set(-0.05, ry, 0, "YXZ"); hd.rotation.y = Math.atan2(-x, -z); hd.rotation.x = 0.05; l.add(hd); l.position.set(x, 0, z); g.add(l);
      halo(g, "#ffd48c", 13, x * 0.82, 5.4, z * 0.82, i ? 0.5 : 0.5);
    });
    const lt = new THREE.PointLight("#ffd49a", 0, 26, 1.6); lt.position.set(3, 7, 5); g.add(lt); nightly.push((n) => { lt.intensity = n * 120; });
    folk.push([7.6, 3, 0, ""], [3, 8, 0, ""], [8.4, 6.8, 0, ""]);
  }

  { // The basilica, for anyone who wasn't sure which city this is
    const g = new THREE.Group(), st = std("#d9b48c", { roughness: 0.95 });
    const tower = (r: number, h: number, x: number, z: number) => { const p = Array.from({ length: 12 }, (_, i) => new THREE.Vector2(r * Math.pow(1 - i / 12, 0.62) + 0.12, (i / 11) * h)); g.add(mesh(new THREE.LatheGeometry(p, 12), st, x, 0, z), mesh(new THREE.OctahedronGeometry(r * 0.32), std("#f4d58a", { emissive: "#f4d58a", emissiveIntensity: 0.2 }), x, h + 0.4, z)); };
    g.add(mesh(new THREE.BoxGeometry(13, 10, 9), st, 0, 5, 0), mesh(new THREE.BoxGeometry(8, 13, 5), st, 0, 6.5, 0));
    [[-5.6, 4], [-2, 4.4], [2, 4.4], [5.6, 4], [-5.6, -4], [-2, -4.4], [2, -4.4], [5.6, -4]].forEach(([x, z], i) => tower(1.5, i % 4 === 1 || i % 4 === 2 ? 25 : 21, x, z)); tower(3, 40, 0, 0); tower(2, 30, -5, 0); tower(2, 28, 4.6, 0);
    g.position.set((-2 - 1.5) * P, 0, (-6 - 1) * P); g.rotation.y = 0.4; g.scale.setScalar(1.15); scene.add(g);
  }

  /* place everyone, landmark coordinates → world */
  {
    let i = 0;
    const groups = new Map(hits.map((h) => [h.userData.slug as string, h.position]));
    const order = ["scachs", "traingenio", "picgenio", "qusap", "voice", "bitllets", "lanit", "most", "rebost", "batty", "fresnel"];
    const counts = [4, 5, 2, 16, 4, 11, 28, 22, 4, 4, 3];
    order.forEach((k, n) => { const p = groups.get(k)!; for (let j = 0; j < counts[n]; j++, i++) { const [x, z, , c] = folk[i]; someone.setMatrixAt(i, M.makeTranslation(p.x + x, 0.62, p.z + z)); head.setMatrixAt(i, M.makeTranslation(p.x + x, 1.18, p.z + z)); someone.setColorAt(i, col(c || pick(wear))); head.setColorAt(i, col(pick(skin))); } });
    for (; i < 220; i++) { const c = Math.floor(rnd() * 5) - 0, r = Math.floor(rnd() * 4), ax = rnd() > 0.5, x = (c - 1.5) * P + (ax ? (rnd() - 0.5) * 13 : 11.9), z = (r - 1) * P + (ax ? 11.9 : (rnd() - 0.5) * 13); someone.setMatrixAt(i, M.makeTranslation(x, 0.62, z)); head.setMatrixAt(i, M.makeTranslation(x, 1.18, z)); someone.setColorAt(i, col(pick(wear))); head.setColorAt(i, col(pick(skin))); }
    someone.castShadow = head.castShadow = true; scene.add(someone, head);
  }

  /* ── camera and frame ── */
  const cur = { p: 0 }, tgt = { p: 0 };
  let paused = false, raf = 0, last = 0, time = 3, W = 1, H = 1, first = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = (t: number) => (t < 0.22 ? 0 : t > 0.78 ? 1 : ((u) => u * u * u * (u * (u * 6 - 15) + 10))((t - 0.22) / 0.56));
  const target = new THREE.Vector3(), rayc = new THREE.Raycaster();
  const place = () => {
    const i = Math.min(stops.length - 2, Math.floor(cur.p)), k = ease(cur.p - i), a = stops[i], b = stops[i + 1], m = (x: number, y: number) => x + (y - x) * k;
    const phone = W < 760, hop = Math.sin(k * Math.PI) * (i === 0 ? 0 : 16);
    target.set(m(a.at[0], b.at[0]), m(a.at[1], b.at[1]), m(a.at[2], b.at[2]));
    const wide = (s: (typeof stops)[number]) => s.slug === null;
    const d = (m(a.dist, b.dist) + hop) * (phone ? m(i === 0 ? 1.25 : 1.3, wide(b) ? 2.3 : 1.3) : 1), el = THREE.MathUtils.degToRad(m(a.elev, b.elev) + hop * 0.3), az = THREE.MathUtils.degToRad(m(a.azim, b.azim));
    cam.position.set(target.x + Math.sin(az) * Math.cos(el) * d, target.y + Math.sin(el) * d, target.z + Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(target);
    const sx = m(wide(a) ? 0 : 1, wide(b) ? 0 : 1);
    cam.setViewOffset(W, H, phone ? 0 : -W * 0.19 * sx, phone ? H * m(i === 0 ? -0.1 : 0.2, wide(b) ? -0.04 : 0.2) : H * m(i === 0 ? 0.0 : 0.02, 0.02), W, H);
    const h = m(a.hour, b.hour), sk = skyAt(h), hh = h % 24, isDay = hh > 6 && hh < 20.6;
    night.value = sk.night;
    skyU.top.value.copy(sk.top); skyU.hor.value.copy(sk.hor); skyU.sun.value.copy(sk.sun).multiplyScalar(isDay ? 1 : 0.1);
    (scene.fog as THREE.Fog).color.copy(sk.hor).lerp(sk.top, 0.12);
    hillMat.forEach((x) => x.color.copy(sk.hor).lerp(sk.top, 0.35 + x.userData.k).multiplyScalar(0.92));
    sun.color.copy(sk.sun); sun.intensity = sk.i; hemi.color.copy(sk.hor).lerp(sk.top, 0.45); hemi.groundColor.copy(sk.ground); hemi.intensity = sk.hemi;
    const u = isDay ? (hh - 6) / 14.6 : 0.35, sa = Math.PI * u;
    const dir = V.set(Math.cos(sa) * 1.1, 0.34 + Math.sin(sa) * 0.95, 0.72).normalize();
    const fg = scene.fog as THREE.Fog; fg.near = Math.max(150, d * 0.95); fg.far = fg.near + 310;
    const R = THREE.MathUtils.clamp(d * 0.62, 34, 105), sc = sun.shadow.camera;
    sun.target.position.copy(target).setY(0); if (i === 0 || i === stops.length - 2) sun.target.position.lerp(new THREE.Vector3(0, 0, 0), 0.5);
    sun.position.copy(sun.target.position).addScaledVector(dir, 150);
    if (sc.right !== R) { sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 10; sc.far = 330; sc.updateProjectionMatrix(); }
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const diff = tgt.p - cur.p;
    cur.p = reduce || first ? tgt.p : Math.abs(diff) < 0.0004 ? tgt.p : cur.p + diff * (1 - Math.exp(-dt * 5));
    first = false;
    if (!paused && !reduce) { time += dt; drive(time); }
    place();
    nightly.forEach((f) => f(night.value, time));
    renderer.render(scene, cam);
    onFrame(cur.p);
  };
  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3.4e6 / (W * H))));
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
  };
  resize(); drive(time);
  const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
  document.addEventListener("visibilitychange", vis);
  raf = requestAnimationFrame(frame);

  return {
    set: (p) => { tgt.p = p; },
    pin: (k) => { const g = hits.find((h) => h.userData.slug === k)!; V.copy(g.position).setY(9).project(cam); return { x: (V.x * 0.5 + 0.5) * W, y: (-V.y * 0.5 + 0.5) * H, on: V.z < 1 }; },
    pickAt: (x, y) => { rayc.setFromCamera(new THREE.Vector2((x / W) * 2 - 1, -(y / H) * 2 + 1), cam); let o: THREE.Object3D | null = rayc.intersectObjects(hits, true)[0]?.object ?? null; while (o && !o.userData.slug) o = o.parent; return o?.userData.slug ?? null; },
    resize,
    pause: (b) => { paused = b; },
    dispose: () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); renderer.dispose(); env.dispose(); pm.dispose(); },
  };
}

function rboxPts(w: number, h: number, r: number) {
  const p: THREE.Vector2[] = [], x = w / 2 - r, y = h / 2 - r;
  [[x, y, 0], [-x, y, 1], [-x, -y, 2], [x, -y, 3]].forEach(([a, b, q]) => { for (let i = 0; i <= 8; i++) { const t = ((q + i / 8) * Math.PI) / 2; p.push(new THREE.Vector2(a + Math.cos(t) * r, b + Math.sin(t) * r)); } });
  return p;
}
