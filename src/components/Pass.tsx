import Image from "next/image";
import type { Project } from "@/content";
import { qrPath } from "@/lib/qr";

export function QR({ text }: { text: string }) {
  const { size, d } = qrPath(text);
  return (
    <div className="qr" aria-hidden>
      <svg viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges">
        <path d={d} fill="#121316" />
      </svg>
    </div>
  );
}

// A project as a pass: brand colours, a strip of real work, the facts, and a code that opens it.
export default function Pass({ p, strip = true }: { p: Project; strip?: boolean }) {
  const main = p.links[0];
  return (
    <article className="pass" style={{ ["--pb" as string]: p.colors.bg, ["--pf" as string]: p.colors.fg }} aria-label={`${p.name} pass`}>
      <div className="ph">
        {p.icon && <Image src={p.icon} alt="" width={32} height={32} />}
        <b translate="no">{p.name}</b>
        <span>{p.status ?? p.year}</span>
      </div>
      {strip && p.strip && (
        <div className="strip">
          <Image src={p.strip.src} alt="" width={p.strip.w} height={p.strip.h} sizes="(max-width: 900px) 90vw, 440px" />
        </div>
      )}
      <dl className="fields">
        <div className="w">
          <dt>What</dt>
          <dd>{p.kind}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{p.roleShort}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{p.year}</dd>
        </div>
        <div className="w">
          <dt>Built with</dt>
          <dd>{p.stack.join(", ")}</dd>
        </div>
      </dl>
      <div className="code">
        {p.qr ? <QR text={p.qr} /> : <div className="nolink">No public link yet</div>}
        <p>
          {main ? (
            <>
              Scan to open, or tap
              <br />
              <a href={main.href} target="_blank" rel="noreferrer">
                {main.label} ↗
              </a>
            </>
          ) : (
            (p.status ?? "Private")
          )}
        </p>
      </div>
    </article>
  );
}
