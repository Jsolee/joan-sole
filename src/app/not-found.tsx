import type { Metadata } from "next";
import Link from "next/link";
import Blocks from "@/components/Blocks";
import Nav from "@/components/Nav";
import css from "@/components/site.module.css";

export const metadata: Metadata = { title: "Nothing built here" };

export default function NotFound() {
  return (
    <main className={css.main}>
      <Blocks solo={{ scene: "lost" }} />
      <Nav />
      <div className={css.in}>
        <h1 style={{ fontSize: "clamp(34px, 4.3vw, 70px)" }}>Nothing built here</h1>
        <p className={css.lead}>The page you’re after moved or never existed.</p>
        <p className={css.go}><Link href="/">Back to the blocks that do</Link></p>
      </div>
    </main>
  );
}
