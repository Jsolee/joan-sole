import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fromSlug, grid, sites, voice } from "@/apps";
import Device from "@/components/Device";
import Film from "@/components/Film";
import { Inside } from "@/components/Inside";
import { Mac } from "@/components/Laptop";
import { bySlug, isFilm, projects, site } from "@/content";
import css from "./case.module.css";

const order = [...grid, voice];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const title = `${p.name}, by Joan Solé`;
  return { title, description: p.line, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title, description: p.line, url: `https://joan-sole.com/work/${p.slug}`, images: ["/og.png"] } };
}

export const dynamicParams = false;

export default async function Project({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) notFound();
  const a = fromSlug(slug), next = order[(order.findIndex((x) => x.k === slug) + 1) % order.length];
  return (
    <main className={css.page} style={{ ["--bg" as string]: a.bg, ["--fg" as string]: a.fg }}>
      <section className={css.top} aria-labelledby="t">
        <nav aria-label="Site"><Link href="/" translate="no">Joan Solé</Link><a href={`mailto:${site.email}`}>Write to me</a></nav>
        <div className={css.what}>
          <h1 id="t" translate="no" style={{ ["--n" as string]: a.name.length }}>{a.name}</h1>
          <p>{p.kind}</p>
          <p>{p.line}</p>
          {p.links.length > 0 && <p className={css.links}>{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</p>}
        </div>
        <div className={css.hold}><Device><Inside k={slug} /></Device></div>
        <dl className={css.facts}>
          <div><dt>My part</dt><dd>{p.role}</dd></div>
          <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          {p.store ? <div><dt>In the store</dt><dd>Since {p.store.since}, for {p.store.devices}</dd></div> : p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
          <div><dt>Year</dt><dd>{p.year}</dd></div>
        </dl>
      </section>
      <section className={css.story} aria-label="The story">
        <div><h2>The problem</h2><p>{p.problem}</p></div>
        <div><h2>What I did</h2><p>{p.did}</p></div>
        <div><h2>How it turned out</h2><p>{p.result}</p></div>
      </section>
      {sites.includes(slug) && <section className={css.web} aria-label={`The ${p.name} website`}><Mac><Image src={`/sites/${slug}.webp`} alt={`The ${p.name} website`} width={1440} height={900} sizes="(max-width: 860px) 92vw, 80vw" /></Mac></section>}
      {p.gallery.length > 0 && (
        <section className={css.gallery} aria-label="More screens">
          {p.gallery.map((m) => <figure key={m.src} style={{ ["--r" as string]: (m.w / m.h).toFixed(3) }}>{isFilm(m) ? <Film f={m} /> : <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={m.w > m.h ? "(max-width: 860px) 92vw, 56vw" : "(max-width: 860px) 60vw, 26vw"} />}</figure>)}
        </section>
      )}
      <Link className={css.next} href={`/work/${next.k}`} style={{ ["--bg" as string]: next.bg, ["--fg" as string]: next.fg, ["--n" as string]: next.name.length }}>
        {next.icon && <Image src={next.icon} alt="" width={256} height={256} sizes="140px" />}
        <span>Next app<b translate="no">{next.name}</b></span>
      </Link>
    </main>
  );
}
