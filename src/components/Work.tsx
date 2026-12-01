import { featured, type Project } from "@/content";
import { PicgenioDemo, QusapDemo, TraingenioDemo } from "./Demos";
import { Ticket } from "./Previews";

const demos = { picgenio: PicgenioDemo, qusap: QusapDemo, traingenio: TraingenioDemo, ticket: Ticket };

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      <header className="gutter pb-12 pt-24 md:pb-20 md:pt-32">
        <h2 id="work-title" data-reveal className="font-display text-[clamp(3.5rem,13vw,13rem)] font-medium leading-[0.86] tracking-[-0.02em]">
          Selected work
        </h2>
      </header>

      <div>
        {featured.map((p, i) => (
          <Card key={p.slug} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <article data-stack-card className="relative md:sticky md:top-0 md:h-[100dvh]" style={{ zIndex: i + 1 }}>
      <div
        data-stack-inner
        className="relative flex h-full origin-top flex-col overflow-hidden rounded-t-[1.75rem] border-t border-line bg-paper-2 md:rounded-t-[2.5rem]"
      >
        <div data-stack-shade className="pointer-events-none absolute inset-0 z-20 bg-paper opacity-0" />

        <div className="gutter relative grid flex-1 grid-rows-[auto_1fr] gap-8 pb-8 pt-8 md:grid-rows-[auto_minmax(0,1fr)] md:gap-8 md:pb-14 md:pt-20">
          <div className="grid items-end gap-5 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 translate="no" className="font-display text-[clamp(3rem,min(8.5vw,14dvh),8.5rem)] font-medium leading-[0.9] tracking-[-0.02em]">
                {p.title}
              </h3>
            </div>
            <div className="space-y-4 md:col-span-4 md:col-start-9">
              <p className="max-w-[34ch] text-lg leading-snug md:text-xl">{p.summary}</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="press lift group inline-flex items-center gap-3 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper"
                  >
                    Visit {new URL(p.url).hostname.replace("www.", "")}
                    <Arrow />
                  </a>
                )}
                <span className="text-sm text-mute">
                  {p.role}, {p.kind}, {p.year}
                </span>
              </div>
            </div>
          </div>

          <div className="grid min-h-0 gap-8 md:grid-cols-12 md:gap-10">
            <div className="flex min-h-0 flex-col justify-between gap-6 md:col-span-4 md:max-lg:col-span-5">
              <ul className="space-y-4 text-[0.95rem] leading-relaxed text-ink-soft md:[@media(max-height:820px)]:space-y-3 md:[@media(max-height:820px)]:text-[0.85rem]">
                {p.notes.map((n, j) => (
                  <li key={j} className={j > 2 ? "md:[@media(max-height:740px)]:hidden" : ""}>
                    {n}
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-mute">{p.stack.join(", ")}</p>
            </div>

            <div className="relative max-md:order-first md:col-span-8 md:min-h-0 md:max-lg:col-span-7">
              <Media p={p} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Media({ p }: { p: Project }) {
  const Demo = demos[p.visual];
  return (
    <div
      data-clip
      className="absolute inset-0 overflow-hidden rounded-xl border border-line shadow-[0_8px_40px_rgba(0,0,0,0.08)] max-md:relative max-md:aspect-[16/11]"
    >
      <Demo />
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-3.5 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}
