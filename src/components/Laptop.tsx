"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { sites } from "@/apps";
import { bySlug } from "@/content";
import css from "./home.module.css";

export const Mac = ({ children }: { children: React.ReactNode }) => (
  <div className={css.mac}><div className={css.lid}>{children}</div><div className={css.base} aria-hidden /></div>
);
const url = (k: string) => bySlug[k].links.find((l) => !/App Store|Google/.test(l.label))!;

export default function Laptop() {
  const [on, setOn] = useState(0);
  const p = bySlug[sites[on]];
  const key = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const n = (on + d + sites.length) % sites.length;
    setOn(n);
    document.getElementById(`t-${sites[n]}`)?.focus();
  };
  return (
    <section id="web" className={css.web} aria-labelledby="web-t">
      <div className={css.webHead}>
        <h2 id="web-t">And on bigger screens</h2>
        <div className={css.tabs} role="tablist" aria-label="Websites" onKeyDown={key}>
          {sites.map((k, i) => <button key={k} id={`t-${k}`} type="button" role="tab" aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} translate="no">{bySlug[k].name}</button>)}
        </div>
      </div>
      <Mac>
        <div className={css.urlbar}><i /><i /><i /><a href={url(p.slug).href} target="_blank" rel="noreferrer">{url(p.slug).href.replace("https://", "")}</a></div>
        <div className={css.pages}>{sites.map((k, i) => <Image key={k} src={`/sites/${k}.webp`} alt={i === on ? `The ${bySlug[k].name} website` : ""} width={1440} height={900} sizes="(max-width: 860px) 92vw, 80vw" data-on={i === on || undefined} />)}</div>
      </Mac>
      <div className={css.webFoot} key={p.slug} role="tabpanel" aria-labelledby={`t-${p.slug}`}>
        <p>{p.line}</p>
        <p><Link href={`/work/${p.slug}`}>Read the case</Link><a href={url(p.slug).href} target="_blank" rel="noreferrer">Visit the site</a></p>
      </div>
    </section>
  );
}
