"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { disciplines } from "@/content";

gsap.registerPlugin(ScrollTrigger);

// What I do: passes hanging from a lanyard. On wide screens the section pins and the cord slides past.
export default function Lanyard() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rope = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const t = track.current!;
      const svg = rope.current!;
      const draw = () => {
        const W = t.scrollWidth;
        svg.setAttribute("viewBox", `0 0 ${W} 120`);
        svg.style.width = `${W}px`;
        const xs = [...t.querySelectorAll<HTMLElement>(".tag")].map((n) => n.offsetLeft + n.offsetWidth / 2);
        let d = "M0 10";
        let px = 0;
        xs.forEach((x) => {
          d += ` Q${(px + x) / 2} 70 ${x} 22`;
          px = x;
        });
        d += ` Q${(px + W) / 2} 70 ${W} 10`;
        svg.innerHTML = `<path d="${d}" fill="none" stroke="#0b0d17" stroke-width="3" stroke-linecap="round"/>${xs.map((x) => `<line x1="${x}" y1="22" x2="${x}" y2="44" stroke="#0b0d17" stroke-width="3"/>`).join("")}`;
      };
      draw();
      addEventListener("resize", draw);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(t, {
          x: () => -(t.scrollWidth - innerWidth),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${t.scrollWidth - innerWidth}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
      });
      return () => {
        removeEventListener("resize", draw);
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="do" className="do blue" aria-labelledby="do-title">
      <div className="in">
        <div className="g">
          <h2 id="do-title" className="h2">
            What I do
          </h2>
          <p className="sub">The parts of a product I like to own, from the database to the door.</p>
        </div>
        <div className="rail">
          <div ref={track} className="track">
            <svg ref={rope} className="rope" aria-hidden />
            {disciplines.map((d) => (
              <article
                key={d.title}
                className="tag"
                style={{ ["--tb" as string]: d.bg, ["--tf" as string]: d.fg, ["--tm" as string]: d.mute, ["--r" as string]: `${d.tilt}deg` }}
              >
                <h3>{d.title}</h3>
                <p>{d.body}</p>
                <small>{d.tools}</small>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
