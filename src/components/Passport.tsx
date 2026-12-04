import { passport, type Stamp } from "@/content";

// A scalloped seal as an SVG mask, built once.
const scallop = (() => {
  const n = 14;
  const pt = (a: number, r: number) => `${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`;
  let d = `M${pt(0, 86)}`;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const s = (Math.PI * 2) / n;
    d += ` Q${pt(a + s / 2, 110)} ${pt(a + s, 86)}`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-6 -6 212 212'><path d='${d}Z'/></svg>`)}")`;
})();

const radius: Record<Stamp["shape"], string> = { round: "50%", rect: "10px", oval: "50% / 50%", scallop: "0" };
const tilts = [-7, 5, -3, 8, -5, 4, -8, 6];

function StampMark({ s, i }: { s: Stamp; i: number }) {
  return (
    <div
      className={`stamp ${s.shape}`}
      style={{ ["--ink-c" as string]: s.ink, ["--rad" as string]: radius[s.shape], ["--r" as string]: `${tilts[i % tilts.length]}deg`, ["--scallop" as string]: scallop, ["--fs" as string]: `${s.figure.length > 9 ? 24 : s.figure.length > 6 ? 30 : 38}px` }}
    >
      <b>{s.figure}</b>
      <span>{s.label}</span>
      <small translate="no">{s.project}</small>
      <em>{s.source}</em>
    </div>
  );
}

// Stamped: the proof, page by page, like a passport that has been through every door.
export default function Passport() {
  return (
    <section id="stamped" className="passport blue g" aria-labelledby="stamped-title">
      <h2 id="stamped-title" className="h2">
        Stamped
      </h2>
      <p className="sub">Figures I measured, each with the project it comes from and how it was measured. No testimonials, no estimates.</p>
      <div className="book">
        {passport.map((pg, p) => (
          <section key={pg.page} className="page" aria-labelledby={`pg-${p}`}>
            <header>
              <h3 id={`pg-${p}`}>{pg.page}</h3>
              <p>{pg.note}</p>
            </header>
            <div className="stamps">
              {pg.stamps.map((s, i) => (
                <StampMark key={s.figure + s.project} s={s} i={i + p * 3} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
