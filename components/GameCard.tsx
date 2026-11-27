import Image from "next/image";
import { tr, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { GameCase } from "@/data/content";

type Props = { game: GameCase; lang: Locale; t: Dictionary["project"] };

export default function GameCard({ game, lang, t }: Props) {
  return (
    <article className="card game-card">
      <div className="game-cover">
        <Image src={game.cover} alt={game.name} sizes="(max-width: 900px) 100vw, 560px" placeholder="blur" />
      </div>
      <header className="card-head">
        <div>
          <h3>{game.name}</h3>
          <p className="card-kind">{tr(game.kind, lang)}</p>
        </div>
        <span className="year">{game.platforms}</span>
      </header>
      <p className="card-role">
        <strong>{t.role}:</strong> {tr(game.role, lang)}
      </p>
      <ul className="bullets">
        {game.points.map((p, i) => (
          <li key={i}>{tr(p, lang)}</li>
        ))}
      </ul>
      <a className="text-link" href={game.store} target="_blank" rel="noopener noreferrer">
        {t.store} ↗
      </a>
    </article>
  );
}
