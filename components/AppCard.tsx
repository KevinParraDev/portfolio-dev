import { tr, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { AppProject } from "@/data/content";
import Stack from "./Stack";

type Props = { app: AppProject; lang: Locale; t: Dictionary["project"] };

export default function AppCard({ app, lang, t }: Props) {
  return (
    <article className="card">
      <header className="card-head">
        <div>
          <h3>{app.name}</h3>
          <p className="card-kind">
            {tr(app.kind, lang)}
            {app.team && <> · {tr(app.team, lang)}</>}
          </p>
        </div>
        <span className="year">{app.year}</span>
      </header>
      <p>{tr(app.description, lang)}</p>
      <p className="card-role">
        <strong>{t.role}:</strong> {tr(app.role, lang)}
      </p>
      <Stack items={app.stack} />
      {app.repo && (
        <a className="text-link" href={app.repo} target="_blank" rel="noopener noreferrer">
          {t.code} ↗
        </a>
      )}
    </article>
  );
}
