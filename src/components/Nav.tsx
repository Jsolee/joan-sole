"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import css from "./site.module.css";

// Out of the way going down, back as soon as you scroll up, in the colours of whatever is under it.
export default function Nav({ home }: { home?: boolean }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    let y = scrollY;
    const solid = [...document.querySelectorAll("[data-solid]")];
    const f = () => {
      const to = scrollY, el = nav.current!;
      if (to < 60) el.dataset.at = "top";
      else if (Math.abs(to - y) > 6) el.dataset.at = to < y ? "up" : "down";
      y = to;
      const under = solid.find((s) => { const r = s.getBoundingClientRect(); return r.top <= 30 && r.bottom > 30; }), look = under && getComputedStyle(under);
      el.style.color = look?.color ?? "";
      el.style.backgroundColor = look && el.dataset.at === "up" ? look.backgroundColor : "";
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  const at = home ? "" : "/";
  return (
    <nav ref={nav} className={css.nav} data-at="top" data-home={home || undefined} aria-label="Main">
      <Link href="/" translate="no" className={css.brand}>Joan Solé</Link>
      <a href={`${at}#work`}>Work</a>
      <a href={`${at}#how`}>How I work</a>
      <a href={`${at}#about`}>About</a>
      <a href={`${at}#contact`}>Contact</a>
    </nav>
  );
}
