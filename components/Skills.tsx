import { tr, type Locale } from "@/i18n/config";
import { languages, skills } from "@/data/content";

export default function Skills({ lang }: { lang: Locale }) {
  return (
    <div className="skills">
      {skills.map((g) => (
        <div key={tr(g.group, "en")} className="skill-group">
          <h3>{tr(g.group, lang)}</h3>
          <ul className="chips">
            {g.items.map((s) => (
              <li key={tr(s, "en")}>{tr(s, lang)}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="skill-group">
        <h3>{lang === "es" ? "Idiomas" : "Languages"}</h3>
        <ul className="chips">
          {languages.map((l) => (
            <li key={tr(l, "en")}>{tr(l, lang)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
