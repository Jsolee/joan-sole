"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// a from 2 to 6 and t from 2 to 9, never both 2, so the four answers never collide.
const roll = (prev: { a: number; t: number }) => {
  for (;;) {
    const a = 2 + Math.floor(Math.random() * 5);
    const t = 2 + Math.floor(Math.random() * 8);
    if ((a !== 2 || t !== 2) && (a !== prev.a || t !== prev.t)) return { a, t };
  }
};

const figures = [
  { figure: "132", label: "students every week" },
  { figure: "130", label: "in the room for a live class" },
  { figure: "472", label: "commits since July" },
];

// QusAP: the client work with the most people on it, and its idea working on the page.
export default function Qusap() {
  const [q, setQ] = useState({ a: 2, t: 3 });
  const [pick, setPick] = useState<number | null>(null);
  const v = q.a * q.t;
  const opts = [v + q.a, v, q.a + q.t, v * 2];
  const turn = (q.a + q.t) % 4;
  const shown = [...opts.slice(turn), ...opts.slice(0, turn)];

  return (
    <section id="qusap" className="qs g" aria-labelledby="qs-title" style={{ ["--pb" as string]: "#04170c", ["--pf" as string]: "#f3faf6" }}>
      <div className="qtext">
        <p className="qfor">For a UPC school, in class since September 2026</p>
        <h2 id="qs-title" translate="no">
          QusAP
          <Image src="/work/qusap/brot.webp" alt="" width={600} height={600} sizes="160px" />
        </h2>
        <p className="qline">Instant grading for a whole university course. It replaced a Visual Basic and Access system, and now runs every week for 132 students, with live classes of 130 in the room.</p>
        <dl className="qfig">
          {figures.map((f) => (
            <div key={f.figure}>
              <dt>{f.figure}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
        <div className="acts">
          <Link className="get" href="/work/qusap">
            The whole story
          </Link>
          <a href="https://qusap.com" target="_blank" rel="noreferrer">
            qusap.com <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <div className="qdemo">
        <p className="qtry">Try it: every student gets the same question with their own numbers</p>
        <div className="qcard">
          <p className="qq">
            A car starts from rest and accelerates at <b>{q.a}&nbsp;m/s²</b> for <b>{q.t}&nbsp;s</b>. How fast is it going?
          </p>
          <div className="qopts" role="group" aria-label="Answers">
            {shown.map((o) => (
              <button key={o} type="button" disabled={pick !== null} aria-pressed={pick === o} data-state={pick === null ? undefined : o === v ? "right" : o === pick ? "wrong" : undefined} onClick={() => setPick(o)}>
                {o}&nbsp;m/s
              </button>
            ))}
          </div>
          <div className="qfoot">
            <p aria-live="polite">{pick === null ? "Pick an answer" : pick === v ? "Correct, graded on the spot" : `Not quite: v = a × t = ${v} m/s`}</p>
            <button
              type="button"
              className="qnew"
              onClick={() => {
                setQ(roll);
                setPick(null);
              }}
            >
              New numbers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
