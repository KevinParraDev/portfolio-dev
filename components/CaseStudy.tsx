import Image from "next/image";
import { tr, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { CaseStudy as Case } from "@/data/content";
import Stack from "./Stack";

type Props = { project: Case; lang: Locale; t: Dictionary["project"]; flip?: boolean };

export default function CaseStudy({ project: p, lang, t, flip }: Props) {
  return (
    <article className={`case${flip ? " case-flip" : ""}`} id={p.slug}>
      <div className="case-copy">
        <header className="case-head">
          <h3>{p.name}</h3>
          <span className="year">{p.year}</span>
        </header>
        <p className="case-tagline">{tr(p.tagline, lang)}</p>
        <Stack items={p.stack} />

        <dl className="psr">
          <div>
            <dt>{t.problem}</dt>
            <dd>{tr(p.problem, lang)}</dd>
          </div>
          <div>
            <dt>{t.solution}</dt>
            <dd>{tr(p.solution, lang)}</dd>
          </div>
          <div className="psr-result">
            <dt>{t.result}</dt>
            <dd>{tr(p.result, lang)}</dd>
          </div>
        </dl>

        <details className="highlights">
          <summary>{t.highlights}</summary>
          <ul>
            {p.highlights.map((h, i) => (
              <li key={i}>{tr(h, lang)}</li>
            ))}
          </ul>
        </details>

        {p.repo && (
          <a className="btn btn-ghost btn-small" href={p.repo} target="_blank" rel="noopener noreferrer">
            {t.code} ↗
          </a>
        )}
      </div>

      <div className="case-media">
        {p.shots.map((s, i) => (
          <figure key={i} className={s.sheet ? "shot shot-sheet" : `shot shot-${i}`}>
            <Image
              src={s.src}
              alt={tr(s.alt, lang)}
              sizes="(max-width: 900px) 100vw, 640px"
              placeholder={s.sheet ? "empty" : "blur"}
              unoptimized={s.sheet}
            />
            {s.sheet && <figcaption>{tr(s.alt, lang)}</figcaption>}
          </figure>
        ))}
        {p.terminal && (
          <div className="terminal terminal-static">
            <div className="terminal-bar">
              <span />
              <span />
              <span />
              <p>{p.name.toLowerCase()}</p>
            </div>
            <pre className="terminal-body">
              {p.terminal.map((line, i) => (
                <code key={i} className={`line ${line.startsWith("$") ? "line-cmd" : "line-ok"}`}>
                  {line.startsWith("$") ? (
                    <>
                      <span className="prompt">$ </span>
                      {line.slice(2)}
                    </>
                  ) : (
                    line
                  )}
                </code>
              ))}
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}
