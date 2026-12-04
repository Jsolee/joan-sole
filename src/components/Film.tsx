"use client";

import { useEffect, useRef } from "react";
import type { Film as F } from "@/content";

// A silent loop that plays only while it is on screen, and never under reduced motion or the pause switch.
export default function Film({ f, className }: { f: F; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
    let inView = false;
    const sync = () => (inView && !still() ? v.play().catch(() => {}) : v.pause());
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }, { threshold: 0.35 });
    io.observe(v);
    addEventListener("motion:change", sync);
    return () => {
      io.disconnect();
      removeEventListener("motion:change", sync);
    };
  }, []);
  return <video ref={ref} className={className} src={f.src} poster={f.poster} width={f.w} height={f.h} muted loop playsInline preload="none" aria-label={f.alt} />;
}
