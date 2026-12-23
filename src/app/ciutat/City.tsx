"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { bySlug, experience, kit, site } from "@/content";
import Film from "@/components/Film";
import type { City as Scene } from "./scene";
import { clock, stops } from "./stops";
import css from "./city.module.css";

const LAST = stops.length - 1;
const said: Record<string, { say: string; shot: "phone" | "wide" | "film"; src?: string }> = {
  bitllets: { say: "The queue is forming. Every ticket was sold on the club’s own site, and the money went straight to the club’s own bank.", shot: "phone", src: "/estils/screens/bitllets-1.webp" },
  lanit: { say: "A thousand people and one door. A scan answers in 0.34 ms, and when the signal goes, the phone already carries the list.", shot: "film" },
  most: { say: "A party series with its own site, its own domain and its own ticket sales, built from the client’s design, with Vilafranca on a 3D map.", shot: "wide", src: "/work/most/site.webp" },
  scachs: { say: "First light, and a quick puzzle. The pieces on this square are the app’s own, cut from the same models. White to move: can you see the mate?", shot: "phone", src: "/work/scachs/store-2.webp" },
  traingenio: { say: "Someone uploads the manual nobody reads. It comes back as a course, with video, podcast, quizzes and an exam.", shot: "phone", src: "/estils/screens/traingenio-1.webp" },
  picgenio: { say: "One photo of an armchair goes in. A whole campaign comes out: editorial shots, lifestyle scenes and video.", shot: "wide", src: "/work/picgenio/scene.webp" },
  voice: { say: "There’s a sofa on the pavement and nobody at the counter. The phone picks up anyway, in Catalan or Spanish, and books the lorry.", shot: "wide" },
  qusap: { say: "Class starts. Every student gets the same question with different numbers, and the answer is marked before they look up.", shot: "wide", src: "/work/qusap/site.webp" },
  rebost: { say: "Bread, fruit, coffee. Each Apple Pay payment walks into the jar by itself, and the figures never leave the iPhone.", shot: "phone", src: "/estils/screens/rebost-2.webp" },
  batty: { say: "The record shop closes, the bat wakes up. Each cover paints the whole screen, and the DJ talks between songs without a server.", shot: "phone", src: "/estils/screens/batty-3.webp" },
  fresnel: { say: "Golden hour on set. A phone turns under studio light, rendered live on a Mac and directed from a chat.", shot: "film" },
};

