import Image from "next/image";
import Link from "next/link";
import { scenes, type SceneName } from "@/blocks/scenes";
import Blocks from "@/components/Blocks";
import Film from "@/components/Film";
import MotionToggle from "@/components/MotionToggle";
import Nav from "@/components/Nav";
import css from "@/components/site.module.css";
import { bySlug, call, experience, isFilm, kit, more, site, steps, work, type Link as To } from "@/content";

const Go = ({ slug, links }: { slug?: string; links: To[] }) => (
  <p className={css.go}>
    {slug && <Link href={`/work/${slug}`}>How I built it</Link>}
    {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
  </p>
);

/** One stretch of scroll over the blocks. Its colours and picture only show where WebGL doesn't. */
function Scene({ name, id, className = "", tall, children }: { name: SceneName; id?: string; className?: string; tall?: number; children: React.ReactNode }) {
  const { bg, ink } = scenes[name];
  return (
    <section id={id} data-s={name} className={css.scene} style={{ "--bg": bg, "--ink": ink, "--still": `url(/blocks/${name}.webp)`, "--tall": tall } as React.CSSProperties}>
      <div className={`${css.in} ${className}`}>{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to the work</a>
      <Blocks />
      <Nav home />
      <main className={css.main}>
        <Scene name="days" className={css.hero}>
          <h1><span translate="no">Joan Solé</span><br />Fullstack developer</h1>
          <p className={css.lead}>Every block is one of my 3,273 commits, on the day I made it. The green ones were built with AI. Touch one to see its day.</p>
          <Go links={[{ label: "Write to me", href: `mailto:${site.email}` }, { label: "My CV", href: site.cv }]} />
        </Scene>

        <Scene name="split" id="how">
          <h2>The big one is me with AI</h2>
          <p className={css.lead}>2,777 commits are co-signed by Claude and 496 are mine alone. Since June it’s been nine in every ten. I decide what gets built, my agents write it with me, and I answer for every line.</p>
        </Scene>
        {steps.map((s) => (
          <Scene key={s.scene} name={s.scene} tall={1.4} className={css.step}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <pre data-kind={s.kind} data-by={s.by} tabIndex={0} aria-label={s.title}>{s.artifact.map((l, i) => <code key={i} data-sign={/^[+-]/.exec(l)?.[0]}>{l || " "}</code>)}</pre>
            <p className={css.proof}><b>{s.figure}</b> {s.proof}</p>
          </Scene>
        ))}

        <section className={`${css.solid} ${css.kit}`} data-solid aria-labelledby="kit">
          <h2 id="kit"><span translate="no">jsolee-kit</span>, my holy grail for building with AI</h2>
          <p>{kit.body}</p>
          {kit.examples.map((e) => <figure key={e.name}><Film f={e.film} /><figcaption><b translate="no">{e.name}</b> {e.moment}</figcaption></figure>)}
          <div className={css.go}><a href={kit.repo}>See jsolee-kit on GitHub</a><MotionToggle /></div>
        </section>

        {work.map((w, i) => {
          const p = bySlug[w.slug];
          return (
            <Scene key={w.scene} name={w.scene} id={i ? undefined : "work"} tall={w.shots.length ? undefined : 1.45} className={w.side === "right" ? css.right : ""}>
              {w.shots.length > 0 && <div className={css.shots}>{w.shots.map((m) => <Image key={isFilm(m) ? m.poster : m.src} src={isFilm(m) ? m.poster : m.src} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 759px) 110px, 220px" />)}</div>}
              <h2>{w.title ?? <span translate="no">{p.name}</span>}</h2>
              <p className={w.shots.length ? undefined : css.lead}>{w.text}</p>
              {w.shots.length > 0 && <p className={css.stack}>{p.stack.join(", ")}</p>}
              {w.shots.length > 0 && <Go slug={w.slug} links={p.links} />}
            </Scene>
          );
        })}

        <section className={`${css.solid} ${css.more}`} data-solid aria-labelledby="more">
          <h2 id="more">And six more</h2>
          <ul>
            {more.map((m) => (
              <li key={m.slug} data-wide={m.w === m.h || undefined}>
                <Link href={`/work/${m.slug}`}>
                  <span className={css.box} style={{ background: bySlug[m.slug].colors.bg }}><Image src={m.src} alt="" width={m.w} height={m.h} sizes="(max-width: 759px) 45vw, 20vw" /></span>
                  <b translate="no">{bySlug[m.slug].name}</b>
                </Link>
                <p>{m.line}</p>
              </li>
            ))}
            <li>
              <Link href="/work/voice">
                <span className={css.said} lang="ca" style={{ background: bySlug.voice.colors.bg }}>{call[0][1]}</span>
                <b>{bySlug.voice.name}</b>
              </Link>
              <p>No screen: people phone it to book a bulky-waste pickup. In testing</p>
            </li>
          </ul>
        </section>

        <section className={`${css.solid} ${css.about}`} data-solid id="about" aria-labelledby="me">
          <h2 id="me">I like owning the whole thing</h2>
          <div>
            <p>From the first sketch to the night it goes live. I study Computer Engineering at UPC in Barcelona, and I work in Catalan, Spanish and English.</p>
            <p>TypeScript, React, Next.js, Node and Postgres most days. Swift for the iPhone, Expo when Android matters too, and Rust when it has to be fast.</p>
          </div>
          <table>
            <tbody>{experience.map((e) => <tr key={e.org}><td>{e.years}</td><th scope="row" translate="no">{e.org}</th><td>{e.role}</td><td>{e.note}</td></tr>)}</tbody>
          </table>
        </section>

        <Scene name="next" id="contact" tall={1}>
          <h2>The next block could be yours</h2>
          <p className={css.lead}>Tell me what you want to build.</p>
          <p className={css.mail}><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <div className={css.go}><a href={site.linkedin}>LinkedIn</a><a href={site.github}>GitHub</a><a href={site.cv}>My CV</a><MotionToggle /></div>
          <p className={css.small}>Counted on 29 December 2026: my own commits in every repository on my computer, each one once.</p>
        </Scene>
      </main>
    </>
  );
}
