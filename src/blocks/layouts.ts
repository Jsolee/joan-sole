// Where every block goes in each scene. Pure data, no three.js, so the server can read it too.
import data from "./data.json" with { type: "json" };

type RGB = [number, number, number];
/** x, y, z, scale, then linear r, g, b. Scale 0 hides a block. */
type Block = [number, number, number, number, number, number, number];
type Layout = (i: number) => Block;

export const N = data.d.length;
export const STRIDE = 7;
export const day = data.d;
export const start = data.t0;
export const names = data.names;
/** Same order as `names`. "Other" has no page and is never named. */
export const slugs = ["bitllets", "scachs", "traingenio", "picgenio", "qusap", "lanit", "fresnel", "batty", "rebost", "wealdmark", "voice", "kit"];
export const project = Array.from({ length: N }, (_, i) => data.c.charCodeAt(i * 2) - 48);
export const withAI = Array.from({ length: N }, (_, i) => data.c[i * 2 + 1] === "1");
export const dateOf = (d: number) => { const t = new Date(`${start}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + d); return t; };

export function stats(slug: string) {
  const k = slugs.indexOf(slug), mine = k < 0 ? [] : day.map((_, i) => i).filter((i) => project[i] === k);
  return mine.length ? { n: mine.length, ai: mine.filter((i) => withAI[i]).length, from: dateOf(day[mine[0]]), to: dateOf(day[mine.at(-1)!]) } : null;
}

export const rand = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
export const lin = (hex: string): RGB => [1, 3, 5].map((o) => { const c = parseInt(hex.slice(o, o + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }) as RGB;
const at = (x: number, y: number, z: number, c: RGB, i: number, vary = 0.09): Block => { const m = 1 - vary + rand(i, 3) * 2 * vary; return [x, y, z, 1, c[0] * m, c[1] * m, c[2] * m]; };
const hidden: Block = [0, 0.5, 0, 0, 0, 0, 0];

const GREEN = lin("#1fb65a"), MINT = lin("#57d487"), INK = lin("#23282a");

/* ── the calendar: one column per week, one row per weekday ──────── */
const weekOf = (d: number) => Math.floor((d + 5) / 7), weeks = [...new Set(day.map(weekOf))].sort((a, b) => a - b);
const col = new Map<number, number>();
{
  // Empty weeks are skipped until 2026, when the work turns daily.
  const daily = weekOf(day.find((d) => d > 580)!);
  weeks.filter((w) => w < daily).forEach((w, c) => col.set(w, c));
  for (let w = daily, c = col.size; w <= weeks.at(-1)!; w++, c++) col.set(w, c);
}
const cols = Math.max(...col.values()) + 1, count = new Map<number, number>();
const calendar = day.map((d) => {
  const n = count.get(d) ?? 0;
  count.set(d, n + 1);
  return [(col.get(weekOf(d))! - cols / 2) * 2.55 + (n % 2), 0.5 + (n >> 2), (((d + 5) % 7) - 3) * 2.55 + ((n >> 1) % 2)] as const;
});
const days: Layout = (i) => at(...calendar[i], withAI[i] ? GREEN : INK, i);

/** The same calendar with one project lit. */
export const mine = (slug: string, on: string, off: string): Layout => { const k = slugs.indexOf(slug), a = lin(on), b = lin(off); return (i) => at(...calendar[i], project[i] === k ? a : b, i, 0.06); };
/** A camera that frames the weeks a project was worked on. */
export const calendarView = (slug: string) => {
  const k = slugs.indexOf(slug), xs = calendar.filter((_, i) => project[i] === k).map((c) => c[0]), a = Math.min(...xs), b = Math.max(...xs), x = (a + b) / 2, d = Math.min(230, Math.max(140, (b - a) * 2.4));
  return { view: { az: -38, el: 24, d, x, y: 4, ox: d > 200 ? 0.07 : 0.16, oy: 0.2 }, m: { d: d * 1.8, az: -52, el: 30, ox: 0.04, oy: -0.2 } };
};

/* ── with AI and alone, as two cubes ─────────────────────────────── */
const split: Layout = (() => {
  let a = 0, b = 0;
  const nth = withAI.map((ai) => (ai ? a++ : b++));
  return (i) => { const ai = withAI[i], n = nth[i], s = ai ? 14 : 8; return at((n % s) + (ai ? -9 : 11), Math.floor(n / (s * s)) + 0.5, (Math.floor(n / s) % s) - (ai ? 7 : -1), ai ? GREEN : INK, i); };
})();

/* ── how I work: four storeys, dark for me and green for the agents ─ */
const storey = [INK, GREEN, MINT, INK];
const tower = (built: number): Layout => (i) => {
  const j = Math.floor(i / 768), n = i % 768;
  if (j > 3) return hidden;
  const b = at((n % 16) - 7.5, j * 3 + Math.floor(n / 256) + 0.5, (Math.floor(n / 16) % 16) - 7.5, storey[j], i);
  if (j > built) { b[1] += 34; b[3] = 0; }
  return b;
};

/* ── bitllets.cat: a QR code that scans ──────────────────────────── */
const qr: Layout = (i) => {
  const s = 57, x = i % s, z = Math.floor(i / s);
  if (z >= s) return hidden;
  const cell = (v: number) => Math.floor((v - 3.5) / 2), on = data.qr[cell(z)]?.[cell(x)] === "1";
  return at(x - 28, on ? 1.5 : 0.5, z - 28, on ? lin("#0b0f0c") : lin("#eafde7"), i, 0.03);
};

/* ── Scachs: a board mid-game ────────────────────────────────────── */
const chess: Layout = (() => {
  const q = 6, blocks: [number, number, number, RGB][] = [];
  for (let z = 0; z < 48; z++) for (let x = 0; x < 48; x++) blocks.push([x - 23.5, 0.5, z - 23.5, lin((Math.floor(x / q) + Math.floor(z / q)) % 2 ? "#2a2147" : "#8d7cd0")]);
  const box = (w: number, h: number, y0 = 0) => { const a: number[][] = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let z = 0; z < w; z++) a.push([x - (w - 1) / 2, y + y0, z - (w - 1) / 2]); return a; };
  // The knight is a profile, two blocks thick, so it reads as a horse from the side.
  const horse = ["..1.", ".111", "1111", ".111", "..11"].flatMap((row, r) => [...row].flatMap((c, f) => (c === "1" ? [[f - 1.5, 6 - r, -0.5], [f - 1.5, 6 - r, 0.5]] : [])));
  const shape: Record<string, number[][]> = {
    p: [...box(2, 2), ...box(1, 1, 2)],
    r: [...box(4, 3), ...[-1.5, 1.5].flatMap((x) => [-1.5, 1.5].map((z) => [x, 3, z]))],
    n: [...box(4, 2), ...horse],
    b: [...box(3, 2), ...box(2, 3, 2), ...box(1, 2, 5)],
    q: [...box(4, 2), ...box(3, 3, 2), ...box(2, 2, 5)],
    k: [...box(4, 2), ...box(3, 4, 2), ...box(1, 3, 6), [-1, 7, 0], [1, 7, 0]],
  };
  const light = lin("#efeaff"), dark = lin("#5b47a8");
  ["r...k..r", "pppb.ppp", "..n.q...", "...pp...", "..B.P...", "..N..N..", "PPPP.PPP", "R..Q.RK."].forEach((row, r) => [...row].forEach((p, f) => {
    for (const [x, y, z] of shape[p.toLowerCase()] ?? []) blocks.push([(f - 3.5) * q + x, 1.5 + y, (r - 3.5) * q + z, p === p.toUpperCase() ? light : dark]);
  }));
  return (i) => (blocks[i] ? at(...blocks[i], i, 0.05) : hidden);
})();

/* ── Traingenio: the manual, the lesson it becomes, and the app ──── */
const SW = 62, SH = 35, PW = 24, PH = 34, AW = 12, AH = 23;
/** For the lesson's progress bar: how far along each of its blocks is. */
export const along = new Float32Array(N).fill(-1);
for (let i = 0; i < SW * SH; i++) { const x = i % SW, y = Math.floor(i / SW); if (y > 2 && y < 5 && x > 3 && x < SW - 4) along[i] = (x - 4) / (SW - 8); }
export const PLAYED = lin("#5dd62c"), TOPLAY = lin("#35502b");
const course: Layout = (i) => {
  const screen = SW * SH, page = PW * PH;
  if (i < screen) {
    const x = i % SW, y = Math.floor(i / SW), u = x - 15, on = (c: string, z: number) => at(x - 25, y + 1.5, -9 + z, lin(c), i, 0.05);
    if (along[i] >= 0) return on("#35502b", 0.4);
    if (u * u + (y - 22) ** 2 < 30) return on(y > 24 || (y > 21 && Math.abs(u) > 3.6) ? "#3b2416" : "#eab98f", 1);
    if (y > 7 && (u / 11.5) ** 2 + ((y - 7) / 10) ** 2 < 1) return on(Math.abs(u) < 2.2 && y > 13 ? "#eab98f" : "#f4f7f2", 0.7);
    if (x > 29 && ((y > 26 && y < 30 && x < 57) || (y > 22 && y < 26 && x < 48))) return on("#5dd62c", 0.7);
    if (x > 29 && ((y === 18 && x < 55) || (y === 15 && x < 52) || (y === 12 && x < 44))) return on("#a9c79b", 0.3);
    return on("#10200c", 0);
  }
  if (i < screen + page) {
    const n = i - screen, x = n % PW, z = Math.floor(n / PW), text = x > 2 && x < PW - 3;
    const mark = text && z > 3 && z < 7 && x < 15 ? "#2c6b12" : text && z > 9 && z % 3 === 0 && z < 31 && x < 12 + rand(z, 5) * 10 ? "#6d7a68" : "#fbfdf8";
    return at(x - 36, mark === "#fbfdf8" ? 0.5 : 0.8, z + 4, lin(mark), i, 0.02);
  }
  const n = i - screen - page, x = n % AW, y = Math.floor(n / AW);
  if (y >= AH) return hidden;
  const edge = x < 1 || y < 1 || x > AW - 2 || y > AH - 2, bar = [4, 6, 9, 7, 11][Math.floor((x - 1) / 2)];
  return at(x + 21, y + 0.5, 13, lin(edge ? "#10200c" : y > 17 ? "#5dd62c" : y > 2 && y < 3 + bar ? "#2f8f12" : "#f4f7f2"), i, 0.03);
};

/* ── Picgenio: the photo on the table, then the campaign on a wall ─ */
const PIC = 57, picture = (pic: number, height: (sat: number, light: number) => number) => {
  const cells = Array.from({ length: PIC * PIC }, (_, i) => data.pic[pic].slice(i * 6, i * 6 + 6));
  const raw = cells.map((hex) => { const c = [0, 2, 4].map((j) => parseInt(hex.slice(j, j + 2), 16) / 255); return height(Math.max(...c) - Math.min(...c), 0.3 * c[0] + 0.6 * c[1] + 0.1 * c[2]); });
  // Softened, so the edges of the relief don't fray.
  const near = (i: number) => { let sum = 0, n = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const x = (i % PIC) + u, y = Math.floor(i / PIC) + v; if (x >= 0 && y >= 0 && x < PIC && y < PIC) { sum += raw[y * PIC + x]; n++; } } return sum / n; };
  return cells.map((hex, i) => ({ c: lin("#" + hex), h: near(i) }));
};
const chair = picture(0, (sat) => sat * 5.5), advert = picture(1, (sat, light) => sat * 2 + light);
const photo: Layout = (i) => (chair[i] ? [(i % PIC) - 28, 0.5 + chair[i].h, Math.floor(i / PIC) - 28, 1, ...chair[i].c] : hidden);
const campaign: Layout = (i) => {
  const n = i - PIC * PIC;
  if (n >= 0) return at((n < 12 ? -17 : 16) + (n % 2), Math.floor((n % 12) / 2) + 0.5, 0, lin("#8a6b55"), i, 0.05);
  return [(i % PIC) - 28, 62.5 - Math.floor(i / PIC), advert[i].h, 1, ...advert[i].c];
};

/* ── QusAP: one tower per student, none the same height by design ── */
const students: Layout = (() => {
  const paint = ["#2f9e62", "#7fd3a3", "#0e5c36", "#f3c84b", "#f6f7f2"].map(lin), blocks: [number, number, number, RGB][] = [];
  for (let k = 0; k < 132; k++) for (let y = 0; y < 2 + Math.floor(rand(k, 9) * 9); y++) for (let a = 0; a < 4; a++) blocks.push([((k % 12) - 5.5) * 3.6 + (a % 2), y + 0.5, (Math.floor(k / 12) - 5) * 3.6 + (a >> 1), paint[Math.floor(rand(k, 4) * 5)]]);
  return (i) => (blocks[i] ? at(...blocks[i], i, 0.04) : hidden);
})();

/* ── La Nit: room for 1,000, one column each ─────────────────────── */
export const LIT = lin("#ffe9e4");
export const onFloor = (i: number) => { const k = Math.floor(i / 3); return [k % 40, Math.floor(k / 40)]; };
const floor: Layout = (i) => { const [x, z] = onFloor(i); return z >= 25 ? hidden : at((x - 19.5) * 1.5, (i % 3) + 0.5, (z - 12) * 1.5, lin("#3a0307"), i, 0.12); };

/* ── the last block is still free ────────────────────────────────── */
const next: Layout = (i) => { const w = 18, last = i === N - 1; return at((i % w) - 8.5, Math.floor(i / (w * w)) + (last ? 3.2 : 0.5), (Math.floor(i / w) % w) - 8.5, last ? lin("#2b46ff") : GREEN, i, last ? 0 : 0.1); };

/* ── 404 ─────────────────────────────────────────────────────────── */
const lost: Layout = (() => {
  const glyph = [["1..1.", "1..1.", "1..1.", "11111", "...1.", "...1.", "...1."], ["11111", "1...1", "1...1", "1...1", "1...1", "1...1", "11111"]], blocks: [number, number, number, RGB][] = [];
  [0, 1, 0].forEach((g, k) => glyph[g].forEach((row, r) => [...row].forEach((c, f) => {
    if (c === "1") for (let a = 0; a < 64; a++) blocks.push([(k - 1) * 24 + (f - 2) * 4 + (a % 4) - 1.5, (6 - r) * 4 + (Math.floor(a / 4) % 4) + 0.5, Math.floor(a / 16) - 1.5, g ? INK : GREEN]);
  })));
  return (i) => (blocks[i] ? at(...blocks[i], i) : hidden);
})();

export const layouts: Record<string, Layout> = { days, split, decide: tower(0), write: tower(1), test: tower(2), review: tower(3), qr, chess, course, photo, campaign, students, floor, next, lost };

export const bake = (layout: Layout) => { const a = new Float32Array(N * STRIDE); for (let i = 0; i < N; i++) a.set(layout(i), i * STRIDE); return a; };
