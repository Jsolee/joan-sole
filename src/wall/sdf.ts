// Felzenszwalb's exact distance transform, twice: a signed distance in px from an antialiased canvas.
function pass(f: Float64Array, d: Float64Array, v: Uint16Array, z: Float64Array, n: number) {
  v[0] = 0; z[0] = -1e20; z[1] = 1e20;
  for (let q = 1, k = 0, s = 0; q < n; q++) {
    do { const r = v[k]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
  }
  for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; d[q] = f[r] + (q - r) * (q - r); }
}

function edt(g: Float64Array, w: number, h: number) {
  const m = Math.max(w, h), f = new Float64Array(m), d = new Float64Array(m), v = new Uint16Array(m), z = new Float64Array(m + 1);
  for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = g[y * w + x]; pass(f, d, v, z, h); for (let y = 0; y < h; y++) g[y * w + x] = d[y]; }
  for (let y = 0; y < h; y++) { const o = y * w; for (let x = 0; x < w; x++) f[x] = g[o + x]; pass(f, d, v, z, w); for (let x = 0; x < w; x++) g[o + x] = d[x]; }
}

export function sdf(cv: HTMLCanvasElement) {
  const w = cv.width, h = cv.height, a = cv.getContext("2d")!.getImageData(0, 0, w, h).data, n = w * h;
  const out = new Float64Array(n), inn = new Float64Array(n), r = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    const c = a[k * 4 + 3] / 255;
    out[k] = c >= 1 ? 0 : c <= 0 ? 1e20 : Math.max(0, 0.5 - c) ** 2;
    inn[k] = c >= 1 ? 1e20 : c <= 0 ? 0 : Math.max(0, c - 0.5) ** 2;
  }
  edt(out, w, h); edt(inn, w, h);
  for (let k = 0; k < n; k++) r[k] = Math.sqrt(out[k]) - Math.sqrt(inn[k]);
  return r;
}

// A tile of trowelled plaster: slope in rg, tone in b.
export function plaster(n = 512) {
  const h = new Float32Array(n * n), o = new Uint8Array(n * n * 4);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, ease = (t: number) => t * t * (3 - 2 * t);
  for (const [c, amp] of [[4, 1], [8, 0.6], [16, 0.35], [32, 0.2], [64, 0.12], [128, 0.09]]) {
    const g = Array.from({ length: c * c }, rnd), s = n / c;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = (x / s) | 0, j = (y / s) | 0, a = ease(x / s - i), b = ease(y / s - j), G = (p: number, q: number) => g[(q % c) * c + (p % c)];
      h[y * n + x] += amp * ((G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b);
    }
  }
  const H = (x: number, y: number) => h[((y + n) % n) * n + ((x + n) % n)], slope = (d: number) => 128 + Math.max(-1, Math.min(1, d * 5)) * 127;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = (y * n + x) * 4;
    o[k] = slope(H(x - 1, y) - H(x + 1, y)); o[k + 1] = slope(H(x, y - 1) - H(x, y + 1)); o[k + 2] = Math.max(0, Math.min(255, (h[y * n + x] - 0.4) * 140)); o[k + 3] = 255;
  }
  return o;
}
