import Link from "next/link";
import { change, disciplines, experience, site, team, type Img } from "@/content";
import { street } from "@/walls";
import MotionToggle from "./MotionToggle";
import css from "./site.module.css";
import Wall from "./Wall";
import { Cut, Slab } from "./Work";

const media: (Img | (typeof disciplines)[number]["media"])[] = [
  disciplines[0].media,
  { src: "/phone/screens/batty-2.webp", w: 640, h: 1391, alt: "Batty, painted by the album cover" },
  { src: "/work/picgenio/editorial.webp", w: 1200, h: 1490, alt: "An editorial shot Picgenio made from one product photo" },
  { src: "/work/fresnel/cyc.webp", w: 1200, h: 1200, alt: "A product set lit in Fresnel" },
  { src: "/work/qusap/tools.webp", w: 1440, h: 900, alt: "A live class in QusAP, as the student and the teacher see it" },
];

export function Do() {
  return (
    <Wall id="do" look={{ wall: "#ffa9c6", letter: "#b3123c" }} className={css.do} aria-labelledby="do-t">
      <h2 id="do-t" data-relief>What I do</h2>
      <ul>
        {disciplines.map((d, i) => (
          <li key={d.title}>
            <Slab m={media[i]} sizes="(max-width: 860px) 92vw, 40vw" />
            <h3>{d.title}</h3>
            <p>{d.body}</p>
            <p className={css.role}>{d.tools}. See it in {d.seen}.</p>
          </li>
        ))}
      </ul>
    </Wall>
  );
}

const tone = (l: string, k: string) => (l.startsWith("+") || l === "Approved" || l.startsWith("Chosen") || l.startsWith("Fix") || l.startsWith("80 students") ? "good" : l.startsWith("-") || l.startsWith("Changes") || l.startsWith("Rejected") || l.startsWith("Blamed") ? "bad" : l.startsWith("#") || (k === "adr" && !l.includes("·")) || l.startsWith("$") ? "lead" : undefined);

export function How() {
  return (
    <Wall id="how" look={{ wall: "#eef1f6", letter: "#1f3bff", cool: true }} className={css.how} aria-labelledby="how-t">
      <header><h2 id="how-t" data-relief>How I work</h2><p>The life of one change, from the decision to the lesson. Each panel is the real thing: the record, the diff, the review.</p></header>
      <ol>
        {change.map((c) => (
          <li key={c.step}>
            {c.artifact.kind === "envs"
              ? <p className={css.envs}>{c.artifact.lines.map((l) => <span key={l} data-panel>{l}</span>)}</p>
              : <div data-panel data-kind={c.artifact.kind} className={css.proof}><pre tabIndex={0} aria-label={`${c.step}, the real artifact`}>{c.artifact.lines.map((l) => <code key={l} data-tone={tone(l, c.artifact.kind)}>{l}</code>)}</pre></div>}
            <h3>{c.title}</h3>
            <p>{c.body}</p>
            <p className={css.stat}>{c.proof}</p>
          </li>
        ))}
      </ol>
      <div className={css.team}>{team.map((t) => <div key={t.title}><h3>{t.title}</h3><p>{t.body}</p></div>)}</div>
    </Wall>
  );
}

const figures = [
  { n: "1,016,588", r: 5.34, t: "Lichess games read to calibrate how Scachs names a mistake", from: "80% to fit, 20% held out" },
  { n: "1,554", r: 3, t: "tests on the walls between clients", from: "bitllets.cat" },
  { n: "0.34 ms", r: 4.4, t: "to check a ticket at the door, p95", from: "La Nit, over 200 scans" },
  { n: "132", r: 1.9, t: "students in class every week", from: "QusAP, since September 2026" },
  { n: "282/s", r: 3, t: "requests that froze a live class. One query per heartbeat fixed it", from: "QusAP, then 80 students with 0 errors on 4% of a core" },
  { n: "0.41 MB", r: 4.4, t: "for a course page that weighed 3.5", from: "QusAP, before and after" },
  { n: "1 day", r: 3, t: "from empty repo to a club’s first version", from: "La Nit: 66 commits, 19 migrations, 605 tests" },
];

export function Numbers() {
  return (
    <Wall look={{ wall: "#ffc917", letter: "#b0094f" }} className={css.num} aria-labelledby="num-t">
      <header><h2 id="num-t">Measured, not estimated</h2><p>Every figure comes from a repo, a test run or a store page.</p></header>
      <ul>{figures.map((f) => <li key={f.n} style={{ ["--n" as string]: f.r }}><b data-relief>{f.n}</b><p>{f.t}</p><p className={css.role}>{f.from}</p></li>)}</ul>
    </Wall>
  );
}

export function Been() {
  return (
    <Wall look={{ wall: "#6fc3f7", letter: "#0b3a86" }} className={css.been} aria-labelledby="been-t">
      <h2 id="been-t" data-relief>Where I’ve been</h2>
      <Cut src="/phone/joan.webp" w={1120} h={1140} alt="Joan Solé" className={css.joan} />
      <ol>{experience.map((e) => <li key={e.org}><p>{e.years}</p><div><h3>{e.org}</h3><p>{e.role}. {e.note}</p></div></li>)}</ol>
    </Wall>
  );
}

export function End() {
  return (
    <Wall id="contact" night look={{ wall: "#3340c4", letter: "#ffc917" }} className={css.end} aria-labelledby="end-t">
      <h2 id="end-t"><a href={`mailto:${site.email}`} data-relief>Write<br />to me</a></h2>
      <i data-lamp aria-hidden />
      <div>
        <p>The sun’s down and I still answer email.</p>
        <a href={`mailto:${site.email}`}>{site.email}</a><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={site.cv}>CV (PDF)</a>
      </div>
      <footer><span translate="no">Joan Solé, Barcelona, 2026</span><MotionToggle /></footer>
    </Wall>
  );
}

export function Next({ slug }: { slug: string }) {
  const n = street[(street.findIndex((s) => s.slug === slug) + 1) % street.length];
  return (
    <Wall look={{ wall: n.wall, letter: n.letter }} className={css.next} aria-label="Next project" style={{ ["--n" as string]: n.em }}>
      <Link href={`/work/${n.slug}`}><span>Next</span><b data-relief translate="no">{n.label}</b></Link>
    </Wall>
  );
}
