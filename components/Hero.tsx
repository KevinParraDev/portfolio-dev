import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CV_URL, GITHUB, LINKEDIN } from "@/data/content";

type Props = { lang: Locale; t: Dictionary };

// Lo que hace Despegue al publicar una versión, contado como su registro.
const session = (lang: Locale) =>
  [
    { kind: "cmd", text: "Nebula Run 1.4.2 → Steam (beta)" },
    { kind: "ok", text: "unity    build Windows · macOS (-batchmode)" },
    { kind: "ok", text: "steamcmd login · Steam Guard OK" },
    { kind: "ok", text: "steamcmd 2 depots → BuildID 31200450" },
    { kind: "ok", text: "discord  release notes posted" },
    {
      kind: "time",
      text: lang === "es" ? "~3 min  ·  antes: 1–1,5 h a mano" : "~3 min  ·  before: 1–1.5 h by hand",
    },
  ] as const;

export default function Hero({ lang, t }: Props) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="kicker">{t.hero.kicker}</p>
          <h1>
            Kevin Parra
            <span className="hero-title">{t.hero.title}</span>
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              {t.hero.primary}
            </a>
            <a className="btn btn-ghost" href={CV_URL[lang]} download>
              {t.hero.secondary}
            </a>
            <a className="icon-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a className="icon-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <p className="available">
            <span className="dot" aria-hidden="true" /> {t.hero.available}
          </p>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar">
            <span />
            <span />
            <span />
            <p>despegue — {lang === "es" ? "registro" : "log"}</p>
          </div>
          <pre className="terminal-body">
            {session(lang).map((line, i) => (
              <code key={i} className={`line line-${line.kind}`} style={{ animationDelay: `${0.25 + i * 0.35}s` }}>
                {line.kind === "cmd" && <span className="prompt">▸ </span>}
                {line.kind === "ok" && <span className="check">✓ </span>}
                {line.kind === "time" && <span className="check">⏱ </span>}
                {line.text}
              </code>
            ))}
          </pre>
        </div>
      </div>

      <div className="container">
        <ul className="stats">
          {t.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
