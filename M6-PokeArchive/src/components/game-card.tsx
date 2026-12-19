import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GameCover } from "./game-cover";
import type { Game } from "@/types/game";
export function GameCard({ game }: { game: Game }) {
  return (
    <article>
      <Link className="block" prefetch={false} href={"/games/" + game.slug}>
        <GameCover src={game.coverImage} title={game.title} />
        <div className="label flex items-center gap-2">
          {game.releaseYear}
          <span>/</span>
          {game.category}
          <ArrowUpRight className="ml-auto" size={18} />
        </div>
        <h3>{game.title}</h3>
        <p className="font-bold">{game.platforms.join(" · ")}</p>
      </Link>
      <p>{game.description}</p>
    </article>
  );
}
export function GameGrid({ games }: { games: Game[] }) {
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {games.map((game) => (
        <GameCard key={game.slug} game={game} />
      ))}
    </div>
  );
}
