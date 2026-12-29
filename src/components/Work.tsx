import Image from "next/image";
import Link from "next/link";
import { isFilm, type Film as F, type Img } from "@/content";
import { wallOf } from "@/walls";
import Film from "./Film";
import css from "./site.module.css";
import Wall from "./Wall";

// A picture or a film standing off the wall, with real thickness and a real shadow.
export function Slab({ m, className, tall, sizes = "(max-width: 860px) 60vw, 30vw" }: { m: Img | F; className?: string; tall?: boolean; sizes?: string }) {
  return <div data-panel data-tall={tall || undefined} className={`${css.slab} ${className ?? ""}`} style={{ aspectRatio: `${m.w} / ${m.h}`, ["--r" as string]: (m.w / m.h).toFixed(3) }}>{isFilm(m) ? <Film f={m} /> : <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={sizes} />}</div>;
}
// A cut-out: the silhouette itself is extruded.
export function Cut({ src, w, h, alt = "", className }: { src: string; w: number; h: number; alt?: string; className?: string }) {
  return <Image data-relief className={className} src={src} alt={alt} width={w} height={h} sizes="(max-width: 860px) 50vw, 26vw" />;
}
export const site = (k: string, name: string): Img => ({ src: `/sites/${k}.webp`, w: 1440, h: 900, alt: `The ${name} website` });
const screen = (k: string, n: number, alt: string, w = 640, h = 1391): Img => ({ src: `/phone/screens/${k}-${n}.webp`, w, h, alt });

function Facade({ k, className, children }: { k: string; className?: string; children: React.ReactNode }) {
  const p = wallOf(k);
  return (
    <Wall look={{ wall: p.wall, letter: p.letter, cool: k === "voice" }} className={`${css.facade} ${className ?? ""}`} aria-label={p.name} style={{ ["--n" as string]: p.em }}>
      <h2 translate="no"><Link href={`/work/${k}`} data-relief>{p.label}</Link></h2>
      <div className={css.say}>
        <p>{p.line}</p>
        <p className={css.role}>{p.roleShort}. {p.stack.join(", ")}.</p>
        <p className={css.go}><Link href={`/work/${k}`}>How it was built</Link>{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</p>
      </div>
      {children}
    </Wall>
  );
}

export function Street() {
  const b = wallOf("bitllets"), q = wallOf("qusap");
  return (
    <div id="work" className={css.street}>
      <Facade k="bitllets" className={css.w7}>
        <div className={css.pair}><Slab m={b.gallery[0]} /><Slab m={b.gallery[1]} /></div>
      </Facade>
      <Facade k="scachs" className={css.w5}>
        <div className={css.men}><Cut src="/phone/pieces/bk.webp" w={384} h={384} /><Cut src="/phone/pieces/wn.webp" w={384} h={384} alt="Glass chess pieces from Scachs" /></div>
      </Facade>
      <Facade k="traingenio" className={css.w5}>
        <div className={css.sink}><Slab m={screen("traingenio", 1, "The learner’s courses in the Traingenio app")} /><Slab m={screen("traingenio", 3, "A lesson in the Traingenio app")} /></div>
      </Facade>
      <Facade k="picgenio" className={css.w7}>
        <div className={css.shoot}>
          <Slab m={{ src: "/work/picgenio/original.webp", w: 1000, h: 1000, alt: "The product photo a shop uploads" }} />
          <Slab m={{ src: "/work/picgenio/editorial.webp", w: 1200, h: 1490, alt: "An editorial shot made from it" }} />
          <Slab m={{ src: "/work/picgenio/scene.webp", w: 1289, h: 1600, alt: "A lifestyle scene made from it" }} />
        </div>
      </Facade>
      <Facade k="qusap" className={css.w12}>
        <Slab m={q.gallery[0]} sizes="(max-width: 860px) 92vw, 46vw" className={css.wide} />
        <Slab m={q.film!} className={css.phone} />
        <Cut src="/work/qusap/brot.webp" w={600} h={600} alt="Brot, the QusAP mascot" className={css.brot} />
      </Facade>
    </div>
  );
}

const bars = Array.from({ length: 58 }, (_, i) => { const h = 14 + Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 0.6) * Math.cos(i * 0.071)) * 150; return `M${i * 20} ${100 - h / 2}h11v${h}h-11z`; });

export const Wave = () => <svg data-relief viewBox="0 0 1160 200" aria-hidden><path d={bars.join("")} fill="var(--face)" /></svg>;

export function StreetTwo() {
  const l = wallOf("lanit"), f = wallOf("fresnel"), b = wallOf("batty");
  return (
    <div className={css.street}>
      <Facade k="lanit" className={`${css.w7} ${css.trio}`}>
        <Slab m={site("lanit", "La Nit")} sizes="(max-width: 860px) 92vw, 34vw" className={css.wide} />
        <Slab m={l.film!} className={css.phone} />
      </Facade>
      <Facade k="most" className={css.w5}>
        <div className={css.mascot}><Slab m={site("most", "MOST")} sizes="(max-width: 860px) 92vw, 34vw" /><Cut src="/work/most/mascot.webp" w={600} h={491} alt="The MOST mascot" /></div>
      </Facade>
      <Facade k="fresnel" className={css.w5}>
        <div className={css.pair}><Slab m={f.film!} /><Slab m={{ src: "/work/fresnel/arch.webp", w: 1200, h: 1200, alt: "A set lit in Fresnel" }} /></div>
      </Facade>
      <Facade k="batty" className={css.w35}>
        <div className={css.sink}><Slab m={b.film!} /><Cut src="/phone/batty-grin.png" w={336} h={300} alt="Batty, the bat in the app’s icon" /></div>
      </Facade>
      <Facade k="rebost" className={css.w35}>
        <div className={css.sink}><Slab m={screen("rebost", 1, "Spending and income in Rebost", 440, 956)} /><Slab m={screen("rebost", 3, "The month as a wave in Rebost", 440, 956)} /></div>
      </Facade>
      <Facade k="voice" className={`${css.w12} ${css.call}`}>
        <Wave />
      </Facade>
    </div>
  );
}
