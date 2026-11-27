import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CaseStudy from "@/components/CaseStudy";
import AppCard from "@/components/AppCard";
import GameCard from "@/components/GameCard";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Section from "@/components/Section";
import { apps, caseStudies, GAME_PORTFOLIO, games } from "@/data/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Nav lang={lang} t={t.nav} />
      <main>
        <Hero lang={lang} t={t} />

        <Section id="projects" kicker={t.sections.featured.kicker} title={t.sections.featured.title}>
          <div className="cases">
            {caseStudies.map((c, i) => (
              <CaseStudy key={c.slug} project={c} lang={lang} t={t.project} flip={i % 2 === 1} />
            ))}
          </div>
        </Section>

        <Section id="apps" kicker={t.sections.more.kicker} title={t.sections.more.title}>
          <div className="grid-2">
            {apps.map((a) => (
              <AppCard key={a.name} app={a} lang={lang} t={t.project} />
            ))}
          </div>
        </Section>

        <Section
          id="games"
          kicker={t.sections.games.kicker}
          title={t.sections.games.title}
          lead={t.sections.games.lead}
        >
          <div className="grid-2">
            {games.map((g) => (
              <GameCard key={g.name} game={g} lang={lang} t={t.project} />
            ))}
          </div>
          <a className="text-link games-all" href={GAME_PORTFOLIO} target="_blank" rel="noopener noreferrer">
            {t.sections.games.all} →
          </a>
        </Section>

        <Section id="experience" kicker={t.sections.experience.kicker} title={t.sections.experience.title}>
          <Experience lang={lang} />
        </Section>

        <Section id="skills" kicker={t.sections.skills.kicker} title={t.sections.skills.title}>
          <Skills lang={lang} />
        </Section>

        <Contact lang={lang} t={t} />
      </main>
    </>
  );
}
