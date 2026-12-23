"use client";

import Image from "next/image";
import { useState } from "react";
import { kit } from "@/content";
import Film from "./Film";
import css from "./home.module.css";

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
    <section id="kit" className={css.kit} aria-labelledby="kit-t">
      <h2 id="kit-t" translate="no">jsolee-kit</h2>
      <div className={css.grail}>
        <p>My holy grail for building with AI</p>
        <p>{kit.body}</p>
      </div>
      <div className={css.cinema}>
        <div className={css.show}><Film key={e.name} f={e.film} /></div>
        <div className={css.pick} role="group" aria-label="Pages made with the kit">
          {kit.examples.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
              <Image src={x.film.poster} alt="" width={1088} height={680} sizes="180px" />
              <span><b translate="no">{x.name}</b>{x.kind}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite">{e.moment} <span>Five invented businesses, five real pages, filmed from the page itself.</span></p>
      </div>
      <ol className={css.steps}>{kit.steps.map((s) => <li key={s.title}><b>{s.title}</b><p>{s.body}</p></li>)}</ol>
      <div className={css.kitFoot}>
        <dl>{kit.figures.map((f) => <div key={f.figure}><dt>{f.figure}</dt><dd>{f.label}</dd></div>)}</dl>
        <div>
          <div className={css.cmd}><code>{kit.install}</code><button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button></div>
          <span className={css.sr} aria-live="polite">{copied ? "Install command copied" : ""}</span>
          <a href={kit.repo} target="_blank" rel="noreferrer">Read it on GitHub</a>
        </div>
      </div>
    </section>
  );
}
