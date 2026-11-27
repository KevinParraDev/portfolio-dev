import type { ReactNode } from "react";

type Props = { id: string; kicker: string; title: string; lead?: string; children: ReactNode };

export default function Section({ id, kicker, title, lead, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <p className="kicker">{kicker}</p>
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
