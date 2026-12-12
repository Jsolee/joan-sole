"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { bySlug, isFilm, type Project } from "@/content";

gsap.registerPlugin(ScrollTrigger);

const rowA = ["picgenio", "bitllets", "traingenio", "lanit", "most"];
const rowB = ["scachs", "batty", "rebost", "fresnel", "qusap", "voice"];

function Card({ p, copy }: { p: Project; copy?: boolean }) {
  const c = p.cover && !isFilm(p.cover) ? p.cover : p.cover && isFilm(p.cover) ? { src: p.cover.poster, w: p.cover.w, h: p.cover.h, alt: p.cover.alt } : null;
  const typeOnly = !c || p.slug === "qusap";
  return (
    <Link className="wk" href={`/work/${p.slug}`} tabIndex={copy ? -1 : undefined} aria-hidden={copy || undefined}>
      <div className="im">
        {typeOnly ? (
          <div className="type" style={{ ["--pb" as string]: p.colors.bg, ["--pf" as string]: p.colors.fg }}>
            {p.slug === "qusap" && <Image src="/work/qusap/brot.webp" alt="" width={600} height={600} sizes="180px" />}
            <span translate="no">{p.short ?? p.name}</span>
          </div>
        ) : (
          <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 900px) 80vw, 30vw" style={p.slug === "lanit" ? { objectPosition: "50% 30%" } : undefined} />
        )}
      </div>
      <p>
        <span>
          <b translate="no">{p.short ?? p.name}</b> {p.kind}
        </span>
        <i aria-hidden>↗</i>
      </p>
    </Link>
  );
}

// Two rows of work drifting in opposite directions as you scroll.
export default function WorkRows() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".row.a", { xPercent: -22, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".row.b", { xPercent: -30 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="work dark" aria-labelledby="work-title">
      <header className="g">
        <h2 id="work-title" className="h2">
          Selected work
        </h2>
        <p className="sub" style={{ margin: 0 }}>
          Each one opens its own page.
        </p>
      </header>
      <div className="rows">
        <div className="row a">
          {[...rowA, ...rowA].map((s, i) => (
            <Card key={`${s}${i}`} p={bySlug[s]} copy={i >= rowA.length} />
          ))}
        </div>
        <div className="row b">
          {[...rowB, ...rowB].map((s, i) => (
            <Card key={`${s}${i}`} p={bySlug[s]} copy={i >= rowB.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
