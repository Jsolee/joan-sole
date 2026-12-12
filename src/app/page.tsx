import Image from "next/image";
import AppShelf from "@/components/AppShelf";
import Film from "@/components/Film";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import Kit from "@/components/Kit";
import Lanyard from "@/components/Lanyard";
import Lineup from "@/components/Lineup";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Pass, { QR } from "@/components/Pass";
import Qusap from "@/components/Qusap";
import Passport from "@/components/Passport";
import WorkRows from "@/components/WorkRows";
import { about, bySlug, films, lineup, marquee, shelf, site } from "@/content";
import { qrCells } from "@/lib/qr";

const ticket = (
  <svg viewBox="0 0 38 22" aria-hidden>
    <path d="M3 2h32a1 1 0 0 1 1 1v5a3 3 0 0 0 0 6v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-5a3 3 0 0 0 0-6V3a1 1 0 0 1 1-1z" fill="#dcff4f" />
    <path d="M26 5v12" stroke="#0b0d17" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);

export default function Home() {
  const load = qrCells(site.url);
  const acts = lineup.flatMap((t) => t.slugs.map((s) => ({ slug: s, name: bySlug[s].short ?? bySlug[s].name, kind: bySlug[s].kind, tier: t.tier })));
  const passes = Object.fromEntries(acts.map((a) => [a.slug, <Pass key={a.slug} p={bySlug[a.slug]} />]));

  return (
    <>
      <a className="skip" href="#lineup">
        Skip to the work
      </a>
      <Loader size={load.size} cells={load.cells} />
      <Nav />
      <Motion />
      <main>
        <Hero />
        <Lineup acts={acts} passes={passes} />

        <div className="marq dark" aria-hidden>
          <div>
            {[...marquee, ...marquee].map((w, i) => (
              <span key={i}>
                {w}
                {ticket}
              </span>
            ))}
          </div>
        </div>

        <Lanyard />
        <WorkRows />
        <Qusap />

        <section id="apps" className="apps light g" aria-labelledby="apps-title">
          <h2 id="apps-title" className="ahead">
            <span className="n">{shelf.length}</span>
            <span className="t">apps on the App Store in under four weeks</span>
          </h2>
          <p className="sub">All free, all in Catalan, Spanish and English. Four on my own developer account, one built at TheEtailers. These are their real store screens.</p>
          <AppShelf apps={shelf.map((s) => bySlug[s])} />
        </section>

        <section id="films" className="films dark g" aria-labelledby="films-title">
          <h2 id="films-title" className="h2">
            In motion
          </h2>
          <p className="sub">Short cuts from the launch films of the real products.</p>
          <div className="reels">
            {films.map((s) => {
              const f = bySlug[s].film!;
              return (
                <figure key={s} className="reel">
                  <Film f={f} />
                  <figcaption>
                    <b>{f.title}</b>
                    <span translate="no">{bySlug[s].name}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <Passport />
        <HowIWork />
        <Kit />

        <section id="contact" className="contact light g" aria-labelledby="contact-title">
          <div>
            <p className="ask">Got a role, a project or a door that needs scanning?</p>
            <h2 id="contact-title" className="sr">
              Contact
            </h2>
            <a className="bigtalk" href={`mailto:${site.email}`}>
              Let’s talk
            </a>
            <a className="mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="sub">{about}</p>
          </div>
          <article className="pass" style={{ ["--pb" as string]: "#0b0d17", ["--pf" as string]: "#f1f1ea", maxWidth: 440 }} aria-label="Contact pass">
            <div className="ph">
              <Image src="/portrait.webp" alt="" width={32} height={32} style={{ objectFit: "cover", filter: "grayscale(1)" }} />
              <b translate="no">Joan Solé</b>
              <span>{site.city}</span>
            </div>
            <dl className="fields">
              <div className="w">
                <dt>Email</dt>
                <dd>{site.email}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{site.role}</dd>
              </div>
              <div>
                <dt>Studies</dt>
                <dd>FIB, UPC</dd>
              </div>
            </dl>
            <div className="code">
              <QR text={`mailto:${site.email}`} />
              <p>Scan to write to me</p>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
