"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

type Act = { slug: string; name: string; kind: string; tier: string };

// The poster: names billed by size. Pointing at one puts its pass in the slot.
export default function Lineup({ acts, passes }: { acts: Act[]; passes: Record<string, ReactNode> }) {
  const [active, setActive] = useState("bitllets");
  const cur = acts.find((a) => a.slug === active)!;
  const tiers = ["t1", "t2", "t3"];

  return (
    <section id="lineup" className="lineup light g" aria-labelledby="lineup-title">
      <div>
        <h2 id="lineup-title">Tonight’s line-up</h2>
        {tiers.map((t) => (
          <ul key={t} className={`tier ${t}`}>
            {acts
              .filter((a) => a.tier === t)
              .map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/work/${a.slug}`}
                    aria-current={a.slug === active ? "true" : undefined}
                    onPointerEnter={() => setActive(a.slug)}
                    onFocus={() => setActive(a.slug)}
                    translate="no"
                  >
                    {a.name}
                  </Link>
                </li>
              ))}
          </ul>
        ))}
      </div>
      <div className="slot">
        <div className="stackp" aria-live="polite">
          {acts.map((a) => (
            <div key={a.slug} data-off={a.slug === active ? undefined : ""} inert={a.slug !== active}>
              {passes[a.slug]}
            </div>
          ))}
        </div>
        <div className="cap">
          <b translate="no">{cur.name}</b>
          <span>{cur.kind}</span>
        </div>
      </div>
    </section>
  );
}
