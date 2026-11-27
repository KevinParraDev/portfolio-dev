import { tr, type Locale } from "@/i18n/config";
import { education, experience } from "@/data/content";

export default function Experience({ lang }: { lang: Locale }) {
  return (
    <ol className="timeline">
      {experience.map((job) => (
        <li key={`${job.company}-${job.period}`}>
          <div className="timeline-head">
            <h3>
              {tr(job.role, lang)} <span className="muted">· {job.company}</span>
            </h3>
            <span className="period">{job.period}</span>
          </div>
          <ul className="bullets">
            {job.points.map((p, i) => (
              <li key={i}>{tr(p, lang)}</li>
            ))}
          </ul>
        </li>
      ))}
      <li className="timeline-edu">
        <div className="timeline-head">
          <h3>
            {tr(education.degree, lang)} <span className="muted">· {education.school}</span>
          </h3>
          <span className="period">{education.period}</span>
        </div>
      </li>
    </ol>
  );
}
