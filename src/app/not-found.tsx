import type { Metadata } from "next";
import Link from "next/link";
import css from "@/components/site.module.css";
import Wall from "@/components/Wall";
import { sun } from "@/walls";

export const metadata: Metadata = { title: "Page not found, Joan Solé" };

export default function NotFound() {
  return (
    <main>
      <Wall look={{ wall: sun, letter: sun }} className={css.lost} aria-labelledby="t">
        <h1 id="t" data-relief data-carved>404</h1>
        <div><p>There’s nothing on this wall. The address may have changed, or it was never here.</p><Link href="/">Back to the sunny side</Link></div>
      </Wall>
    </main>
  );
}
