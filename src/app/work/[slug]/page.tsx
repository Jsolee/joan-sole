import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stats } from "@/blocks/layouts";
import { darker } from "@/blocks/scenes";
import Blocks from "@/components/Blocks";
import Film from "@/components/Film";
import Nav from "@/components/Nav";
import site from "@/components/site.module.css";
import { bySlug, call, isFilm, order, projects, type Img } from "@/content";
import css from "./case.module.css";

const websites = ["bitllets", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel"];
const month = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });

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
  const { bg, fg } = p.colors, s = stats(slug), next = order[(order.indexOf(p) + 1) % order.length];
  const from = s && month(s.from), to = s && month(s.to);
  const web: Img[] = websites.includes(slug) ? [{ src: `/sites/${slug}.webp`, w: 1440, h: 900, alt: `The ${p.name} website` }] : [];
  const media = [...web, ...p.gallery], cover = !s && media[0] && !isFilm(media[0]) ? media.shift() as Img : null;
  return (
    <main style={{ "--bg": bg, "--ink": fg } as React.CSSProperties}>
        <Nav />
        <section className={css.top} data-solid aria-labelledby="t">
          {s ? <Blocks solo={{ scene: "mine", slug, bg, ink: fg, on: fg, off: darker(bg) }} /> : cover && <Image className={css.cover} src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} sizes="70vw" loading="eager" />}
          <h1 id="t" translate="no" style={{ "--n": p.name.length } as React.CSSProperties}>{p.name}</h1>
          <p className={css.line}>{p.line}</p>
          {p.links.length > 0 && <p className={site.go}>{p.links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</p>}
          {s && <p className={css.count}><b>{s.n}</b> commits of mine, {s.ai === s.n ? "all" : s.ai} with AI, {from === to ? `in ${from}` : `from ${from} to ${to}`}</p>}
        </section>
        <section className={css.story} data-solid aria-label="The story">
          <dl>
            <div><dt>What it is</dt><dd>{p.kind}</dd></div>
            <div><dt>My part</dt><dd>{p.role}</dd></div>
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
            {p.store ? <div><dt>In the store</dt><dd>Since {p.store.since}, for {p.store.devices}</dd></div> : p.status && <div><dt>Status</dt><dd>{p.status}</dd></div>}
          </dl>
          <div>
            <h2>The problem</h2><p>{p.problem}</p>
            <h2>What I did</h2><p>{p.did}</p>
            <h2>How it turned out</h2><p>{p.result}</p>
          </div>
        </section>
        {media.length > 0 && (
          <section className={css.gallery} data-solid aria-label="Screens">
            {media.map((m) => <figure key={m.src} style={{ "--r": (m.w / m.h).toFixed(3) } as React.CSSProperties}>{isFilm(m) ? <Film f={m} /> : <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={m.w > m.h ? "(max-width: 759px) 92vw, 60vw" : "(max-width: 759px) 46vw, 26vw"} />}</figure>)}
          </section>
        )}
        {slug === "voice" && (
          <section className={css.call} data-solid aria-labelledby="call">
            <h2 id="call">How a call goes</h2>
            <ol>{call.map(([who, said, means]) => <li key={said} data-who={who}><p lang="ca">{said}</p><p>{means}</p></li>)}</ol>
            <p>An example, not a recording.</p>
          </section>
        )}
        <Link className={css.next} data-solid href={`/work/${next.slug}`} style={{ "--bg": next.colors.bg, "--ink": next.colors.fg, "--n": next.name.length } as React.CSSProperties}>
          Next<b translate="no">{next.name}</b>
        </Link>
    </main>
  );
}
