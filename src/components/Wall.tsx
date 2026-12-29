"use client";

import { useEffect, useRef } from "react";
import { mount, type Look } from "@/wall/engine";

type Props = React.ComponentProps<"section"> & { look: Look; night?: boolean };

// A painted section. Without WebGL it is still a flat coloured section with its headings in place.
export default function Wall({ look, night, children, style, className, ...rest }: Props) {
  const el = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), key = JSON.stringify(look);
  useEffect(() => mount(el.current!, cv.current!, JSON.parse(key), { night })?.stop, [key, night]);
  return (
    <section ref={el} data-wall={night ? "night" : ""} className={className} style={{ background: night ? undefined : look.wall, ["--face" as string]: look.letter, ...style }} {...rest}>
      <canvas ref={cv} aria-hidden />
      {children}
    </section>
  );
}
