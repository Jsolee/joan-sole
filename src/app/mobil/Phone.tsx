"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { bySlug, experience, kit, site } from "@/content";
import { inside } from "./apps";
import css from "./phone.module.css";

type App = { k: string; name: string; icon: string; bg: string; fg: string; kind: string; line: string; did: string; role: string; stack: string; links: { label: string; href: string }[] };
const own: Record<string, string> = { picgenio: "/estils/icons/picgenio.webp", qusap: "/estils/icons/qusap.webp", lanit: "/estils/icons/lanit.webp", most: "/estils/icons/most.webp", fresnel: "/estils/icons/fresnel.webp" };
// On this page the colour fills the whole screen, so the near-black brands get their second colour.
const tint: Record<string, [string, string]> = { scachs: ["#6d3df5", "#ffffff"], fresnel: ["#e3b47a", "#1d1408"], voice: ["#2fb765", "#04170c"], qusap: ["#7fdc9f", "#04170c"], lanit: ["#e50914", "#ffffff"], rebost: ["#24506f", "#ffd978"] };
const fromSlug = (k: string): App => {
  const p = bySlug[k], [bg, fg] = tint[k] ?? [p.colors.bg, p.colors.fg];
  return { k, name: p.short ?? p.name, icon: own[k] ?? p.icon ?? "", bg, fg, kind: p.kind, line: p.line, did: p.did, role: p.roleShort, stack: p.stack.join(", "), links: p.links };
};
const grid = ["bitllets", "scachs", "traingenio", "picgenio", "qusap", "lanit", "most", "fresnel", "batty", "rebost"].map(fromSlug);
const kitApp: App = { k: "kit", name: "jsolee-kit", icon: "", bg: "#dcff4f", fg: "#141a00", kind: "Open-source kit for Claude Code", line: "My holy grail for building with AI. It makes the picture first, looks at it twice and throws away anything that could belong to someone else.", did: "The method, the finish bar and a map to the skills and references I trust. These five pages were built with it, and so was this one.", role: "Author", stack: "Claude Code, skills, mods", links: [{ label: "GitHub", href: kit.repo }] };
const voice = fromSlug("voice");
const chat: App = { k: "chat", name: "Messages", icon: "", bg: "#9ccbff", fg: "#0a1f4d", kind: "Ask me anything on the list", line: "The short version of an interview. Pick a question and I’ll answer it.", did: "If you’d rather talk to the real one, my email is open and I answer it myself.", role: "Joan", stack: "", links: [{ label: "Write to me", href: `mailto:${site.email}` }] };
const all = [...grid, kitApp, voice, chat];

const desk = [
  { k: "bitllets", label: "bitllets.cat", src: "/work/bitllets/product.webp", w: 1700, h: 790 },
  { k: "qusap", label: "QusAP", src: "/work/qusap/site.webp", w: 1440, h: 900 },
  { k: "most", label: "MOST", src: "/work/most/events.webp", w: 1440, h: 900 },
  { k: "fresnel", label: "Fresnel", src: "/work/fresnel/editor.webp", w: 1600, h: 911 },
];

function Panot() {
  // Barcelona's flower tile, the one under every pavement, pressed into the wallpaper.
  const petal = "M0-6C16-14 24-30 20-48C2-46-12-34-14-16C-12-10-6-6 0-6Z";
  const flower = (<><g>{[0, 90, 180, 270].map((a) => <path key={a} d={petal} transform={`rotate(${a}) translate(2 -4)`} />)}</g><circle r="9" /><path d="M0-66a66 66 0 1 0 .01 0ZM0-58a58 58 0 1 1-.01 0Z" fillRule="evenodd" /></>);
  return (
    <svg className={css.panot} aria-hidden>
      <defs>
        <pattern id="panot" width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="scale(.72)">
          <rect width="160" height="160" fill="#2757c9" /><rect x="1.500" y="1.500" width="157" height="157" rx="3" fill="none" stroke="#1a3f9c" strokeWidth="3" />
          <g transform="translate(80 80)"><g fill="#15357f" transform="translate(2.500 3)">{flower}</g><g fill="#6d99ff" transform="translate(-1.500 -1.800)">{flower}</g><g fill="#3667dd">{flower}</g></g>
        </pattern>
        <radialGradient id="pv" cx=".3" cy=".1" r="1.1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#04103a" stopOpacity=".5" /></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#panot)" /><rect width="100%" height="100%" fill="url(#pv)" />
    </svg>
  );
}

