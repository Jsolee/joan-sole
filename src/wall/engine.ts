import { plaster, sdf } from "./sdf";
import { frag, vert } from "./shader";

// Every coloured section is a wall. One WebGL scene lights them all with the same sun, and each wall keeps the result
// in its own canvas, so shadows scroll with the page instead of one frame behind it.

export type Look = { wall: string; letter: string; accent?: string; panel?: string; cool?: boolean };
type V2 = [number, number];
type V3 = [number, number, number];

const V: V2 = [0.12, 0.2], PAD = 48, SHARP = 2;
const lin = (h: string) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2) as V3;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export type Wall = {
  el: HTMLElement; cv: HTMLCanvasElement; look: Look; top: number; w: number; h: number;
  F?: WebGLTexture; P?: WebGLTexture; box: number[]; hl: number; hp: number; ha: number; inr: number;
  tip: V2; grow: number; on: boolean; res: number; full: boolean; color: V3; to: V3; night: number; reach: number; stale: boolean; onBake?: (W: Wall) => void;
};

let gl: WebGL2RenderingContext | null = null, glc: HTMLCanvasElement;
const U: Record<string, WebGLUniformLocation | null> = {};
const walls = new Set<Wall>();
const sun = { x: -2.2, y: 0.4, tx: 1, ty: 0.6 }, lamp = { x: 0, y: 0, tx: 0, ty: 0, set: false };
const ptr = { x: 0, y: 0, on: false };
let bound = false, raf = 0, last = 0, quality = 1, slow = 0, settle: ReturnType<typeof setTimeout> | undefined;
// The hero takes the sun over while it is on screen.
let steer: ((wall: Wall) => V2 | null) | null = null, steered: Wall | null = null;

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";

function start() {
  if (gl) return true;
  glc = document.createElement("canvas");
  gl = glc.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return false;
  if (devicePixelRatio < 1.5) quality = 0.7;
  const g = gl, p = g.createProgram();
  for (const [t, src] of [[g.VERTEX_SHADER, vert], [g.FRAGMENT_SHADER, frag]] as const) {
    const s = g.createShader(t)!;
    g.shaderSource(s, src); g.compileShader(s); g.attachShader(p, s);
  }
  g.bindAttribLocation(p, 0, "a"); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p)); gl = null; return false; }
  g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  for (const n of ["F", "P", "N", "B", "K", "R", "O", "W", "V", "S", "D", "HL", "HP", "HA", "IN", "NT", "PAD", "cW", "cL", "cA", "cP", "sun", "sky", "lamp"]) U[n] = g.getUniformLocation(p, n);
  g.uniform1i(U.F, 0); g.uniform1i(U.P, 1); g.uniform1i(U.N, 2); g.uniform2f(U.V, ...V); g.uniform1f(U.PAD, PAD);
  g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, 512, 512, 0, g.RGBA, g.UNSIGNED_BYTE, plaster());
  g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  // Phones take the context away from pages in the background, so the walls ask for a new one.
  glc.addEventListener("webglcontextlost", () => { gl = null; setTimeout(revive, 400); });
  if (bound) return true;
  bound = true;
  document.addEventListener("visibilitychange", revive);
  addEventListener("scroll", wake, { passive: true });
  addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; wake(); }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { ptr.on = false; wake(); });
  addEventListener("motion:change", wake);
  return true;
}

function revive() {
  if (gl || document.hidden) return;
  const ok = start();
  for (const W of walls) { W.F = W.P = undefined; W.stale = true; if (!ok) delete W.el.dataset.baked; }
  wake();
}

function upload(old: WebGLTexture | undefined, unit: number, inner: number, fmt: number, w: number, h: number, data: Float32Array) {
  const g = gl!, t = old ?? g.createTexture()!;
  g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t);
  g.texImage2D(g.TEXTURE_2D, 0, inner, w, h, 0, fmt, g.FLOAT, data);
  for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.LINEAR);
  for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE);
  return t;
}