export default function City() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const city = useRef<Scene | null>(null);
  const range = useRef<HTMLInputElement>(null);
  const time = useRef<HTMLOutputElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const pins = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const [ready, setReady] = useState(false);

  const span = () => document.getElementById("day")!.offsetHeight - innerHeight;
  const go = (i: number) => scrollTo({ top: (i / LAST) * span(), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  useEffect(() => {
    let dead = false;
    const el = canvas.current!;
    const read = () => city.current?.set(Math.max(0, Math.min(LAST, (scrollY / span()) * LAST)));
    const paint = (p: number) => {
      const i = Math.min(LAST - 1, Math.floor(p)), k = p - i, h = stops[i].hour + (stops[i + 1].hour - stops[i].hour) * k;
      if (range.current && document.activeElement !== range.current) range.current.value = String(p);
      if (time.current) time.current.value = clock(h);
      dial.current?.style.setProperty("--p", String(p / LAST));
      dial.current?.toggleAttribute("data-night", h % 24 > 20.6 || h % 24 < 6.4);
      const box = pins.current!, on = p > LAST - 0.35;
      box.toggleAttribute("data-on", on);
      if (on) box.querySelectorAll<HTMLElement>("button").forEach((b) => { const q = city.current!.pin(b.dataset.slug!); b.style.translate = `${q.x}px ${q.y}px`; });
    };
    const size = () => { city.current?.resize(); read(); };
    // The scene is a separate chunk, so the words are on screen before three.js arrives.
    import("./scene").then(({ createCity }) => {
      if (dead) return;
      city.current = createCity(el, paint);
      read();
      setReady(true);
    });
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", size);
    return () => {
      dead = true;
      removeEventListener("scroll", read);
      removeEventListener("resize", size);
      city.current?.dispose();
    };
  }, []);

  const at = (e: React.PointerEvent | React.MouseEvent) => city.current?.pickAt(e.clientX, e.clientY) ?? null;

  return (
    <main className={css.page}>
      <canvas
        ref={canvas}
        className={css.canvas}
        data-ready={ready || undefined}
        role="img"
        aria-label="A model of Barcelona’s Eixample where each landmark is one of Joan’s projects. The light follows the time of day."
        onClick={(e) => { const k = at(e); if (k) go(stops.findIndex((s) => s.slug === k)); }}
        onPointerMove={(e) => { e.currentTarget.style.cursor = at(e) ? "pointer" : ""; }}
      />

      <div id="day" className={css.day}>
        <header className={css.hero}>
          <h1 translate="no">Joan Solé</h1>
          <div>
            <p>Fullstack developer in Barcelona. Every landmark in this neighbourhood is something I built. Scroll, and a whole day goes by.</p>
            <p className={css.acts}>
              <button type="button" onClick={() => go(1)}>Start the evening</button>
              <button type="button" className={css.plain} onClick={() => go(LAST)}>See the map</button>
            </p>
          </div>
        </header>

        {stops.slice(1, LAST).map((s) => {
          const p = bySlug[s.slug!], x = said[p.slug];
          return (
            <section key={p.slug} className={css.stop} aria-labelledby={`c-${p.slug}`}>
              <article className={css.card} data-shot={x.shot} data-empty={!x.src && x.shot !== "film" ? "" : undefined}>
                <div className={css.words}>
                  <h2 id={`c-${p.slug}`} translate="no">{p.short ?? p.name}</h2>
                  <p className={css.kind}>{p.kind}</p>
                  <p>{x.say}</p>
                  <dl>
                    <div><dt>My part</dt><dd>{p.roleShort}</dd></div>
                    <div><dt>Built with</dt><dd>{p.stack.slice(0, 4).join(", ")}</dd></div>
                  </dl>
                  <p className={css.links}>
                    <a href={`/work/${p.slug}`}>Read the case</a>
                    {p.links.slice(0, 2).map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
                  </p>
                </div>
                {x.shot === "film" && p.film ? <div className={css.shot}><Film f={p.film} /></div> : x.src ? <div className={css.shot}><Image src={x.src} alt={`${p.name} on screen`} width={x.shot === "phone" ? 640 : 1440} height={x.shot === "phone" ? 1391 : 900} sizes="(max-width: 760px) 40vw, 420px" /></div> : null}
              </article>
            </section>
          );
        })}

        <section className={css.map} aria-labelledby="map-t">
          <div>
            <h2 id="map-t">That was one day</h2>
            <p>Pick a corner to go back to it.</p>
          </div>
        </section>
      </div>

      <div ref={pins} className={css.pins}>
        {stops.slice(1, LAST).map((s, i) => (
          <button key={s.slug} type="button" data-slug={s.slug!} onClick={() => go(i + 1)}>
            <span translate="no">{bySlug[s.slug!].short ?? bySlug[s.slug!].name}</span>
          </button>
        ))}
      </div>

      <div ref={dial} className={css.dial}>
        <output ref={time} aria-hidden>19:45</output>
        <div className={css.track}>
          <i aria-hidden />
          <input ref={range} type="range" min={0} max={LAST} step={0.01} defaultValue={0} aria-label="Time of day" onChange={(e) => scrollTo({ top: (+e.target.value / LAST) * span() })} />
        </div>
        <button type="button" onClick={() => { setStill(!still); city.current?.pause(!still); }} aria-pressed={still}>{still ? "Play" : "Pause"}</button>
      </div>

      <section className={css.home} aria-labelledby="home-t">
        <div className={css.top}>
          <Image src="/estils/joan.webp" alt="Joan Solé" width={1120} height={1140} sizes="(max-width: 760px) 70vw, 420px" />
          <div>
            <h2 id="home-t">And this is me</h2>
            <p>I like owning a thing end to end: the schema, the API, the interface and the last easing curve. Most of my work runs on Next.js and Postgres, the apps on Swift.</p>
            <p>I build with Claude Code and <a href={kit.repo} target="_blank" rel="noreferrer" translate="no">jsolee-kit</a>, the open-source kit I wrote so that what comes out never looks machine-made.</p>
            <a className={css.mail} href={`mailto:${site.email}`}>Write to me</a>
          </div>
        </div>
        <ol className={css.jobs}>
          {experience.map((e) => (
            <li key={e.org}><span>{e.years}</span><b>{e.org}</b><p>{e.role}. {e.note}</p></li>
          ))}
        </ol>
        <footer>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <a href={site.cv}>CV (PDF)</a>
        </footer>
      </section>
    </main>
  );
}

