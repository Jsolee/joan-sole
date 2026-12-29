"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content";
import { mount, repaint, still, wake } from "@/wall/engine";
import { hot, street, sun } from "@/walls";
import css from "./site.module.css";

const LAT = (41.39 * Math.PI) / 180, LON = 2.17;

// Barcelona's sun right now: its hour angle in degrees, 15 per hour from solar noon, and whether it is up.
// ponytail: ignores the equation of time, so it can be 16 minutes out. So can the sundials on real façades.
function solar(d: Date) {
  const angle = 15 * (d.getUTCHours() + d.getUTCMinutes() / 60 + LON / 15 - 12), H = (angle * Math.PI) / 180;
  const day = (d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5, decl = ((-23.44 * Math.PI) / 180) * Math.cos((2 * Math.PI * (day + 10)) / 365);
  return { angle, up: Math.sin(LAT) * Math.sin(decl) + Math.cos(LAT) * Math.cos(decl) * Math.cos(H) > -0.01 };
}

const step = 15, first = -75;

export default function Hero() {
  const el = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), aim = useRef<number | null>(null), api = useRef<ReturnType<typeof mount>>(null);
  const [now, setNow] = useState<{ time: string; angle: number; up: boolean } | null>(null);
  const [on, setOn] = useState<number | null>(null);
  const night = now ? !now.up : false;

  useEffect(() => {
    const force = new URLSearchParams(location.search).get("sun");
    const tick = () => {
      const d = force && force !== "night" ? new Date(`2026-06-24T${force}:00+02:00`) : new Date(), s = solar(d);
      setNow({ time: d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }), ...s, up: force === "night" ? false : s.up });
    };
    tick();
    const t = setInterval(tick, 20000);
    return () => clearInterval(t);
  }, []);

  const angle = now?.angle, ready = now !== null;
  useEffect(() => {
    if (!ready) return;
    const root = el.current!, marks = root.querySelectorAll<HTMLElement>("[data-hour]"), ptr = { x: 0, y: 0, on: false };
    const m = mount(root, cv.current!, { wall: night ? "#3340c4" : sun, letter: sun, accent: hot }, {
      night,
      onBake: (W) => { root.style.setProperty("--gx", `${W.tip[0]}px`); root.style.setProperty("--gy", `${W.tip[1]}px`); },
      steer: (W) => {
        if (!W.ha) return null;
        const cap = (x: number, y: number, a: number, b: number): [number, number] => { const l = Math.hypot(x, y) || 1, k = Math.min(b, Math.max(a, l)) / l; return [x * k, y * k]; };
        const r = root.getBoundingClientRect();
        const mark = (i: number): [number, number] => { const b = marks[i].getBoundingClientRect(), x = Math.min(b.right, Math.max(b.left, r.left + W.tip[0])); return [x - r.left - W.tip[0], b.top + 24 - r.top - W.tip[1]]; };
        if (aim.current !== null) { const [x, y] = mark(aim.current); return cap(x / W.ha, y / W.ha, 0.4, 2.6); }
        if (ptr.on && !still()) return cap((ptr.x - W.tip[0]) / W.ha, (ptr.y - W.tip[1]) / W.ha, 0.3, 2.1);
        // Between two marks, the shadow falls between them, like on any wall that doesn't face due south.
        const h = Math.min(10, Math.max(0, ((angle ?? 0) - first) / step)), i = Math.min(9, Math.floor(h)), [ax, ay] = mark(i), [bx, by] = mark(i + 1), f = h - i;
        return cap((ax + (bx - ax) * f) / W.ha, (ay + (by - ay) * f) / W.ha, 0.4, 2.2);
      },
    });
    api.current = m;
    const move = (e: PointerEvent) => { if (e.pointerType === "touch") return; const r = root.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; };
    const out = () => { ptr.on = false; wake(); };
    root.addEventListener("pointermove", move); root.addEventListener("pointerleave", out);
    return () => { root.removeEventListener("pointermove", move); root.removeEventListener("pointerleave", out); m?.stop(); };
  }, [night, angle, ready]);

  const point = (i: number | null) => {
    aim.current = i; setOn(i);
    if (api.current && !night) repaint(api.current.wall, i === null ? sun : street[i].wall); else wake();
  };
  const hour = now && now.up ? Math.min(10, Math.max(0, Math.round((now.angle - first) / step))) : -1;

  return (
    <header ref={el} className={css.hero} data-wall={night ? "night" : ""} style={{ background: sun, ["--face" as string]: sun }}>
      <canvas ref={cv} aria-hidden />
      <nav aria-label="Site">
        <a href="#work">Work</a><a href="#kit">jsolee-kit</a><a href="#how">How I work</a><a href={site.cv}>CV</a><a href={`mailto:${site.email}`}>Write to me</a>
      </nav>
      <h1 translate="no" data-relief data-gnomon aria-label="Joan Solé">Joan<br />Solé</h1>
      <p className={css.who}>Fullstack developer in Barcelona. I build AI products at TheEtailers, co‑founded a ticketing company and have five apps on the App Store.</p>
      <i data-reach aria-hidden /><i data-lamp aria-hidden />
      <ul className={css.dial} aria-label="Projects" onPointerLeave={() => point(null)}>
        {street.map((p, i) => (
          <li key={p.slug} data-on={(on ?? hour) === i || undefined} style={{ ["--t" as string]: (i - 5) / 5 }}>
            <Link href={`/work/${p.slug}`} data-hour onPointerEnter={(e) => e.pointerType !== "touch" && point(i)} onFocus={() => point(i)} onBlur={() => point(null)}><b translate="no">{p.label}</b></Link>
          </li>
        ))}
      </ul>
      <p className={css.clock}>{on !== null ? <><b translate="no">{street[on].name}.</b> {street[on].kind}.</> : !now ? "The accent on my name is a sundial." : night ? <>It’s <time>{now.time}</time> in Barcelona and the sun is down, so here’s a lamp.</> : <>It’s <time>{now.time}</time> in Barcelona. The accent on my name is a sundial.</>}</p>
    </header>
  );
}