// While a wall grows out, its panels ride on top of it.
function settleAt(W: Wall, g: number) {
  W.el.style.setProperty("--rx", `${(V[0] * W.hp * (1 - g)).toFixed(2)}px`);
  W.el.style.setProperty("--ry", `${(V[1] * W.hp * (1 - g)).toFixed(2)}px`);
}

const drawn = (e: Element) => (e as HTMLElement).checkVisibility?.() ?? true;

// Reads the section's own DOM and turns headings, silhouettes and panels into distance fields.
export function bake(W: Wall) {
  if (!gl) return;
  settleAt(W, 1);
  const r = W.el.getBoundingClientRect(), root = getComputedStyle(W.el);
  W.w = r.width; W.h = r.height; W.top = r.top + scrollY;
  const depth = parseFloat(root.getPropertyValue("--depth")) || 26, lift = parseFloat(root.getPropertyValue("--lift")) || 26;
  const arm = W.el.querySelector<HTMLElement>("[data-reach]");
  if (arm) W.reach = arm.offsetWidth / 1.35;
  const ink = [...W.el.querySelectorAll<HTMLElement>("[data-relief]")].filter(drawn);
  const at = (b: DOMRect) => [b.left - r.left + V[0] * depth, b.top - r.top + V[1] * depth] as V2;
  W.hl = ink.length ? depth : 0; W.ha = 0; W.inr = 1;
  if (ink.length) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const e of ink) { const b = e.getBoundingClientRect(), [x, y] = at(b); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + b.width); y1 = Math.max(y1, y + b.height); }
    x0 -= PAD * 2; y0 -= PAD * 2; x1 += PAD * 2; y1 += PAD * 2;
    const k = Math.min(2, Math.sqrt(520000 / ((x1 - x0) * (y1 - y0))));
    const sheet = () => { const c = document.createElement("canvas"); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k); const x = c.getContext("2d", { willReadFrequently: true })!; x.setTransform(k, 0, 0, k, -x0 * k, -y0 * k); return x; };
    const a = sheet(); let pin: CanvasRenderingContext2D | null = null;
    for (const e of ink) {
      if (e instanceof HTMLImageElement) { const b = e.getBoundingClientRect(), [x, y] = at(b); if (e.complete && e.naturalWidth) a.drawImage(e, x, y, b.width, b.height); continue; }
      if (e instanceof SVGElement) {
        const s = e as unknown as SVGSVGElement, b = e.getBoundingClientRect(), [x, y] = at(b), vb = s.viewBox.baseVal, f = b.width / vb.width;
        for (const d of s.querySelectorAll("path")) { a.save(); a.translate(x, y); a.scale(f, f); a.translate(-vb.x, -vb.y); a.fill(new Path2D(d.getAttribute("d")!), "evenodd"); a.restore(); }
        continue;
      }
      const cs = getComputedStyle(e), size = parseFloat(cs.fontSize), walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), range = document.createRange();
      a.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const up = a.measureText("x").fontBoundingBoxAscent;
      for (let t = walk.nextNode(); t; t = walk.nextNode()) for (const w of t.textContent!.matchAll(/\S+/g)) {
        range.setStart(t, w.index); range.setEnd(t, w.index + w[0].length);
        const [x, y] = at(range.getBoundingClientRect()), base = y + up;
        a.fillText(w[0], x, base);
        if (e.dataset.gnomon !== undefined && w[0].endsWith("é")) {
          // The accent leaves the letters and gets a layer, and a height, of its own.
          const m = a.measureText(w[0].slice(0, -1)).width, eTop = base - a.measureText("e").actualBoundingBoxAscent - size * 0.012;
          pin = sheet(); pin.font = a.font;
          for (const [c, op] of [[pin, "source-over"], [a, "destination-out"]] as const) { c.save(); c.beginPath(); c.rect(x + m, eTop - size * 0.62, size, size * 0.62); c.clip(); c.globalCompositeOperation = op; c.fillText(w[0], x, base); c.restore(); }
        }
      }
    }
    const s = sdf(a.canvas), q = pin && sdf(pin.canvas), n = s.length, data = new Float32Array(n * 2), cw = a.canvas.width;
    let sx = 0, sy = 0, c = 0;
    for (let i = 0; i < n; i++) { data[i * 2] = s[i] / k; data[i * 2 + 1] = q ? q[i] / k : 1e3; if (q && q[i] < 0) { sx += i % cw; sy += (i / cw) | 0; c++; W.inr = Math.max(W.inr, -q[i] / k); } }
    if (c) { W.tip = [x0 + sx / c / k, y0 + sy / c / k]; W.ha = W.reach; }
    W.box = [x0, y0, x0 + a.canvas.width / k, y0 + a.canvas.height / k];
    W.F = upload(W.F, 0, gl.RG16F, gl.RG, a.canvas.width, a.canvas.height, data);
  }
  const slabs = [...W.el.querySelectorAll<HTMLElement>("[data-panel]")].filter(drawn).map((e) => {
    const b = e.getBoundingClientRect(), hw = b.width / 2, hh = b.height / 2;
    return [b.left - r.left + hw + V[0] * lift, b.top - r.top + hh + V[1] * lift, hw, hh, Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, hw, hh)];
  });
  W.hp = slabs.length ? lift : 0;
  if (slabs.length) {
    const s = 4, w = Math.ceil(W.w / s), h = Math.ceil(W.h / s), d = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = ((i + 0.5) / w) * W.w, y = ((j + 0.5) / h) * W.h; let m = 1e3;
      for (const [cx, cy, hw, hh, rad] of slabs) { const qx = Math.abs(x - cx) - hw + rad, qy = Math.abs(y - cy) - hh + rad; m = Math.min(m, Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad); }
      d[j * w + i] = m;
    }
    W.P = upload(W.P, 1, gl.R16F, gl.RED, w, h, d);
  }
  settleAt(W, W.grow);
  W.full = false; W.stale = false;
  document.documentElement.classList.add("lit");
  W.el.dataset.baked = "";
}

