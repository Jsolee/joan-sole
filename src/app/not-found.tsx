import type { Metadata } from "next";
import Link from "next/link";
import css from "@/components/home.module.css";

export const metadata: Metadata = { title: "Not installed" };

export default function NotFound() {
  return (
    <main className={css.lost}>
      <i aria-hidden>?</i>
      <h1>This app isn’t installed</h1>
      <p>Whatever was at this address has been moved or deleted. The rest are on the home screen.</p>
      <Link href="/">Go to the home screen</Link>
    </main>
  );
}
