"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { bySlug, statements } from "@/content";

gsap.registerPlugin(ScrollTrigger);

type Floater = { mini?: string; src?: string; w: number; h: number; x: number; y: number; z: number; r: number; d: number };

// Seeded so the server and the browser place every pass in the same spot.
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const raw: { mini?: string; src?: string; w: number; h: number }[] = [
  ...["bitllets", "scachs", "traingenio", "picgenio", "lanit", "batty", "fresnel", "most"].map((mini) => ({ mini, w: 180, h: 140 })),
  { src: "/work/scachs/store-1.webp", w: 150, h: 326 },
  { src: "/work/batty/now.webp", w: 140, h: 304 },
  { src: "/work/bitllets/app-home.webp", w: 140, h: 304 },
  { src: "/work/picgenio/editorial.webp", w: 170, h: 211 },
  { src: "/work/traingenio/app.webp", w: 140, h: 304 },
  { src: "/work/most/mascot.webp", w: 160, h: 131 },
  { src: "/work/fresnel/film.webp", w: 150, h: 267 },
  { src: "/work/lanit/film-door.webp", w: 140, h: 249 },
  { src: "/work/qusap/brot.webp", w: 130, h: 130 },
  { src: "/work/scachs/store-4.webp", w: 130, h: 283 },
  { mini: "rebost", w: 180, h: 140 },
  { src: "/work/rebost/store-2.webp", w: 140, h: 304 },
  { mini: "qusap", w: 180, h: 140 },
  { src: "/work/qusap/phone.webp", w: 140, h: 303 },
];
const floaters: Floater[] = raw.map((f) => {
  const a = rnd() * Math.PI * 2;
  const rad = 420 + rnd() * 420;
  return { ...f, x: Math.cos(a) * rad * 1.5, y: Math.sin(a) * rad * 0.62, z: -200 - rnd() * 2600, r: (rnd() - 0.5) * 24, d: 3 + rnd() * 3 };
});
// Each pass keeps its own coordinates; CSS works out position and fade from --t, --rx and --ry on the world.
const vars = (f: Floater) => ({
  ["--x" as string]: f.x.toFixed(1),
  ["--y" as string]: f.y.toFixed(1),
  ["--z" as string]: f.z.toFixed(0),
  ["--r" as string]: `${f.r.toFixed(2)}deg`,
  ["--d" as string]: `${f.d.toFixed(2)}s`,
});

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const world = el.querySelector<HTMLElement>(".world")!;
      const says = [...el.querySelectorAll<HTMLElement>(".say > *")];
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      let prog = 0, mx = 0, my = 0, cur = 0, visible = true;
      const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => (prog = s.progress), onToggle: (s) => (visible = s.isActive || s.progress < 1) });
      const move = (e: PointerEvent) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      };
      addEventListener("pointermove", move, { passive: true });
      const frame = (t: number) => {
        if (!visible) return;
        const still = document.documentElement.dataset.motion === "off";
        const rx = -my * 6 + (still ? 0 : Math.sin(t / 3) * 0.6);
        const ry = mx * 8 + (still ? 0 : Math.cos(t / 4) * 0.8);
        world.style.setProperty("--t", (prog * 2700).toFixed(1));
        world.style.setProperty("--rx", `${rx.toFixed(3)}deg`);
        world.style.setProperty("--ry", `${ry.toFixed(3)}deg`);
        const idx = Math.min(says.length - 1, Math.floor(prog * (says.length + 0.2)));
        if (idx !== cur) {
          says[cur].classList.remove("on");
          says[idx].classList.add("on");
          cur = idx;
        }
        el.style.setProperty("--p", prog.toFixed(4));
      };
      gsap.ticker.add(frame);
      return () => {
        gsap.ticker.remove(frame);
        removeEventListener("pointermove", move);
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="hero dark" aria-labelledby="name">
      <div className="stage">
        <div className="world" aria-hidden>
          {floaters.map((f, i) => {
            const p = f.mini ? bySlug[f.mini] : null;
            return (
              <div key={i} className="fl" style={vars(f)}>
                {p ? (
                  <div className="mini" style={{ ["--pb" as string]: p.colors.bg, ["--pf" as string]: p.colors.fg }}>
                    <b translate="no">{p.name}</b>
                    <span style={{ backgroundImage: p.strip ? `url(${p.strip.src})` : undefined }} />
                    <i>{p.kind}</i>
                  </div>
                ) : (
                  <Image src={f.src!} alt="" width={f.w} height={f.h} sizes={`${f.w}px`} style={{ width: f.w, height: f.h }} />
                )}
              </div>
            );
          })}
        </div>
        <div className="say">
          <h1 id="name" className="on" translate="no">
            Joan Solé
            <small>Fullstack developer in Barcelona. Scroll to walk through the work.</small>
          </h1>
          {statements.map((s) => (
            <p key={s}>{highlight(s)}</p>
          ))}
        </div>
        <div className="bar" aria-hidden>
          <i />
        </div>
        <div className="corner l">Computer Engineering, FIB · UPC</div>
        <div className="corner r" aria-hidden>
          Scroll
        </div>
      </div>
    </section>
  );
}

// The phrase that carries each statement gets the accent.
const marks = ["a pass", "AI tools", "the door", "132 students", "apps of my own"];
function highlight(s: string) {
  const m = marks.find((k) => s.includes(k));
  if (!m) return s;
  const [a, b] = s.split(m);
  return (
    <>
      {a}
      <em>{m}</em>
      {b}
    </>
  );
}
