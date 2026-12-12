"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// A floating capsule that steps aside while you read down and comes back when you scroll up.
export default function Nav({ home = true }: { home?: boolean }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setHidden(y > last && y > 400);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const to = (hash: string) => (home ? hash : `/${hash}`);
  return (
    <nav className={`nav${hidden ? " hide" : ""}`} aria-label="Main">
      <Link className="me" href="/" translate="no">
        <Image src="/avatar.webp" alt="" width={26} height={26} />
        Joan Solé
      </Link>
      <a href={to("#work")}>Work</a>
      <a className="opt" href={to("#kit")} translate="no">
        jsolee-kit
      </a>
      <a className="opt" href={to("#apps")}>Apps</a>
      <a className="opt" href={to("#how")}>How I work</a>
      <a className="talk" href={to("#contact")}>Let’s talk</a>
    </nav>
  );
}
