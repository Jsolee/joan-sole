"use client";

import { useEffect, useRef } from "react";

// The site's own QR code fills in while the page loads, then the sheet lifts. First visit only.
export default function Loader({ size, cells }: { size: number; cells: [number, number][] }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.dataset.seen) return;
    const rects = [...el.querySelectorAll("rect")].sort(() => Math.random() - 0.5);
    const imgs = [...document.images];
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const real = imgs.length ? imgs.filter((i) => i.complete).length / imgs.length : 1;
      const time = Math.min(1, (now - t0) / 1100);
      const k = Math.min(real, time) * 0.6 + time * 0.4;
      const on = Math.floor(rects.length * k);
      for (let i = 0; i < on; i++) rects[i].classList.add("on");
      if (count.current) count.current.textContent = String(Math.round(k * 100)).padStart(3, "0");
      if (k < 1 && now - t0 < 2400) {
        raf = requestAnimationFrame(step);
        return;
      }
      rects.forEach((r) => r.classList.add("on"));
      if (count.current) count.current.textContent = "100";
      try {
        sessionStorage.setItem("seen", "1");
      } catch {}
      el.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], { duration: 700, delay: 160, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }).finished.then(() => {
        html.dataset.seen = "1";
      });
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={root} className="loader" aria-hidden>
      <div>
        <div className="q">
          <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" fill="#0b0d17">
            {cells.map(([x, y]) => (
              <rect key={`${x}.${y}`} x={x} y={y} width={1} height={1} />
            ))}
          </svg>
        </div>
        <p ref={count}>000</p>
      </div>
    </div>
  );
}