const Info = ({ a, close }: { a: App; close?: () => void }) => (
  <>
    <div>
      <h2 translate="no" style={{ ["--n" as string]: a.name.length }}>{a.name}</h2>
      <p className={css.kind}>{a.kind}</p>
      <p>{a.line}</p>
      <p className={css.links}>{a.links.map((l) => <a key={l.href} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l.label}</a>)}</p>
    </div>
    <div>
      <p>{a.did}</p>
      {a.stack && <dl><div><dt>My part</dt><dd>{a.role}</dd></div><div><dt>Built with</dt><dd>{a.stack}</dd></div></dl>}
      {close && <button type="button" className={css.home} onClick={close}>Back to the home screen</button>}
    </div>
  </>
);

export default function Phone() {
  const [app, setApp] = useState<App | null>(null);
  const [tab, setTab] = useState(0);
  const [now, setNow] = useState("9:41");
  const screen = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const from = useRef<HTMLElement | null>(null);

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The app grows out of its icon: one scale, and a clip that opens from the icon's square.
  const frames = useCallback((el: HTMLElement) => {
    const S = screen.current!.getBoundingClientRect(), r = el.getBoundingClientRect(), k = r.width / S.width, cut = 100 - (S.width / S.height) * 100;
    return [{ transform: `translate(${r.left - S.left}px, ${r.top - S.top}px) scale(${k})`, clipPath: `inset(0 0 ${cut}% 0 round ${S.width * 0.22}px)`, opacity: 0.3 }, { transform: "none", clipPath: "inset(0 0 0% 0 round 0px)", opacity: 1 }];
  }, []);

  const open = (a: App, el: HTMLElement) => { from.current = el; setApp(a); history.replaceState(null, "", `#${a.k}`); };
  const close = useCallback(() => {
    history.replaceState(null, "", location.pathname);
    const w = win.current, el = from.current;
    const end = () => { setApp(null); el?.focus({ preventScroll: true }); };
    if (!w || !el || calm()) return end();
    w.animate(frames(el).reverse(), { duration: 380, easing: "cubic-bezier(.3,.7,.2,1)", fill: "forwards" }).onfinish = end;
  }, [frames]);

  useEffect(() => {
    const t = () => setNow(new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" }));
    t();
    const i = setInterval(t, 10000);
    const a = all.find((x) => `#${x.k}` === location.hash);
    const j = a && setTimeout(() => { from.current = document.getElementById(`i-${a.k}`); setApp(a); });
    return () => { clearInterval(i); clearTimeout(j); };
  }, []);
  useEffect(() => {
    if (!app) return;
    if (from.current && win.current && !calm()) win.current.animate(frames(from.current), { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [app, close, frames]);

  const icon = (a: App, bare = false) => (
    <button key={a.k} type="button" id={`i-${a.k}`} className={css.icon} onClick={(e) => open(a, e.currentTarget.firstElementChild as HTMLElement)}>
      <span className={css.art} data-k={a.k}>
        {a.icon ? <Image src={a.icon} alt="" width={256} height={256} sizes="160px" loading="eager" /> : a.k === "kit" ? <b>jk</b> : a.k === "voice" ? <svg viewBox="0 0 24 24" aria-hidden><path d="M6.6 10.8a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.200.4 2.400.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .700-.2 1z" fill="#fff" /></svg> : <svg viewBox="0 0 24 24" aria-hidden><path d="M12 4c5 0 9 3.200 9 7.200s-4 7.200-9 7.200c-.9 0-1.800-.1-2.600-.3L5 20.300l1-3.600c-1.900-1.300-3-3.300-3-5.500C3 7.200 7 4 12 4Z" fill="#fff" /></svg>}
      </span>
      <span className={bare ? css.sr : css.label} translate="no">{a.k === "voice" ? "Council calls" : a.name}</span>
    </button>
  );

  return (
    <main className={css.page} style={{ ["--bg" as string]: app?.bg ?? "#9ccbff", ["--fg" as string]: app?.fg ?? "#0a1f4d" }}>
      <section className={css.stage} data-open={app ? "" : undefined}>
        <div className={css.idle} aria-hidden={!!app} inert={!!app}>
          <h1 translate="no"><span>Joan</span> <span>Solé</span></h1>
          <p>Fullstack developer in Barcelona. Five of these apps are on the App Store. All of them work.</p>
          <p>Pick one up. There’s a chess puzzle in there, and someone who answers your questions.</p>
        </div>
        {app && <div key={app.k} className={css.info}><Info a={app} close={close} /></div>}

        <div className={css.phone}>
          <i className={css.btn} aria-hidden /><i className={css.btn} aria-hidden /><i className={css.btn} aria-hidden />
          <div ref={screen} className={css.screen}>
            <Panot />
            <div className={css.homeScreen} inert={!!app} aria-hidden={!!app}>
              <div className={css.bar}><span>{now}</span><span className={css.sig} aria-hidden><i /><i /><i /><i /></span></div>
              <div className={css.widget}>
                <Image src="/estils/joan.webp" alt="" width={1120} height={1140} sizes="200px" loading="eager" />
                <div><b translate="no">Joan Solé</b><span>Fullstack developer</span><span>Barcelona</span></div>
              </div>
              <div className={css.grid}>{[...grid, kitApp].map((a) => icon(a))}</div>
              <div className={css.duo}>
                <button type="button" onClick={(e) => open(grid[1], e.currentTarget)}>
                  <Image src="/estils/pieces/wr.webp" alt="" width={384} height={384} sizes="120px" /><Image src="/estils/pieces/bk.webp" alt="" width={384} height={384} sizes="120px" />
                  <span>Mate in one</span>
                </button>
                <button type="button" onClick={(e) => open(grid[8], e.currentTarget)}>
                  <Image src="/estils/batty-grin.png" alt="" width={336} height={300} sizes="160px" unoptimized />
                  <span>Batty is on air</span>
                </button>
              </div>
              <div className={css.dock}>
                {icon(voice, true)}{icon(chat, true)}
                <a className={css.icon} href={`mailto:${site.email}`}><span className={css.art} data-k="mail"><svg viewBox="0 0 24 24" aria-hidden><rect x="3" y="5.500" width="18" height="13" rx="2.400" fill="#fff" /><path d="m4 7.500 8 6 8-6" fill="none" stroke="#1d7bf0" strokeWidth="1.700" /></svg></span><span className={css.sr}>Write an email</span></a>
                <a className={css.icon} href={site.cv}><span className={css.art} data-k="cv"><b>CV</b></span><span className={css.sr}>Open the CV</span></a>
              </div>
            </div>
            {app && (
              <div ref={win} key={app.k} className={css.win} data-k={app.k} role="dialog" aria-label={app.name}>
                <div className={css.view}>{inside(app.k)}</div>
                <div className={css.below}><Info a={app} /></div>
                <button type="button" className={css.grab} onClick={close} aria-label="Go back to the home screen" autoFocus />
              </div>
            )}
          </div>
          <i className={css.island} aria-hidden />
        </div>
      </section>

      <section className={css.big} aria-labelledby="big-t">
        <div>
          <h2 id="big-t">And on bigger screens</h2>
          <div className={css.tabs} role="tablist" aria-label="Sites">
            {desk.map((d, i) => <button key={d.k} type="button" role="tab" aria-selected={i === tab} onClick={() => setTab(i)}>{d.label}</button>)}
          </div>
          <p>{bySlug[desk[tab].k].line}</p>
          <a href={`/work/${desk[tab].k}`}>Read the case</a>
        </div>
        <div className={css.mac}>
          <div className={css.lid}>{desk.map((d, i) => <Image key={d.k} src={d.src} alt={i === tab ? `${d.label} on a laptop` : ""} width={d.w} height={d.h} sizes="(max-width: 860px) 92vw, 60vw" data-on={i === tab || undefined} />)}</div>
          <div className={css.base} aria-hidden />
        </div>
      </section>

      <section className={css.past} aria-labelledby="past-t">
        <h2 id="past-t">Where I’ve been</h2>
        <ol>{experience.map((e) => <li key={e.org}><b>{e.org}</b><span>{e.years}</span><p>{e.role}. {e.note}</p></li>)}</ol>
        <div className={css.bye}>
          <p>Got something that should be on this phone?</p>
          <a href={`mailto:${site.email}`}>Write to me</a>
          <nav aria-label="Elsewhere"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={site.cv}>CV (PDF)</a></nav>
        </div>
      </section>
    </main>
  );
}
