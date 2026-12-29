// One entry per scene: its two colours and its camera. Angles in degrees, d is the distance,
// ox and oy move the object across the screen as a share of it, and `m` overrides all that on a phone.
export type View = { az: number; el: number; d: number; ox: number; oy: number; x: number; y: number; sx: number; sy: number; sz: number };
export type Scene = { bg: string; ink: string; view: Partial<View>; m?: Partial<View> };

/** The sun sits behind the blocks on the left unless a scene moves it. */
export const base: View = { az: -30, el: 30, d: 180, ox: 0, oy: 0, x: 0, y: 0, sx: -66, sy: 62, sz: -40 };
const pale = { bg: "#dfe5e2", ink: "#121615" }, front = { sx: -46, sy: 56, sz: 66 };
const tower = { view: { az: -36, el: 21, d: 106, ox: 0.18, oy: -0.01, y: 6 }, m: { d: 225, ox: 0, oy: 0.22 } };

export const scenes = {
  days: { ...pale, view: { az: -31, el: 25, d: 218, ox: 0.035, oy: 0.19, y: 5 }, // On an iPhone the row has to leave by the left edge: Safari cuts the picture off above its toolbar.
    m: { az: -55, el: 32, d: 480, ox: -0.02, oy: -0.2 } },
  split: { ...pale, view: { az: -36, el: 22, d: 108, ox: 0.15, oy: 0.01, y: 6 }, m: { d: 245, ox: 0, oy: 0.2 } },
  decide: { ...pale, ...tower },
  write: { ...pale, ...tower, view: { ...tower.view, az: -44 } },
  test: { ...pale, ...tower, view: { ...tower.view, az: -52 } },
  review: { ...pale, ...tower, view: { ...tower.view, az: -60 } },
  qr: { bg: "#a7ff9c", ink: "#06120a", view: { az: 0, el: 66, d: 196, ox: -0.17, oy: 0.01 }, m: { d: 430, ox: 0, oy: 0.22, el: 76 } },
  chess: { bg: "#c9bbfa", ink: "#150f2b", view: { az: -28, el: 36, d: 188, ox: 0.165, oy: 0.01, y: 1 }, m: { d: 435, ox: 0, oy: 0.22 } },
  course: { bg: "#5dd62c", ink: "#071403", view: { az: 14, el: 18, d: 244, ox: -0.18, oy: 0.01, x: -2, y: 14, ...front }, m: { d: 580, ox: 0.01, oy: 0.22 } },
  photo: { bg: "#efece8", ink: "#140f0c", view: { az: -10, el: 60, d: 200, ox: 0.18, oy: 0.02 }, m: { d: 430, ox: 0, oy: 0.17, el: 68 } },
  campaign: { bg: "#1b120d", ink: "#f8f2ea", view: { az: -17, el: 9, d: 226, ox: 0.18, oy: 0, y: 32, ...front }, m: { d: 480, ox: 0, oy: 0.22 } },
  students: { bg: "#cfeedd", ink: "#04170c", view: { az: 30, el: 32, d: 156, ox: -0.17, oy: 0.03, y: 2 }, m: { d: 355, ox: 0, oy: 0.22 } },
  floor: { bg: "#e50914", ink: "#ffffff", view: { az: -24, el: 27, d: 176, ox: 0.17, oy: 0.02 }, m: { d: 440, ox: 0, oy: 0.24, el: 34 } },
  next: { ...pale, view: { az: -34, el: 27, d: 100, ox: 0.17, oy: 0.02, y: 5 }, m: { d: 225, ox: 0, oy: 0.21, el: 30 } },
  lost: { ...pale, view: { az: -24, el: 14, d: 190, ox: 0.02, oy: -0.1, y: 14, ...front }, m: { d: 400, ox: 0, oy: 0.1 } },
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof scenes;

export const darker = (hex: string, by = 0.16) => "#" + [1, 3, 5].map((o) => Math.round(parseInt(hex.slice(o, o + 2), 16) * (1 - by)).toString(16).padStart(2, "0")).join("");
