import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CV_URL } from "@/data/content";

type Props = { lang: Locale; t: Dictionary["nav"] };

export default function Nav({ lang, t }: Props) {
  const links = [
    { href: "#projects", label: t.projects },
    { href: "#games", label: t.games },
    { href: "#experience", label: t.experience },
    { href: "#skills", label: t.skills },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href={`/${lang}`} className="logo" aria-label={t.home}>
          <span className="logo-mark">&gt;_</span> kevin<span className="accent">.parra</span>
        </Link>

        <nav aria-label="Main" className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label={t.language}>
            {locales.map((l) => (
              <Link key={l} href={`/${l}`} aria-current={l === lang ? "true" : undefined} hrefLang={l}>
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
          <a className="btn btn-small" href={CV_URL[lang]} download>
            {t.cv}
          </a>
        </div>
      </div>
    </header>
  );
}
