"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img, Link } from "@/content";

type Deck = { slug: string; name: string; status: string; screens: Img[]; border: string; label: string; stores: Link[] };

function One({ d }: { d: Deck }) {
  const [top, setTop] = useState(0);
  const n = d.screens.length;
  return (
    <div className="deckwrap">
      <button
        type="button"
        className="deck"
        style={{ ["--bc" as string]: d.border, ["--bt" as string]: d.label }}
        onClick={() => setTop((t) => (t + 1) % n)}
        aria-label={n > 1 ? `${d.name}: show the next screen, ${top + 1} of ${n}` : `${d.name} screen`}
      >
        <div className="stk">
          {d.screens.map((s, j) => {
            const pos = (j - top + n) % n;
            return (
              <Image
                key={s.src}
                src={s.src}
                alt={pos === 0 ? s.alt : ""}
                width={s.w}
                height={s.h}
                sizes="240px"
                style={{ zIndex: n - pos, translate: `${pos * 12}px ${pos * 10}px`, rotate: `${pos * 4}deg` }}
              />
            );
          })}
        </div>
        <p className="lbl">
          <b translate="no">{d.name}</b>
          <span>
            {top + 1} / {n}
          </span>
        </p>
      </button>
      <div className="stores">
        {d.stores.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}

// Apps: real store screens stacked like a deck. A click sends the top one to the back.
export default function Decks({ decks }: { decks: Deck[] }) {
  return (
    <div className="decks">
      {decks.map((d) => (
        <One key={d.slug} d={d} />
      ))}
    </div>
  );
}
