"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Film from "@/components/Film";
import { bySlug, experience, kit, site } from "@/content";
import css from "./cara.module.css";

type Print = { k: string; src: string; wide?: boolean; gel: string; say: string };
const s = "/estils/screens/";
const ring: Print[] = [
  { k: "bitllets", src: `${s}bitllets-1.webp`, gel: "#4fd46a", say: "Tickets and door control, sold under each club’s own name. I’m a co-founder." },
  { k: "scachs", src: "/work/scachs/store-1.webp", gel: "#7a4dff", say: "Chess for people who love it and rarely play. On the App Store." },
  { k: "traingenio", src: `${s}traingenio-1.webp`, gel: "#57c22b", say: "A company manual goes in, a video course comes out." },
  { k: "picgenio", src: "/work/picgenio/scene.webp", wide: true, gel: "#ff6a3d", say: "One product photo in, a whole campaign out." },
  { k: "qusap", src: "/work/qusap/phone.webp", gel: "#2fae6b", say: "132 students take their course on it every week." },
  { k: "lanit", src: "/work/lanit/crowd.webp", wide: true, gel: "#e3122b", say: "The sales, the lists and the door of a 1,000-capacity club." },
  { k: "most", src: "/work/most/phone.webp", gel: "#c81e50", say: "A party series with a site, a map and tickets of its own." },
  { k: "fresnel", src: "/work/fresnel/film.webp", gel: "#d99a4e", say: "A film set for apps, rendered live on a Mac." },
  { k: "batty", src: `${s}batty-1.webp`, gel: "#ffb51f", say: "A music player where every cover paints the screen." },
  { k: "rebost", src: `${s}rebost-1.webp`, gel: "#3b7ba8", say: "Spending that logs itself and never leaves the iPhone." },
];
const N = ring.length;
const minerals = ["ruby", "topaz", "citrine", "emerald", "aquamarine", "sapphire", "amethyst", "rose", "opal", "jade", "lapis", "obsidian"];

