"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { bySlug, experience, kit, site } from "@/content";
import { scenes } from "./scenes";
import css from "./auca.module.css";

type Square = { k: string; name: string; rhyme: [string, string]; slug?: string; text?: string; shot?: string; tall?: boolean };
const job = (org: string) => { const e = experience.find((x) => x.org.startsWith(org))!; return `${e.role}, ${e.years}. ${e.note}`; };

const sheet: Square[] = [
  { k: "upc", name: "FIB, UPC", rhyme: ["In Barcelona, line by line,", "he learns to code and finds it fine."], text: job("FIB") },
  { k: "olle", name: "Ollé Amortidors", rhyme: ["In a workshop full of springs", "he writes the tool that plans the things."], text: job("Ollé") },
  { k: "big", name: "Bjarke Ingels Group", rhyme: ["While the architects twist towers", "he keeps their laptops up all hours."], text: job("Bjarke") },
  { k: "etailers", name: "TheEtailers", rhyme: ["In March, an intern at the door;", "by autumn he is there for more."], text: job("TheEtailers") },
  { k: "bitllets", name: "bitllets.cat", slug: "bitllets", shot: "/estils/screens/bitllets-1.webp", tall: true, rhyme: ["Each club sells tickets in its name", "and keeps the money. That’s the game."] },
  { k: "scachs", name: "Scachs", slug: "scachs", shot: "/work/scachs/store-1.webp", tall: true, rhyme: ["A knight of glass, a puzzle set", "for those who haven’t played much yet."] },
  { k: "traingenio", name: "Traingenio", slug: "traingenio", shot: "/estils/screens/traingenio-1.webp", tall: true, rhyme: ["The manual no one ever read", "becomes a film they watch instead."] },
  { k: "picgenio", name: "Picgenio", slug: "picgenio", shot: "/work/picgenio/scene.webp", rhyme: ["One armchair sits before the light", "and has its own campaign by night."] },
  { k: "qusap", name: "QusAP", slug: "qusap", shot: "/work/qusap/site.webp", rhyme: ["The sums are new for every seat;", "a flowerpot marks them, quick and neat."] },
  { k: "lanit", name: "La Nit", slug: "lanit", shot: "/work/lanit/crowd.webp", rhyme: ["The signal drops, the queue’s a mile;", "the door still scans it, with a smile."] },
  { k: "most", name: "MOST", slug: "most", shot: "/work/most/events.webp", rhyme: ["For MOST he builds a site that’s theirs,", "with posters, maps and ticket fares."] },
  { k: "fresnel", name: "Fresnel", slug: "fresnel", shot: "/work/fresnel/film.webp", tall: true, rhyme: ["He lights a phone as if a star", "and films it turning, near and far."] },
  { k: "batty", name: "Batty", slug: "batty", shot: "/estils/screens/batty-1.webp", tall: true, rhyme: ["A bat takes charge of what you play", "and paints the screen in every way."] },
  { k: "rebost", name: "Rebost", slug: "rebost", shot: "/estils/screens/rebost-2.webp", tall: true, rhyme: ["Each coin he spends drops in the jar,", "so he can see where the euros are."] },
  { k: "voice", name: "The council’s phone", slug: "voice", rhyme: ["“My sofa’s old. Please take it soon.”", "The phone itself says: “Thursday, noon.”"] },
  { k: "letter", name: "And you?", rhyme: ["The sheet ends here, but not the tale:", "the next one starts when you send mail."], text: "Got a role, a project or a door that needs scanning? Write to me. I read everything myself." },
];

const Scene = ({ k }: { k: string }) => <svg viewBox="0 0 240 240" aria-hidden><g filter="url(#lino)">{scenes[k]()}</g></svg>;

export default function Sheet() {
  const box = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(4);
  const q = sheet[i], p = q.slug ? bySlug[q.slug] : null;
  const open = (n: number) => { setI(n); box.current!.showModal(); };
  const step = (d: number) => setI((n) => (n + d + sheet.length) % sheet.length);

  return (
    <main className={css.page}>
      {/* The wobble of a hand-cut edge, applied to every scene. */}
      <svg width="0" height="0" className={css.defs} aria-hidden><filter id="lino" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3.4" xChannelSelector="R" yChannelSelector="G" /></filter></svg>

      <header className={css.head}>
        <h1><span>The auca of</span> <b translate="no">Joan Solé</b></h1>
        <div>
          <p>Fullstack developer in Barcelona. An <i lang="ca">auca</i> is how Catalans told a life long before comics: one sheet, small squares and a rhyme under each. Pick a square to see the real thing behind it.</p>
          <p className={css.acts}><a href={`mailto:${site.email}`}>Write to me</a><a href={site.cv}>CV (PDF)</a></p>
        </div>
      </header>

      <ol className={css.sheet}>
        {sheet.map((s, n) => (
          <li key={s.k}>
            <button type="button" onClick={() => open(n)} aria-label={`${s.name}. ${s.rhyme.join(" ")}`}>
              <span className={css.cut}><Scene k={s.k} /></span>
              <span className={css.rhyme}>{s.rhyme[0]} <br />{s.rhyme[1]}</span>
            </button>
          </li>
        ))}
      </ol>

      <footer className={css.foot}>
        <p>Drawn square by square in code, with Claude and <a href={kit.repo} translate="no">jsolee-kit</a>, the open-source kit I wrote to build with AI and not look like it.</p>
        <nav aria-label="Contact"><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a></nav>
      </footer>

      <dialog ref={box} className={css.box} aria-label={q.name} onClick={(e) => e.target === e.currentTarget && box.current!.close()} onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <div className={css.in}>
          <div className={css.plate} key={q.k}><Scene k={q.k} /></div>
          <div className={css.tell} key={`${q.k}t`}>
            <p className={css.big}>{q.rhyme[0]}<br />{q.rhyme[1]}</p>
            <h2 translate="no">{q.name}</h2>
            <p>{p ? p.line : q.text}</p>
            {p && <p>{p.role} Built with {p.stack.slice(0, 4).join(", ")}.</p>}
            <p className={css.acts}>
              {p ? <><a href={`/work/${p.slug}`}>Read the case</a>{p.links.slice(0, 2).map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</> : q.k === "letter" ? <a href={`mailto:${site.email}`}>{site.email}</a> : null}
            </p>
          </div>
          {q.shot && <div className={css.shot} data-tall={q.tall || undefined} key={`${q.k}s`}><Image src={q.shot} alt={`${q.name}, the real thing`} width={q.tall ? 640 : 1440} height={q.tall ? 1391 : 900} sizes="(max-width: 800px) 80vw, 340px" /></div>}
        </div>
        <div className={css.turn}>
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <button type="button" onClick={() => box.current!.close()}>Close</button>
          <button type="button" onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </main>
  );
}
