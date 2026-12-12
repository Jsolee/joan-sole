"use client";

import { useState } from "react";
import Film from "@/components/Film";
import { kit } from "@/content";

// jsolee-kit: five pages it built, each filmed doing its one moment, then the steps and the install line.
export default function Kit() {
  const [copied, setCopied] = useState(false);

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

      <div className="kshow">
        {kit.examples.map((e, i) => (
          <figure key={e.name} className={i === 0 ? "kx big" : "kx"}>
            <div className="kv">
              <Film f={e.film} />
            </div>
            <figcaption>
              <b translate="no">{e.name}</b> <span>{e.kind}</span>
              <p>{e.moment}</p>
              <small>{e.type}</small>
            </figcaption>
          </figure>
        ))}
        <div className="kx kmade">
          <p>How each one was made</p>
          <ol className="ksteps">
            {kit.steps.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b> <span>{s.body}</span>
              </li>
            ))}
          </ol>
          <a href={`${kit.repo}/tree/main/examples/real`} target="_blank" rel="noreferrer">
            Open the pages <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      <p className="knote">Five fictional businesses with real jobs to do, each built by Claude Code with the kit and filmed from the page itself.</p>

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
