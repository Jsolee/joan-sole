"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// The perforated line down the roll fills as you read through the steps.
export default function Roll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      el.style.setProperty("--roll", "0");
      ScrollTrigger.create({ trigger: el, start: "top 70%", end: "bottom 60%", onUpdate: (s) => el.style.setProperty("--roll", s.progress.toFixed(3)) });
    });
    return () => mm.revert();
  });
  return (
    <ol ref={ref} className="roll">
      {children}
    </ol>
  );
}
