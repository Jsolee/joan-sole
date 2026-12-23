// One evening to the next. Hours run past 24 so the clock only ever goes forward.
export type Stop = { slug: string | null; hour: number; at: [number, number, number]; dist: number; elev: number; azim: number; look?: string };

const P = 26;
const b = (c: number, r: number, y = 2): [number, number, number] => [(c - 1.5) * P, y, (r - 1) * P];

export const blocks: Record<string, [number, number]> = {
  traingenio: [0, 0],
  picgenio: [1, 0],
  qusap: [2, 0],
  voice: [3, 0],
  scachs: [0, 1],
  home: [1, 1],
  bitllets: [2, 1],
  lanit: [3, 1],
  rebost: [0, 2],
  batty: [1, 2],
  fresnel: [2, 2],
  most: [3, 2],
};

export const stops: Stop[] = [
  { slug: null, hour: 19.75, at: [1, 20, -26], dist: 138, elev: 12, azim: 34 },
  { slug: "bitllets", hour: 21.5, at: b(2, 1, 3.4), dist: 58, elev: 30, azim: 42 },
  { slug: "lanit", hour: 23.5, at: b(3, 1, 4), dist: 62, elev: 27, azim: 52 },
  { slug: "most", hour: 26, at: b(3, 2, 4), dist: 62, elev: 28, azim: 40 },
  { slug: "scachs", hour: 31.4, at: b(0, 1, 1.6), dist: 56, elev: 33, azim: 48 },
  { slug: "traingenio", hour: 34, at: b(0, 0, 6.5), dist: 74, elev: 26, azim: 40 },
  { slug: "picgenio", hour: 36, at: b(1, 0, 3), dist: 56, elev: 30, azim: 50 },
  { slug: "voice", hour: 37.5, at: b(3, 0, 3), dist: 62, elev: 31, azim: 40 },
  { slug: "qusap", hour: 39, at: b(2, 0, 6), dist: 66, elev: 25, azim: 46 },
  { slug: "rebost", hour: 41, at: b(0, 2, 5), dist: 62, elev: 26, azim: 44 },
  { slug: "batty", hour: 42.2, at: b(1, 2, 6.5), dist: 66, elev: 22, azim: 40 },
  { slug: "fresnel", hour: 43.4, at: b(2, 2, 4), dist: 60, elev: 26, azim: 46 },
  { slug: null, hour: 43.6, at: [0, 0, -1], dist: 205, elev: 52, azim: 42, look: "map" },
];

export const clock = (h: number) => {
  const m = Math.round((h % 24) * 60);
  return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