function paint(W: Wall, y0: number, y1: number, res: number) {
  const g = gl!, L = W.look, sharp = Math.min(SHARP, Math.sqrt(14e6 / (W.w * W.h))), D = sharp * res;
  if (!W.cv.width || W.cv.width !== Math.round(W.w * sharp)) { W.cv.width = Math.round(W.w * sharp); W.cv.height = Math.round(W.h * sharp); y0 = 0; y1 = W.h; }
  const cx = W.cv.getContext("2d", { alpha: false })!, step = innerHeight + 240;
  for (let y = y0; y < y1; y += step) {
    const h = Math.min(step, y1 - y), pw = Math.ceil(W.w * D), ph = Math.ceil(h * D);
    if (glc.width < pw || glc.height < ph) { glc.width = Math.max(glc.width, Math.ceil(W.w * sharp)); glc.height = Math.max(glc.height, Math.ceil(step * sharp)); }
    g.viewport(0, 0, pw, ph);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, W.F ?? null); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, W.P ?? null);
    const G = W.grow, warm = clamp((Math.hypot(sun.x, sun.y) - 1.1) / 1.4, 0, 1), n = W.night;
    g.uniform2f(U.R, pw, ph); g.uniform2f(U.O, 0, y); g.uniform1f(U.D, D); g.uniform2f(U.W, W.w, W.h);
    g.uniform4f(U.B, W.box[0], W.box[1], W.box[2], W.box[3]);
    g.uniform1f(U.HL, W.hl * G); g.uniform1f(U.HP, W.hp * G); g.uniform1f(U.HA, W.ha * G); g.uniform1f(U.IN, W.inr);
    g.uniform2f(U.S, sun.x, sun.y); g.uniform1f(U.NT, n);
    g.uniform4f(U.K, lamp.x, lamp.y - W.top, 190, Math.max(440, Math.min(W.w, 1500) * 0.5));
    g.uniform3f(U.cW, ...W.color); g.uniform3f(U.cL, ...lin(L.letter)); g.uniform3f(U.cA, ...lin(L.accent ?? L.letter)); g.uniform3f(U.cP, ...lin(L.panel ?? "#ffffff"));
    g.uniform3f(U.sun, mix(0.92, 1, warm), mix(L.cool ? 0.9 : 1, 0.92, warm), mix(L.cool ? 0.76 : 0.86, 0.7, warm));
    g.uniform3f(U.sky, mix(L.cool ? 0.3 : 0.5, 0.05, n), mix(L.cool ? 0.36 : 0.27, 0.06, n), mix(0.54, 0.2, n));
    g.uniform3f(U.lamp, 1.5, 1.22, 0.92);
    g.drawArrays(g.TRIANGLES, 0, 3);
    cx.drawImage(glc, 0, glc.height - ph, pw, ph, 0, Math.round(y * sharp), Math.round(W.w * sharp), Math.round(h * sharp));
  }
}

