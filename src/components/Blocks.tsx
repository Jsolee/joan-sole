"use client";

import { useEffect, useRef } from "react";
import type { Solo } from "@/blocks/scene";
import css from "./site.module.css";

// The text is the page. The blocks load after it and stay out of the way of a browser that can't draw them.
export default function Blocks({ solo }: { solo?: Solo }) {
  const box = useRef<HTMLDivElement>(null), tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let undo = () => {}, gone = false;
    const root = document.documentElement;
    import("@/blocks/scene").then(({ mount }) => { if (!gone) undo = mount(box.current!, tip.current!, solo); }).catch(() => { root.dataset.nogl = ""; });
    return () => { gone = true; undo(); delete root.dataset.nogl; };
    // The scene is fixed for the life of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div ref={box} className={solo ? css.solo : css.stage} aria-hidden />
      <div ref={tip} className={css.tip} hidden />
    </>
  );
}
