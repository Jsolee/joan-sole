import { bySlug, kit, site, type Link } from "@/content";

export type App = { k: string; name: string; icon: string; bg: string; fg: string; kind: string; line: string; did: string; role: string; stack: string; links: Link[] };

const own: Record<string, string> = Object.fromEntries(["picgenio", "qusap", "lanit", "most", "fresnel"].map((k) => [k, `/phone/icons/${k}.webp`]));
// The colour fills the whole screen here, so the near-black brands get their second colour.
const tint: Record<string, [string, string]> = { scachs: ["#6d3df5", "#ffffff"], fresnel: ["#e3b47a", "#1d1408"], voice: ["#2fb765", "#04170c"], qusap: ["#7fdc9f", "#04170c"], lanit: ["#d90812", "#ffffff"], rebost: ["#24506f", "#ffd978"] };

export const fromSlug = (k: string): App => {
  const p = bySlug[k], [bg, fg] = tint[k] ?? [p.colors.bg, p.colors.fg];
  return { k, name: p.short ?? p.name, icon: own[k] ?? p.icon ?? "", bg, fg, kind: p.kind, line: p.line, did: p.did, role: p.roleShort, stack: p.stack.join(", "), links: p.links };
};

// Joan's order: bitllets, Scachs, Traingenio, Picgenio, QusAP, then the client sites and Fresnel, then the rest.
export const grid = ["bitllets", "scachs", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel", "batty", "rebost"].map(fromSlug);
export const voice = fromSlug("voice");
export const kitApp: App = { k: "kit", name: "jsolee-kit", icon: "", bg: "#dcff4f", fg: "#141a00", kind: "Open-source kit for Claude Code", line: "My holy grail for building with AI. It makes the picture first, looks at it twice and throws away anything that could belong to someone else.", did: "These five pages were built with it, and so was this one.", role: "Author", stack: "Claude Code, skills, mods", links: [{ label: "GitHub", href: kit.repo }] };
export const chat: App = { k: "chat", name: "Messages", icon: "", bg: "#9ccbff", fg: "#0a1f4d", kind: "Ask me anything on the list", line: "The short version of an interview. Pick a question and I’ll answer it.", did: "If you’d rather talk to the real one, my email is open and I answer it myself.", role: "Joan", stack: "", links: [{ label: "Write to me", href: `mailto:${site.email}` }] };
export const all = [...grid, kitApp, voice, chat];

export const sites = ["bitllets", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel"];
