"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/content";

// The App Store shelf: the real icons are the tabs, the real store screens fan out below.
export default function AppShelf({ apps }: { apps: Project[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const key = (e: React.KeyboardEvent) => {
    const last = apps.length - 1;
    const next = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="shelf">
      <div className="icons" role="tablist" aria-label="Apps on the App Store" onKeyDown={key}>
        {apps.map((p, i) => (
          <button
            key={p.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${p.slug}`}
            aria-selected={i === on}
            aria-controls={`app-${p.slug}`}
            tabIndex={i === on ? 0 : -1}
            onClick={() => setOn(i)}
          >
            <Image src={p.icon!} alt="" width={256} height={256} sizes="96px" />
            <b translate="no">{p.short ?? p.name}</b>
            <span>{p.store!.category}</span>
          </button>
        ))}
      </div>

      {apps.map((p, i) => {
        const s = p.store!;
        return (
          <div key={p.slug} id={`app-${p.slug}`} className="app" role="tabpanel" aria-labelledby={`tab-${p.slug}`} tabIndex={0} hidden={i !== on} style={{ ["--pb" as string]: p.colors.bg, ["--pf" as string]: p.colors.fg }}>
            <div className="fan">
              {p.deck!.map((d, j) => (
                <Image key={d.src} src={d.src} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 56vw, 220px" style={{ ["--j" as string]: j }} />
              ))}
            </div>
            <div className="about">
              <h3 translate="no" style={{ ["--len" as string]: p.name.length }}>
                {p.name}
              </h3>
              <p>{s.pitch}</p>
              <dl>
                <div>
                  <dt>Since</dt>
                  <dd>{s.since}</dd>
                </div>
                <div>
                  <dt>Runs on</dt>
                  <dd>{s.devices}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{s.by ? `${p.roleShort} at ${s.by}` : p.roleShort}</dd>
                </div>
                <div>
                  <dt>Built with</dt>
                  <dd>{p.stack.slice(0, 3).join(", ")}</dd>
                </div>
              </dl>
              <div className="acts">
                <a className="get" href={`https://apps.apple.com/app/id${s.id}`} target="_blank" rel="noreferrer">
                  View on the App Store <span aria-hidden>↗</span>
                </a>
                <Link href={`/work/${p.slug}`}>The whole story</Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
