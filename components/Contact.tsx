import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CV_URL, EMAIL, GAME_PORTFOLIO, GITHUB, LINKEDIN } from "@/data/content";

type Props = { lang: Locale; t: Dictionary };

export default function Contact({ lang, t }: Props) {
  const c = t.sections.contact;
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <p className="kicker">{c.kicker}</p>
        <h2 id="contact-title" className="section-title">
          {c.title}
        </h2>
        <p className="section-lead">{c.lead}</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="hero-actions contact-actions">
          <a className="btn" href={`mailto:${EMAIL}`}>
            {c.email}
          </a>
          <a className="btn btn-ghost" href={CV_URL[lang]} download>
            {t.nav.cv}
          </a>
          <a className="icon-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="icon-link" href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>

      <footer className="footer container">
        <p>
          {t.footer.creative}{" "}
          <a className="text-link" href={GAME_PORTFOLIO} target="_blank" rel="noopener noreferrer">
            kevinparra.dev ↗
          </a>
        </p>
        <p className="muted">
          © {new Date().getFullYear()} Kevin Parra · {t.footer.made}
        </p>
      </footer>
    </section>
  );
}
