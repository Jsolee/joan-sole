import { change, experience, site, team } from "@/content";
import Roll from "./Roll";

type Step = (typeof change)[number];

function Artifact({ a }: { a: Step["artifact"] }) {
  if (a.kind === "envs")
    return (
      <div className="art" aria-label="Environments">
        <div className="envs">
          {a.lines.map((l, i) => (
            <span key={l} style={{ display: "contents" }}>
              {i > 0 && <i aria-hidden>→</i>}
              <b>{l}</b>
            </span>
          ))}
        </div>
      </div>
    );
  const cls = (l: string, i: number) => {
    if (a.kind === "adr") return i === 0 ? "m" : i === 1 ? "h" : l.startsWith("Chosen") ? "ok" : "";
    if (a.kind === "code") return l.startsWith("$") ? "h" : "";
    if (a.kind === "diff") return l.startsWith("-") ? "del" : l.startsWith("+") ? "add" : "";
    if (a.kind === "review") return l.startsWith("#") ? "h" : l === "Approved" ? "ok" : l.startsWith("Changes") ? "no" : "m";
    if (a.kind === "incident") return i === 0 ? "h" : i === a.lines.length - 1 ? "ok" : "";
    return "";
  };
  return (
    <pre className="art">
      {a.lines.map((l, i) => (
        <span key={i} className={cls(l, i)}>
          {l}
        </span>
      ))}
    </pre>
  );
}

// How I work: the life of one change, each step with the real thing it leaves behind.
export default function HowIWork() {
  return (
    <section id="how" className="how light g" aria-labelledby="how-title">
      <div className="intro">
        <h2 id="how-title" className="h2">
          How I work
        </h2>
        <p>The life of one change, from the decision to the incident report, with the real artifact each step leaves behind.</p>
      </div>
      <Roll>
        {change.map((c, i) => (
          <li key={c.step} className="stub">
            <i aria-hidden>{i + 1}</i>
            <div>
              <p className="s">{c.step}</p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className="proof">{c.proof}</span>
            </div>
            <Artifact a={c.artifact} />
          </li>
        ))}
      </Roll>
      <div className="team">
        {team.map((t) => (
          <div key={t.title}>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </div>
        ))}
      </div>
      <ul className="exp" aria-label="Experience">
        {experience.map((e) => (
          <li key={e.org}>
            <span className="y">{e.years}</span>
            <b translate="no">{e.org}</b>
            <span>{e.role}</span>
            <i>{e.note}</i>
          </li>
        ))}
      </ul>
      <a className="cv" href={site.cv} target="_blank" rel="noopener">
        Full CV, PDF ↗
      </a>
    </section>
  );
}
