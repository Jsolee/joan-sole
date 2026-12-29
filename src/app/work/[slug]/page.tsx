import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Next } from "@/components/Sections";
import css from "@/components/site.module.css";
import Wall from "@/components/Wall";
import { site as webOf, Slab, Wave } from "@/components/Work";
import { bySlug, projects, site, type Film, type Img } from "@/content";
import { wallOf } from "@/walls";

const web = ["bitllets", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel"];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const title = `${p.name}, by Joan Solé`;
  return { title, description: p.line, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title, description: p.line, url: `https://joan-sole.com/work/${p.slug}`, images: [{ url: `/og/${p.slug}.jpg`, width: 1200, height: 630, alt: `${p.name} in relief on a painted wall` }] } };
}

export const dynamicParams = false;

export default async function Project({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!bySlug[slug]) notFound();
  const p = wallOf(slug), tall = (m: Img | Film) => m.h > m.w * 1.2;
  const front = web.includes(slug) ? [webOf(slug, p.name)] : p.gallery.filter(tall).slice(0, 2);
  const rest = p.gallery.filter((m) => !front.includes(m as Img) && m.src !== "/work/qusap/brot.webp" && m.src !== "/work/most/mascot.webp");
  return (
    <main>
      <Wall look={{ wall: p.wall, letter: p.letter, cool: slug === "voice" }} className={css.page} style={{ ["--n" as string]: p.em }} aria-labelledby="t">
        <nav aria-label="Site"><Link href="/" translate="no">Joan Solé</Link><a href={`mailto:${site.email}`}>Write to me</a></nav>
        <h1 id="t" translate="no" data-relief>{p.label}</h1>
        <div className={css.lead}>
          <div>
            <p>{p.line}</p>
            {p.links.length > 0 && <p className={css.go}>{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</p>}
            <dl className={css.facts}>
              <div><dt>My part</dt><dd>{p.role}</dd></div>
              <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
              {p.store ? <div><dt>In the store</dt><dd>Since {p.store.since}, for {p.store.devices}</dd></div> : p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
              <div><dt>What it is</dt><dd>{p.kind}, {p.year}</dd></div>
            </dl>
          </div>
          <div className={css.front}>
            {slug === "voice" && <Wave />}
            {front.map((m) => <Slab key={m.src} m={m} tall={tall(m)} sizes="(max-width: 860px) 92vw, 54vw" />)}
          </div>
        </div>
        <div className={css.story}>
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>What I did</h2><p>{p.did}</p></div>
          <div><h2>How it turned out</h2><p>{p.result}</p></div>
        </div>
        {rest.length > 0 && <div className={css.shots}>{rest.map((m) => <Slab key={m.src} m={m} sizes="(max-width: 860px) 92vw, 40vw" />)}</div>}
      </Wall>
      <Next slug={slug} />
    </main>
  );
}
