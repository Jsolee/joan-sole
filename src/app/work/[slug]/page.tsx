import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Film from "@/components/Film";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Pass from "@/components/Pass";
import { bySlug, isFilm, projects, type Film as F, type Img } from "@/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const title = `${p.name} · Joan Solé`;
  return {
    title,
    description: p.line,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.line, url: `https://joan-sole.com/work/${p.slug}`, images: p.strip ? [p.strip.src] : undefined },
  };
}

const span = (m: Img | F) => (m.h > m.w * 1.4 ? "s2" : m.w > m.h * 1.9 ? "s6" : "s3");

// Ten known projects, all prerendered; an unknown slug must answer with a real 404 before anything streams.
export const instant = false;

export default async function Project({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const name = p.short ?? p.name;
  const c = p.cover;
  const wide = c && !isFilm(c) && c.w > c.h * 1.8;

  return (
    <>
      <a className="skip" href="#story">
        Skip to the story
      </a>
      <Nav home={false} />
      <Motion />
      <main className="light">
        <section className={`cover${wide ? " fit" : ""}`} style={{ ["--pb" as string]: p.colors.bg }} aria-labelledby="t">
          {c &&
            (isFilm(c) ? (
              <Film f={c} />
            ) : (
              <Image src={c.src} alt={c.alt} width={c.w} height={c.h} priority sizes="100vw" style={p.slug === "lanit" ? { objectPosition: "50% 30%" } : undefined} />
            ))}
          <div className="t g">
            <p>{p.kind}</p>
            <h1 id="t" translate="no" style={{ fontSize: `clamp(40px, ${Math.min(11, 96 / name.length).toFixed(2)}vw, 190px)` }}>
              {name}
            </h1>
          </div>
        </section>

        <section id="story" className="facts g" aria-label="The project">
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
            {p.status && (
              <div>
                <dt>Status</dt>
                <dd>{p.status}</dd>
              </div>
            )}
          </dl>
          <div>
            <p className="line">{p.line}</p>
            <div className="story">
              <div>
                <h2>The problem</h2>
                <p>{p.problem}</p>
              </div>
              <div>
                <h2>What I did</h2>
                <p>{p.did}</p>
              </div>
              <div>
                <h2>The result</h2>
                <p>{p.result}</p>
              </div>
              {p.links.length > 0 && (
                <div className="golinks">
                  {p.links.map((l, k) => (
                    <a key={l.href} className={`go${k ? " alt" : ""}`} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
          <Pass p={p} strip={false} />
        </section>

        {p.gallery.length > 0 && (
          <section className="gal g" aria-label="Gallery">
            {p.gallery.map((m) => (
              <figure key={m.src} className={span(m)}>
                {isFilm(m) ? <Film f={m} /> : <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 900px) 100vw, 50vw" />}
              </figure>
            ))}
          </section>
        )}

        <Link className="next dark g" href={`/work/${next.slug}`}>
          <span>Next project</span>
          <b translate="no">{next.short ?? next.name} →</b>
        </Link>
      </main>
      <Footer />
    </>
  );
}
