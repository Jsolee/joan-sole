import { bySlug } from "@/content";

// The order is the day: one project an hour on the dial, from seven in the morning to five in the afternoon.
// em: how wide the name sets in Boldonse, so each one can fill its wall.
const paintwork: Record<string, { wall: string; letter: string; em: number }> = {
  bitllets: { wall: "#8fec86", letter: "#1f3bff", em: 6.58 },
  scachs: { wall: "#b7a0ff", letter: "#4316c9", em: 4.42 },
  traingenio: { wall: "#55d32b", letter: "#0b4a12", em: 6.22 },
  picgenio: { wall: "#ff6d4d", letter: "#5b0a2e", em: 5.43 },
  qusap: { wall: "#4fd1a5", letter: "#0a3f7a", em: 4.02 },
  lanit: { wall: "#ff5148", letter: "#fff6ec", em: 3.16 },
  most: { wall: "#ff8fb3", letter: "#b3123c", em: 3.56 },
  fresnel: { wall: "#f2bb74", letter: "#0d5a63", em: 4.46 },
  batty: { wall: "#b9ee4a", letter: "#6a1fd0", em: 3.12 },
  rebost: { wall: "#7cb8ee", letter: "#143a8c", em: 4.35 },
  voice: { wall: "#e9ecf1", letter: "#13803f", em: 7.39 },
};

export const street = Object.keys(paintwork).map((k) => ({ ...bySlug[k], ...paintwork[k], label: bySlug[k].short ?? bySlug[k].name }));
export const wallOf = (slug: string) => street.find((s) => s.slug === slug)!;
export const sun = "#ffc917", ink = "#23102f", hot = "#ff2f7e";
