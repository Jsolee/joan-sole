"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { kit } from "@/content";

// jsolee-kit: the honest test as a slider, then the workflow and the install line.
export default function Kit() {
  const [cut, setCut] = useState(50);
  const [copied, setCopied] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // One nudge when the slider comes into view, so it reads as something you can drag.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          if (touched.current) return;
          const k = Math.min(1, (t - t0) / 1600);
          setCut(Math.round(50 + Math.sin(k * Math.PI * 2) * 16 * (1 - k)));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(frame.current!);
    return () => io.disconnect();
  }, []);

  const copy = async () => {
    await navigator.clipboard.writeText(kit.install);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="kit" className="kit dark g" aria-labelledby="kit-title">
      <h2 id="kit-title" className="kname" translate="no">
        jsolee-kit
      </h2>
      <div className="khead">
        <p className="grail">My holy grail for building with AI</p>
        <p className="sub">{kit.body}</p>
      </div>

      <figure className="cmp" style={{ ["--cut" as string]: `${cut}%` }}>
        <div className="frame" ref={frame}>
          <Image src="/work/kit/with.webp" alt="The same six prompts with jsolee-kit: six pages that look nothing alike" width={1600} height={670} sizes="(max-width: 1400px) 92vw, 1300px" />
          <Image className="was" src="/work/kit/without.webp" alt="Six prompts without skills: six cream pages with serif headlines" width={1600} height={670} sizes="(max-width: 1400px) 92vw, 1300px" />
          <span className="knob" aria-hidden />
          <span className="side l" aria-hidden>
            Without the kit
          </span>
          <span className="side r" aria-hidden>
            With the kit
          </span>
          <input type="range" min={0} max={100} value={cut} onPointerDown={() => (touched.current = true)} onKeyDown={() => (touched.current = true)} onChange={(e) => setCut(+e.target.value)} aria-label="Compare the pages built without and with the kit" aria-valuetext={`${cut}% without the kit`} />
        </div>
        <figcaption>Same six prompts, same model, one run each. Drag to compare.</figcaption>
      </figure>

      <ol className="ksteps">
        {kit.steps.map((s) => (
          <li key={s.title}>
            <b>{s.title}</b>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>

      <div className="kfoot">
        <dl className="kfig">
          {kit.figures.map((f) => (
            <div key={f.figure}>
              <dt>{f.figure}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
        <div className="kget">
          <div className="cmd">
            <code>{kit.install}</code>
            <button type="button" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="sr" aria-live="polite">
            {copied ? "Install command copied" : ""}
          </p>
          <a className="repo" href={kit.repo} target="_blank" rel="noreferrer">
            Read it on GitHub <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
