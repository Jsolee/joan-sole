"use client";

import { useRef } from "react";

// The name in the footer answers the pointer along its width axis.
export default function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    ref.current?.querySelectorAll<HTMLElement>("span").forEach((l) => {
      const r = l.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2)) / innerWidth;
      l.style.setProperty("--s", `${Math.round(150 - Math.max(0, 1 - d * 5) * 90)}%`);
    });
  };
  const leave = () => ref.current?.querySelectorAll<HTMLElement>("span").forEach((l) => l.style.removeProperty("--s"));
  return (
    <div ref={ref} className="word g" aria-hidden onPointerMove={move} onPointerLeave={leave}>
      {[..."JOAN SOLÉ"].map((c, i) => (
        <span key={i}>{c === " " ? " " : c}</span>
      ))}
    </div>
  );
}
