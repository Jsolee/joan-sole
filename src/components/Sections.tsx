import Image from "next/image";
import { fromSlug } from "@/apps";
import { change, disciplines, experience, isFilm, site, team } from "@/content";
import Film from "./Film";
import css from "./home.module.css";
import MotionToggle from "./MotionToggle";
import { Panot } from "./Phone";

const face = ["lanit", "scachs", "picgenio", "batty", "bitllets"];

/* What I do: the app switcher, every open app a real picture */
export function Do() {
  return (
    <section id="do" className={css.do} aria-labelledby="do-t">
      <h2 id="do-t">What I do</h2>
      <ul tabIndex={0} aria-label="Swipe through what I do">
        {disciplines.map((d, i) => (
          <li key={d.title}>
            <p className={css.app}><Image src={fromSlug(face[i]).icon} alt="" width={256} height={256} sizes="48px" /><b>{d.title}</b></p>
            <div className={css.card}>{isFilm(d.media) ? <Film f={d.media} /> : <Image src={d.media.src} alt={d.media.alt} width={d.media.w} height={d.media.h} sizes="(max-width: 860px) 74vw, 24vw" />}</div>
            <p>{d.body}</p>
            <p className={css.tools}><b>See it in {d.seen}.</b> {d.tools}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* How I work: one change, told by the notifications it leaves */
const tone = (l: string, k: string) => (l.startsWith("+") || l === "Approved" || l.startsWith("Chosen") || l.startsWith("Fix") || l.startsWith("80 students") ? "good" : l.startsWith("-") || l.startsWith("Changes") || l.startsWith("Rejected") || l.startsWith("Blamed") ? "bad" : l.startsWith("#") || (k === "adr" && !l.includes("·")) || l.startsWith("$") ? "lead" : undefined);
const glyph: Record<string, React.ReactNode> = {
  Decide: <path d="M7 3h7l4 4v14H7ZM10 11h6M10 15h6" />,
  Branch: <path d="M7 5v14M7 14c7 0 10-2 10-7M7 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M17 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0" />,
  Test: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />,
  Review: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />,
  Ship: <path d="M12 3c4 3 5 7 5 11H7c0-4 1-8 5-11ZM7 14l-3 4h4M17 14l3 4h-4M12 18v3M12 9v1" />,
  Learn: <path d="M12 4a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10ZM10 21h4" />,
};
const dye = ["#ff5636", "#7a4dff", "#13a35b", "#1469e8", "#0a1f4d", "#d98a00"];

export function How() {
  return (
    <section id="how" className={css.how} aria-labelledby="how-t">
      <Panot id="how" />
      <header><h2 id="how-t">How I work</h2><p>The life of one change, told by the notifications it leaves. Each one shows the real thing: the decision, the diff, the review.</p></header>
      <ol>
        {change.map((c, i) => (
          <li key={c.step}>
            <p className={css.note}><i style={{ background: dye[i] }}><svg viewBox="0 0 24 24" aria-hidden>{glyph[c.step]}</svg></i><b>{c.step}</b><span>{c.proof}</span></p>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            {c.artifact.kind === "envs"
              ? <p className={css.envs}>{c.artifact.lines.map((l) => <span key={l}>{l}</span>)}</p>
              : <pre tabIndex={0} aria-label={`${c.step}, the real artifact`}>{c.artifact.lines.map((l) => <code key={l} data-tone={tone(l, c.artifact.kind)}>{l}</code>)}</pre>}
          </li>
        ))}
      </ol>
      <div className={css.team}>{team.map((t) => <div key={t.title}><h3>{t.title}</h3><p>{t.body}</p></div>)}</div>
    </section>
  );
}

/* Measured: widgets where the drawing is the number */
const Dots = ({ n, w, on = n, r = 0.34 }: { n: number; w: number; on?: number; r?: number }) => (
  <svg viewBox={`0 0 ${w} ${Math.ceil(n / w)}`} aria-hidden>
    <path d={Array.from({ length: n }, (_, i) => `M${(i % w) + 0.5 - r} ${Math.floor(i / w) + 0.5}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).slice(0, on).join("")} fill="currentColor" />
    {on < n && <path d={Array.from({ length: n - on }, (_, j) => { const i = j + on; return `M${(i % w) + 0.5 - r} ${Math.floor(i / w) + 0.5}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; }).join("")} fill="none" stroke="currentColor" strokeWidth=".07" />}
  </svg>
);
const W = ({ c, n, t, from, children, wide }: { c: [string, string]; n: string; t: string; from: string; children?: React.ReactNode; wide?: boolean }) => (
  <li data-wide={wide || undefined} style={{ background: c[0], color: c[1] }}><div className={css.pic}>{children}</div><b>{n}</b><p>{t}</p><small>{from}</small></li>
);
export function Numbers() {
  return (
    <section className={css.num} aria-labelledby="num-t">
      <header><h2 id="num-t">Measured, not estimated</h2><p>Every figure comes from a repo, a test run or a store page. The dots are counted, too.</p></header>
      <ul>
        <W wide c={["#0a1f4d", "#fff"]} n="5 apps" t="on the App Store in under four weeks" from="App Store listings, November and December 2026"><div className={css.five}>{["scachs", "batty", "bitllets", "traingenio", "rebost"].map((k) => <Image key={k} src={fromSlug(k).icon} alt={fromSlug(k).name} width={256} height={256} sizes="110px" />)}</div></W>
        <W c={["#a7ff9c", "#062b0d"]} n="1,554" t="tests on the walls between clients" from="bitllets.cat, one dot each"><Dots n={1554} w={56} /></W>
        <W c={["#13803f", "#fff"]} n="0.34 ms" t="per scan at the door, p95" from="La Nit, over 200 scans"><svg viewBox="0 0 100 60" aria-hidden><circle cx="50" cy="30" r="26" fill="#fff" /><path d="m38 30 9 9 16-18" fill="none" stroke="#13803f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg></W>
        <W c={["#d90812", "#fff"]} n="5 of 5" t="tickets sold when 20 buyers race for 5 places" from="La Nit, concurrency test on Postgres"><Dots n={20} w={10} on={5} /></W>
        <W c={["#7fdc9f", "#04170c"]} n="132" t="students in class every week" from="QusAP, since September 2026"><Dots n={132} w={22} /></W>
        <W wide c={["#fff", "#0a1f4d"]} n="282 a second" t="requests that froze a live class. One query per heartbeat fixed it" from="QusAP, then a load test with 80 students: 0 errors on 4% of a core"><svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden><path d="M0 56C40 56 60 50 80 30S110 4 130 5L176 4L184 56H300V60H0Z" fill="#ff5636" /><path d="M184 55H300" stroke="#13a35b" strokeWidth="4" /></svg></W>
        <W wide c={["#6d3df5", "#fff"]} n="1,016,588" t="Lichess games read to calibrate how Scachs names a mistake" from="Scachs, 80% to fit and 20% held out"><div className={css.men}>{["wk", "bq", "wr", "bb", "wn", "bp", "wq"].map((m) => <Image key={m} src={`/phone/pieces/${m}.webp`} alt="" width={384} height={384} sizes="110px" />)}</div></W>
        <W c={["#dcff4f", "#141a00"]} n="0.41 MB" t="course page, down from 3.5 MB" from="QusAP, before and after"><svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden><rect y="6" width="100" height="22" rx="4" fill="none" stroke="currentColor" strokeWidth="1.500" /><rect y="34" width="11.700" height="22" rx="3" fill="currentColor" /></svg></W>
        <W c={["#ffcf3f", "#3a2500"]} n="1 day" t="from empty repo to a club’s first version" from="La Nit: 66 commits, 19 migrations, 605 tests"><Dots n={66} w={11} /></W>
      </ul>
    </section>
  );
}

export function End() {
  return (
    <section id="contact" className={css.end} aria-labelledby="end-t">
      <div className={css.hello}>
        <Image src="/phone/joan.webp" alt="Joan Solé" width={1120} height={1140} sizes="(max-width: 860px) 80vw, 40vw" />
        <div>
          <h2 id="end-t">Got something that should be on this phone?</h2>
          <a href={`mailto:${site.email}`}>Write to me</a>
          <p><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={site.cv}>CV (PDF)</a></p>
        </div>
      </div>
      <h3>Where I’ve been</h3>
      <ol>{experience.map((e) => <li key={e.org}><b>{e.org}</b><span>{e.years}</span><p>{e.role}. {e.note}</p></li>)}</ol>
      <footer><span>Joan Solé, Barcelona, 2026</span><MotionToggle /></footer>
    </section>
  );
}