const Links = ({ k }: { k: string }) => (
  <p className={css.links}><Link href={`/work/${k}`}>Read the case</Link>{bySlug[k].links.slice(0, 2).map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</p>
);

export default function Studio() {
  const stage = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const at = useRef({ now: 0, to: 0, drag: false, x: 0, base: 0, moved: 0 });
  const [on, setOn] = useState(0);
  const [still, setStill] = useState(false);

  const turn = useCallback((to: number) => { at.current.to = to; setOn(((Math.round(to) % N) + N) % N); }, []);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now();
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (t - last) / 1000), a = at.current, box = stage.current!;
      last = t;
      a.now = calm ? a.to : a.now + (a.to - a.now) * (1 - Math.exp(-dt * (a.drag ? 18 : 4.200)));
      const W = box.clientWidth, H = box.clientHeight, phone = W < 760, R = phone ? W * 0.8 : Math.min(W * 0.43, H * 0.72);
      cards.current.forEach((c, i) => {
        if (!c) return;
        let d = (((i - a.now + 0.5) % N) + N) % N;
        if (d > N / 2) d -= N;
        // Half a step off, so two prints always stand either side of his face and none in front of it.
        const th = (d / N) * Math.PI * 2, spread = th + Math.sin(th) * 0.42, z = Math.cos(spread), x = Math.sin(spread) * R, k = 0.5 + (z + 1) * 0.25;
        c.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${(z * H * (phone ? 0.13 : 0.15)).toFixed(1)}px, 0) rotateY(${(-Math.sin(spread) * 24).toFixed(1)}deg) scale(${k.toFixed(3)})`;
        c.style.zIndex = z > 0 ? String(20 + Math.round(z * 10)) : String(5 + Math.round((z + 1) * 4));
        c.style.setProperty("--dim", (Math.max(0, -z) * 0.42).toFixed(2));
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const i = setInterval(() => { if (!at.current.drag && !document.hidden && scrollY < innerHeight * 0.6) turn(Math.round(at.current.to) + 1); }, 3600);
    return () => clearInterval(i);
  }, [still, turn, on]);

  const p = bySlug[ring[on].k];
  return (
    <main className={css.page}>
      <section
        ref={stage}
        className={css.stage}
        style={{ ["--gel" as string]: ring[on].gel }}
        aria-roledescription="carousel"
        aria-label="Joan and the things he has built"
        onPointerDown={(e) => { if ((e.target as HTMLElement).closest("a, [data-ui]")) return; at.current = { ...at.current, drag: true, x: e.clientX, base: at.current.to, moved: 0 }; }}
        onPointerMove={(e) => { const a = at.current; if (!a.drag) return; const dx = e.clientX - a.x; a.moved = Math.max(a.moved, Math.abs(dx)); if (a.moved > 5) { a.to = a.base - dx / (innerWidth < 760 ? 120 : 210); } }}
        onPointerUp={() => { const a = at.current; if (!a.drag) return; a.drag = false; if (a.moved > 5) turn(Math.round(a.to)); }}
        onPointerLeave={() => { const a = at.current; if (a.drag) { a.drag = false; turn(Math.round(a.to)); } }}
      >
        <h1 translate="no">Joan Solé</h1>
        <div className={css.me}>
          <Image src="/estils/joan.webp" alt="Joan Solé, smiling, in a dark blazer and a white T-shirt" width={1120} height={1140} sizes="(max-width: 760px) 100vw, 60vw" loading="eager" fetchPriority="high" draggable={false} />
          <i aria-hidden />
        </div>
        {ring.map((r, i) => (
          <button key={r.k} ref={(el) => { cards.current[i] = el; }} type="button" className={css.print} data-wide={r.wide || undefined} tabIndex={i === on ? 0 : -1} aria-label={bySlug[r.k].name} onClick={() => { if (at.current.moved > 5) return; if (i === on) { document.getElementById(`w-${r.k}`)?.scrollIntoView({ behavior: "smooth" }); return; } let d = (i - (at.current.to % N) + N) % N; if (d > N / 2) d -= N; turn(Math.round(at.current.to + d)); }}>
            <Image src={r.src} alt="" width={640} height={r.wide ? 800 : 1391} sizes="340px" loading="eager" draggable={false} />
          </button>
        ))}
        <div className={css.who}>
          <p>Fullstack developer in Barcelona. AI products by day, the door of a club by night.</p>
          <p><a href={`mailto:${site.email}`}>Write to me</a><a href={site.cv}>CV (PDF)</a></p>
        </div>
        <div className={css.now} aria-live={still ? "polite" : "off"}>
          <div key={p.slug}><h2 translate="no">{p.name}</h2><p>{ring[on].say}</p></div>
        </div>
        <p className={css.ctl} data-ui>
          <button type="button" onClick={() => turn(Math.round(at.current.to) - 1)}>Back</button>
          <button type="button" onClick={() => turn(Math.round(at.current.to) + 1)}>Next</button>
          <button type="button" onClick={() => setStill(!still)} aria-pressed={still}>{still ? "Play" : "Pause"}</button>
        </p>
      </section>

      <section id="w-bitllets" className={`${css.work} ${css.bit}`}>
        <Image src="/work/bitllets/product.webp" alt="The bitllets.cat shop on a phone, the panel on a laptop and the door app" width={1700} height={790} sizes="100vw" />
        <div><h2 translate="no">bitllets.cat</h2><p>{bySlug.bitllets.problem} {bySlug.bitllets.did}</p><Links k="bitllets" /></div>
      </section>

      <section id="w-scachs" className={`${css.work} ${css.sca}`}>
        <div><h2 translate="no">Scachs</h2><p>{bySlug.scachs.problem} So I made twelve guardians, each cut from its own mineral, with Stockfish on the phone and 100,741 puzzles in 4.8&nbsp;MB.</p><Links k="scachs" /></div>
        <div className={css.knights}>{minerals.map((m) => <Image key={m} src={`/estils/pieces/n-${m}.webp`} alt={`The ${m} knight`} title={m} width={384} height={384} sizes="(max-width: 760px) 30vw, 17vw" />)}</div>
      </section>

      <section id="w-traingenio" className={`${css.work} ${css.tra}`}>
        <div className={css.media}><Film f={bySlug.traingenio.cover as never} /></div>
        <Image src={`${s}traingenio-2.webp`} alt="A Traingenio podcast with its transcript" width={640} height={1391} sizes="280px" />
        <div><h2 translate="no">Traingenio</h2><p>{bySlug.traingenio.problem} {bySlug.traingenio.result}</p><Links k="traingenio" /></div>
      </section>

      <section id="w-picgenio" className={`${css.work} ${css.pic}`}>
        <Image src="/work/picgenio/original.webp" alt="The photo the shop uploads" width={1000} height={1000} sizes="34vw" />
        <Image src="/work/picgenio/editorial.webp" alt="The editorial shot Picgenio makes from it" width={1200} height={1490} sizes="66vw" />
        <div><h2 translate="no">Picgenio</h2><p>{bySlug.picgenio.problem} The left one is the upload. The right one never saw a studio.</p><Links k="picgenio" /></div>
      </section>

      <section id="w-lanit" className={`${css.work} ${css.nit}`}>
        <Image src="/work/lanit/crowd.webp" alt="A packed night at La Nit" width={1400} height={2100} sizes="100vw" />
        <div><h2 translate="no">La Nit</h2><p>{bySlug.lanit.problem} {bySlug.lanit.result}</p><Links k="lanit" /></div>
      </section>

      <section id="w-qusap" className={`${css.work} ${css.qus}`}>
        <div><h2 translate="no">QusAP</h2><p>{bySlug.qusap.line}</p><Links k="qusap" /></div>
        <Image src="/work/qusap/brot.webp" alt="Brot, the flowerpot that marks the exercises" width={600} height={600} sizes="40vw" />
        <Image src="/work/qusap/site.webp" alt="The QusAP home page" width={1440} height={900} sizes="60vw" />
      </section>

      <section className={css.more} aria-labelledby="more-t">
        <h2 id="more-t">Also mine</h2>
        <ul>
          {["fresnel", "most", "batty", "rebost"].map((k) => { const r = ring.find((x) => x.k === k)!; return (
            <li key={k} id={`w-${k}`}><Link href={`/work/${k}`} style={{ ["--gel" as string]: r.gel }}><span><Image src={r.src} alt="" width={640} height={1391} sizes="(max-width: 760px) 44vw, 22vw" /></span><b translate="no">{bySlug[k].name}</b><p>{r.say}</p></Link></li>
          ); })}
        </ul>
        <p>There’s also <Link href="/work/voice">a phone agent</Link> that books bulky-waste pickups for a city council, in Catalan and Spanish, and <a href={kit.repo} translate="no">jsolee-kit</a>, the open-source kit I use to build with AI.</p>
      </section>

      <section className={css.end}>
        <div>
          <h2>Let’s talk</h2>
          <a className={css.mail} href={`mailto:${site.email}`}>{site.email}</a>
          <nav aria-label="Elsewhere"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={site.cv}>CV (PDF)</a></nav>
        </div>
        <ol>{experience.map((e) => <li key={e.org}><b>{e.org}</b><span>{e.years}</span><p>{e.role}. {e.note}</p></li>)}</ol>
      </section>
    </main>
  );
}
