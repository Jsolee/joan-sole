import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import css from "./estils.module.css";

export const metadata: Metadata = { title: "Quatre estils per triar", robots: { index: false } };

const four = [
  { h: "/ciutat", n: "La ciutat", d: "Un barri de l’Eixample on cada edifici és un projecte. Fas scroll i passa una nit i un dia sencers.", a: "És la que ningú oblida i la que més diu de tu: Barcelona, la nit i la feina en una sola imatge.", b: "Demana scroll per veure-ho tot, i és la més pesada." },
  { h: "/mobil", n: "El mòbil", d: "Un telèfon que funciona, amb les teves apps instal·lades. Al mòbil de veritat, la web sencera és el telèfon.", a: "Es toca: el puzle es resol, la butaca es converteix en campanya i el xat respon.", b: "Els projectes web hi surten menys que les apps." },
  { h: "/auca", n: "L’auca", d: "La teva història en setze vinyetes dibuixades, amb un rodolí a sota de cadascuna.", a: "És l’única que explica la trajectòria de cop, i no se sembla a cap altre portfolio.", b: "És la menys seriosa per a una empresa gran." },
  { h: "/cara", n: "La cara", d: "El teu retrat en un estudi de fotografia, amb els projectes girant al voltant i la llum canviant de color.", a: "La més directa per a un recruiter: en un segon sap qui ets i què fas. A sota, casos grans.", b: "Demana una foto teva amb més resolució." },
];

export default function Page() {
  return (
    <main className={css.page} lang="ca">
      <header>
        <h1>Quatre estils per triar</h1>
        <p>El contingut és el mateix a tots quatre. Canvien la idea, la imatge, el color i la lletra. Mira’ls també al mòbil.</p>
      </header>
      <ol>
        {four.map((s) => (
          <li key={s.h}>
            <Link href={s.h}><Image src={`/estils/shots${s.h}.webp`} alt={`Primera pantalla de ${s.n}`} width={1440} height={900} sizes="(max-width: 800px) 94vw, 46vw" /><b>{s.n}</b></Link>
            <p>{s.d}</p>
            <p><strong>A favor.</strong> {s.a}</p>
            <p><strong>En contra.</strong> {s.b}</p>
          </li>
        ))}
      </ol>
      <p><Link href="/">Torna a la web d’ara</Link></p>
    </main>
  );
}
