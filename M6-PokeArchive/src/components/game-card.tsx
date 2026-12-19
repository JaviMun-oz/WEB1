import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Game } from "@/types/game";
export function GameCard({ game }: { game: Game }) {
  return (
    <article>
      <a href={game.sourceUrl}>
        <Image
          src={game.coverImage}
          width={560}
          height={300}
          alt=""
          unoptimized
        />
        <div className="label flex items-center gap-2">
          {game.releaseYear} <span> / </span>
          {game.region ?? game.subseries}
          <ArrowUpRight className="ml-auto" size={18} />
        </div>
        <h3>{game.title}</h3>
      </a>
      <p>{game.description}</p>
    </article>
  );
}
