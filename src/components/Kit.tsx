"use client";

import Image from "next/image";
import { useState } from "react";
import { kit } from "@/content";
import Film from "./Film";
import css from "./site.module.css";
import Wall from "./Wall";

export default function Kit() {
  const [on, setOn] = useState(1);
  const [copied, setCopied] = useState(false);
  const e = kit.examples[on];
  const copy = async () => {
    await navigator.clipboard.writeText(kit.install);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <Wall id="kit" look={{ wall: "#2a5cf5", letter: "#fff8ea", panel: "#cfdcff" }} className={css.kit} aria-labelledby="kit-t">
      <h2 id="kit-t" translate="no" data-relief>jsolee-kit</h2>
      <div className={css.grail}>
        <p>My holy grail for building with AI</p>
        <p>{kit.body}</p>
      </div>
      <div className={css.show}>
        <div data-panel className={css.slab} style={{ aspectRatio: "1088 / 680" }}><Film key={e.name} f={e.film} /></div>
        <p aria-live="polite"><b translate="no">{e.name}.</b> {e.moment}</p>
      </div>
      <div className={css.pick} role="group" aria-label="Pages made with the kit">
        {kit.examples.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            <span data-panel className={css.slab}><Image src={x.film.poster} alt="" width={1088} height={680} sizes="200px" /></span>
            <span><b translate="no">{x.name}</b>{x.kind}</span>
          </button>
        ))}
        <p>Five invented businesses, five real pages, filmed from the page itself.</p>
      </div>
      <ol className={css.steps}>{kit.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
      <div className={css.cmd}>
        <code tabIndex={0}>{kit.install}</code>
        <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
        <a href={kit.repo} target="_blank" rel="noreferrer">Read it on GitHub</a>
        <span role="status" className={css.sr}>{copied ? "Install command copied" : ""}</span>
      </div>
    </Wall>
  );
}
