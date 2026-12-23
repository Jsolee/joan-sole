"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Film from "@/components/Film";
import { bySlug, experience, kit, site } from "@/content";
import css from "./phone.module.css";

/* ── a row of real screens you swipe ─────────────────────────────── */
export function Screens({ name, shots, bar, children }: { name: string; shots: string[]; bar?: string; children?: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const n = shots.length + (children ? 1 : 0);
  const to = (i: number) => row.current!.scrollTo({ left: i * row.current!.clientWidth, behavior: "smooth" });
  return (
    <>
      <div ref={row} className={css.row} tabIndex={0} role="group" aria-label={`${name}, ${n} screens`} onScroll={(e) => setOn(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {children && <div className={css.pane}>{children}</div>}
        {shots.map((s, i) => (
          <div key={s} className={css.pane} data-bar={bar && ""} style={{ background: bar }}>
            <Image src={s} alt={`${name}, screen ${i + 1}`} width={640} height={1391} sizes="(max-width: 860px) 100vw, 420px" loading="eager" />
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className={css.dots}>
          {Array.from({ length: n }, (_, i) => <button key={i} type="button" aria-label={`Screen ${i + 1}`} aria-current={i === on || undefined} onClick={() => to(i)} />)}
        </div>
      )}
    </>
  );
}

/* ── Scachs: a real mate in one, with the app's own pieces ───────── */
const start: Record<string, string> = { g8: "bk", f7: "bp", g7: "bp", h7: "bp", a7: "br", b7: "bb", b2: "bq", d1: "wr", g1: "wk", f2: "wp", g2: "wp", h3: "wp", e4: "wn", e3: "wq", c3: "wb", a2: "wp" };
const names: Record<string, string> = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };
export function Puzzle() {
  const [men, setMen] = useState(start);
  const [from, setFrom] = useState<string | null>(null);
  const [say, setSay] = useState("White to move. Mate in one.");
  const done = men.d8 === "wr";
  const tap = (sq: string) => {
    if (done) return;
    if (men[sq]?.[0] === "w") { setFrom(sq === from ? null : sq); return; }
    if (!from) return;
    const { [from]: man, ...rest } = men;
    const mate = from === "d1" && sq === "d8";
    setMen({ ...rest, [sq]: man });
    setFrom(null);
    setSay(mate ? "Checkmate. The pawns shut their own king in." : "Black gets away with that. Try again.");
    if (!mate) setTimeout(() => { setMen(start); }, 900);
  };
  return (
    <div className={css.puzzle}>
      <p className={css.ptitle}>Puzzle</p>
      <p aria-live="polite" data-done={done || undefined}>{say}</p>
      <div className={css.board} role="group" aria-label="Chess board">
        {"87654321".split("").flatMap((r) => "abcdefgh".split("").map((f) => {
          const sq = f + r, m = men[sq];
          return (
            <button key={sq} type="button" data-dark={(f.charCodeAt(0) + +r) % 2 === 0 || undefined} data-from={sq === from || undefined} data-mate={(done && sq === "g8") || undefined} aria-label={`${sq}${m ? `, ${m[0] === "w" ? "white" : "black"} ${names[m[1]]}` : ""}`} onClick={() => tap(sq)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {m && <img src={`/phone/pieces/${m}.webp`} alt="" draggable={false} />}
            </button>
          );
        }))}
      </div>
      <div className={css.pacts}>
        <button type="button" onClick={() => { setSay(done ? "White to move. Mate in one." : "The d-file is open all the way."); if (done) setMen(start); }}>{done ? "Play it again" : "Give me a hint"}</button>
      </div>
      <p className={css.pnote}>The pieces are the app’s own, cut in Blender.</p>
    </div>
  );
}

/* ── Picgenio: one photo in, a campaign out ──────────────────────── */
export function Campaign() {
  const [s, setS] = useState<"in" | "busy" | "out">("in");
  useEffect(() => { if (s !== "busy") return; const t = setTimeout(() => setS("out"), 1500); return () => clearTimeout(t); }, [s]);
  return (
    <div className={css.campaign} data-s={s}>
      <p>{s === "out" ? "One photo, one campaign" : "Your product photo"}</p>
      <div className={css.stack}>
        <Image src="/work/picgenio/original.webp" alt="The armchair photo a shop uploads" width={1000} height={1000} sizes="400px" />
        <Image src="/work/picgenio/scene.webp" alt="The same armchair in a living room" width={1289} height={1600} sizes="400px" />
        <Image src="/work/picgenio/editorial.webp" alt="An editorial shot with two of the armchairs" width={1200} height={1490} sizes="300px" />
        <Image src="/work/picgenio/social.webp" alt="The armchair as a social post on a phone" width={1000} height={746} sizes="300px" />
      </div>
      <button type="button" disabled={s === "busy"} onClick={() => setS(s === "out" ? "in" : "busy")}>{s === "in" ? "Make the campaign" : s === "busy" ? "Lighting the set" : "Start over"}</button>
    </div>
  );
}

/* ── the council's voice agent, as a call ────────────────────────── */
const call: [0 | 1, string, string][] = [
  [0, "Bon dia! Quin moble hem de recollir?", "Good morning! What are we picking up?"],
  [1, "Un sofà i un matalàs.", "A sofa and a mattress."],
  [0, "A quin carrer?", "Which street?"],
  [1, "Calle San Carlos, 12.", "She says it in Spanish"],
  [0, "Carrer de Sant Carles, 12. Dijous al matí hi ha lloc.", "It finds the street in Catalan, and a free slot"],
  [1, "Perfecte, gràcies!", "Perfect, thanks!"],
];
export function Call() {
  const [n, setN] = useState(0);
  useEffect(() => { if (!n || n >= call.length) return; const t = setTimeout(() => setN(n + 1), 1500); return () => clearTimeout(t); }, [n]);
  return (
    <div className={css.call}>
      <p className={css.who}>Bulky waste pickup</p>
      <p>{n ? (n >= call.length ? "Call ended, pickup booked" : "On the phone") : "Santa Coloma de Gramenet"}</p>
      <div className={css.lines} aria-live="polite">
        {!n && (
          <div className={css.sofa}>
            <svg viewBox="0 0 200 110" aria-hidden><path d="M34 62V30a18 18 0 0 1 18-18h96a18 18 0 0 1 18 18v32Z" fill="#ff8a5c" /><path d="M100 14v50" stroke="#c9552a" strokeWidth="4" /><path d="M40 58h58v26H40ZM102 58h58v26h-58Z" fill="#ffb08a" /><path d="M14 50a14 14 0 0 1 28 0v34h116V50a14 14 0 0 1 28 0v40a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z" fill="#e36a3a" /><path d="M30 98v8M170 98v8" stroke="#5a2410" strokeWidth="8" strokeLinecap="round" /></svg>
            <span>An old sofa, and nobody at the counter. Call and listen in.</span>
          </div>
        )}
        {call.slice(0, n).map(([me, a, b]) => <p key={a} data-me={me || undefined}><span lang="ca">{a}</span><small>{b}</small></p>)}
      </div>
      <p className={css.ex}>An example call, so you can see how it goes.</p>
      <button type="button" data-on={(n > 0 && n < call.length) || undefined} onClick={() => setN(n > 0 && n < call.length ? 0 : 1)} aria-label={n > 0 && n < call.length ? "Hang up" : "Start the call"}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .700-.2 1z" fill="currentColor" /></svg>
      </button>
    </div>
  );
}

/* ── a wallet pass from La Nit ───────────────────────────────────── */
export function Wallet() {
  return (
    <div className={css.wallet}>
      <p>Wallet</p>
      <Image src="/work/lanit/pass.webp" alt="A La Nit general ticket as a wallet pass" width={1125} height={432} sizes="380px" />
      <div className={css.pass}>
        <dl><div><dt>Ticket</dt><dd>General</dd></div><div><dt>Doors</dt><dd>23:30</dd></div></dl>
        <Image src="/work/lanit/crowd.webp" alt="A packed night at La Nit" width={1400} height={2100} sizes="380px" />
      </div>
    </div>
  );
}

/* ── Messages: ask, and Joan answers ─────────────────────────────── */
const qa: [string, string[]][] = [
  ["What are you working on?", ["AI products at TheEtailers: Traingenio turns a manual into a course, Picgenio turns a photo into a campaign.", "At night, bitllets.cat. I’m a co-founder."]],
  ["Where have you worked?", experience.slice(0, 4).map((e) => `${e.org}, ${e.years}. ${e.role}.`)],
  ["What do you build with?", ["TypeScript, Next.js and Postgres most days. Swift for the apps, Expo when it has to be on Android too.", "Row-level security before anything else."]],
  ["How do you use AI?", ["With Claude Code, on a leash: it reads my notes first and hooks stop it from skipping tests.", "And with jsolee-kit, the open-source kit I wrote so interfaces don’t come out looking machine-made."]],
  ["Can I hire you?", [`Write to me: ${site.email}`]],
];
export function Chat() {
  const [log, setLog] = useState<[0 | 1, string][]>([[0, "Hi, I’m Joan. Ask me something."]]);
  const [asked, setAsked] = useState<string[]>([]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { const b = end.current; if (b) b.scrollTop = b.scrollHeight; }, [log]);
  const ask = (q: string, a: string[]) => {
    setAsked((x) => [...x, q]);
    setLog((l) => [...l, [1, q]]);
    a.forEach((t, i) => setTimeout(() => setLog((l) => [...l, [0, t]]), 500 + i * 650));
  };
  const left = qa.filter(([q]) => !asked.includes(q));
  return (
    <div className={css.chat}>
      <header><Image src="/avatar.webp" alt="" width={64} height={64} /><b translate="no">Joan</b></header>
      <div ref={end} className={css.log} aria-live="polite">
        {log.map(([me, t], i) => <p key={i} data-me={me || undefined}>{t.includes("@") ? <a href={`mailto:${site.email}`}>{t}</a> : t}</p>)}
      </div>
      <div className={css.asks}>
        {left.slice(0, 3).map(([q, a]) => <button key={q} type="button" onClick={() => ask(q, a)}>{q}</button>)}
        {!left.length && <a href={`mailto:${site.email}`}>Carry on by email</a>}
      </div>
    </div>
  );
}

export function Kit() {
  return (
    <div className={css.kit}>
      <p translate="no">jsolee-kit</p>
      {kit.examples.map((e) => <figure key={e.name}><Film f={e.film} /><figcaption><b>{e.name}</b> {e.kind}</figcaption></figure>)}
    </div>
  );
}

const s = (k: string, n = 4) => Array.from({ length: n }, (_, i) => `/phone/screens/${k}-${i + 1}.webp`);
export function Inside({ k }: { k: string }) {
  switch (k) {
    case "scachs": return <Screens name="Scachs" shots={["/work/scachs/store-1.webp", "/work/scachs/store-3.webp", "/work/scachs/store-4.webp"]}><Puzzle /></Screens>;
    case "picgenio": return <Campaign />;
    case "voice": return <Call />;
    case "chat": return <Chat />;
    case "kit": return <Kit />;
    case "lanit": return <Screens name="La Nit" bar="#0e0e0e" shots={["/sites/lanit-m.webp"]}><Wallet /></Screens>;
    case "most": return <Screens name="MOST" bar="#13020a" shots={["/sites/most-m.webp"]} />;
    case "qusap": return <Screens name="QusAP" bar="#f7fcf8" shots={["/work/qusap/phone.webp"]} />;
    case "fresnel": return <Screens name="Fresnel" bar="#0b0907" shots={["/sites/fresnel-m.webp"]}><div className={css.film}><Film f={bySlug.fresnel.film!} /></div></Screens>;
    default: return <Screens name={bySlug[k].name} shots={s(k)} />;
  }
}