const seen = (W: Wall, m = 0) => W.top < scrollY + innerHeight + m && W.top + W.h > scrollY - m;

function frame(now: number) {
  raf = 0;
  if (!gl) return;
  const dt = Math.min(0.12, (now - last) / 1000 || 0.016), calm = still(), page = document.documentElement.scrollHeight - innerHeight;
  if (now - last < 200) { slow = slow * 0.9 + (now - last) * 0.1; if (slow > 24) { quality = Math.max(0.35, quality * 0.85); slow = 14; } }
  last = now;
  // One day per visit: the shadows keep turning as the page goes down.
  const t = clamp(scrollY / Math.max(1, page), 0, 1), a = ((calm ? 52 : 24 + 128 * t + (ptr.on ? (ptr.x / innerWidth - 0.5) * 56 : 0)) * Math.PI) / 180;
  const l = calm ? 1.25 : 1.75 - 0.8 * Math.sin(a) + (ptr.on ? (ptr.y / innerHeight - 0.5) * 0.7 : 0);
  let to: V2 = [Math.cos(a) * l, Math.sin(a) * l];
  if (steer && steered && seen(steered)) { const s = steer(steered), m = clamp((scrollY - steered.top) / (steered.h * 0.8), 0, 1); if (s) to = [mix(s[0], to[0], m), mix(s[1], to[1], m)]; }
  [sun.tx, sun.ty] = to;
  const near = 1 - Math.exp(-dt * 5.5);
  if (calm) { sun.x = sun.tx; sun.y = sun.ty; } else { sun.x += (sun.tx - sun.x) * near; sun.y += (sun.ty - sun.y) * near; }
  let moving = Math.abs(sun.x - sun.tx) + Math.abs(sun.y - sun.ty) > 0.004;
  const dark = [...walls].find((W) => W.night > 0 && seen(W));
  if (dark) {
    const c = dark.el.querySelector<HTMLElement>("[data-lamp]")?.getBoundingClientRect();
    lamp.tx = ptr.on && !calm ? ptr.x : c ? c.left + c.width / 2 : innerWidth * 0.6; lamp.ty = (ptr.on && !calm ? ptr.y : c ? c.top + c.height / 2 : innerHeight * 0.4) + scrollY;
    if (!lamp.set || calm) { lamp.x = lamp.tx; lamp.y = lamp.ty; lamp.set = true; }
    lamp.x += (lamp.tx - lamp.x) * near; lamp.y += (lamp.ty - lamp.y) * near;
    moving ||= Math.abs(lamp.x - lamp.tx) + Math.abs(lamp.y - lamp.ty) > 0.4;
  }
  const next = [...walls].filter((W) => W.stale && seen(W, innerHeight)).sort((a, b) => Math.abs(a.top - scrollY) - Math.abs(b.top - scrollY))[0];
  if (next) { bake(next); next.onBake?.(next); moving = true; }
  for (const W of walls) {
    if (!seen(W, innerHeight * 1.2)) { if (W.cv.width) { W.cv.width = 0; W.full = false; } continue; }
    if (W.el.dataset.baked === undefined) continue;
    if (seen(W, -innerHeight * 0.18)) W.on = true;
    if (W.on && W.grow < 1) { W.grow = calm ? 1 : Math.min(1, W.grow + dt / 1.1 * (1.35 - W.grow)); if (W.grow > 0.995) W.grow = 1; settleAt(W, W.grow); moving = true; }
    for (let i = 0; i < 3; i++) { const d = W.to[i] - W.color[i]; W.color[i] = Math.abs(d) < 0.002 || calm ? W.to[i] : W.color[i] + d * (1 - Math.exp(-dt * 7)); if (W.color[i] !== W.to[i]) moving = true; }
    if (!W.full) { paint(W, 0, W.h, quality); W.full = true; }
    else if (seen(W, 80)) paint(W, clamp(scrollY - W.top - 80, 0, W.h), clamp(scrollY + innerHeight - W.top + 80, 0, W.h), quality);
  }
  clearTimeout(settle);
  if (moving) raf = requestAnimationFrame(frame);
  else if (quality < 1) settle = setTimeout(() => { for (const W of walls) if (W.full && seen(W)) paint(W, clamp(scrollY - W.top - 80, 0, W.h), clamp(scrollY + innerHeight - W.top + 80, 0, W.h), 1); }, 160);
}

export function wake() { if (!raf && gl) raf = requestAnimationFrame(frame); }

// Walls further down get ready while nothing else is happening.
const later = (f: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
let waiting = false;
function idle() {
  if (waiting) return;
  waiting = true;
  setTimeout(() => later(function go() { const W = [...walls].find((w) => w.stale); waiting = false; if (!W || !gl) return; if (!raf) { bake(W); W.onBake?.(W); } waiting = true; later(go); }), 1800);
}

export function repaint(W: Wall, color: string) { W.to = lin(color); wake(); }

export function mount(el: HTMLElement, cv: HTMLCanvasElement, look: Look, opts: { night?: boolean; steer?: (W: Wall) => V2 | null; onBake?: (W: Wall) => void } = {}) {
  if (!start()) return null;
  const W: Wall = { el, cv, look, top: 0, w: 0, h: 0, box: [0, 0, 1, 1], hl: 0, hp: 0, ha: 0, inr: 1, tip: [0, 0], grow: 0, on: false, res: 1, full: false, color: lin(look.wall), to: lin(look.wall), night: opts.night ? 1 : 0, reach: 0, stale: false, onBake: opts.onBake };
  walls.add(W);
  if (opts.steer) { steer = opts.steer; steered = W; }
  let dead = false, queued = 0;
  const redo = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(() => { if (dead) return; W.top = el.getBoundingClientRect().top + scrollY; W.stale = true; wake(); idle(); }); };
  const pics = [...el.querySelectorAll<HTMLImageElement>("img[data-relief]")];
  Promise.all([document.fonts.ready, ...pics.map((i) => i.decode().catch(() => {}))]).then(redo);
  const ro = new ResizeObserver(redo); ro.observe(el);
  // Anything above that changes height moves this wall too.
  const body = new ResizeObserver(() => { W.top = el.getBoundingClientRect().top + scrollY; wake(); }); body.observe(document.body);
  return { wall: W, redo, stop() { dead = true; ro.disconnect(); body.disconnect(); walls.delete(W); if (steered === W) { steer = null; steered = null; } if (gl) { if (W.F) gl.deleteTexture(W.F); if (W.P) gl.deleteTexture(W.P); } } };
}
