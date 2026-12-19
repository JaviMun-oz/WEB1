"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useProgress, resetProgress } from "@/hooks/use-progress";
import { combinedSpecies, completion } from "@/lib/tracker";
import { Progress } from "./progress";
import { GameCover } from "./game-cover";
type Summary = {
  slug: string;
  title: string;
  versionGroup: string;
  coverImage: string;
};
export function Dashboard({ games }: { games: Summary[] }) {
  const saves = useProgress(games.map((game) => game.slug));
  if (!saves || games.some((g) => !saves[g.slug]))
    return <p role="status">Loading progress…</p>;
  const warnings = new Set<string>();
  const started = games.flatMap((game) => {
    const { caught, warning } = saves[game.slug];
    if (warning)
      warnings.add(
        warning.includes("damaged") ? game.title + ": " + warning : warning,
      );
    const members = combinedSpecies(game.versionGroup);
    return completion(caught, members).count
      ? [{ ...game, caught, members }]
      : [];
  });
  return (
    <>
      {[...warnings].map((w) => (
        <p role="alert" key={w}>
          {w}
        </p>
      ))}
      {started.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {started.map((game) => (
            <article key={game.slug}>
              <GameCover src={game.coverImage} title={game.title} />
              <h2 className="small-title">{game.title}</h2>
              <Progress
                title="All regions"
                caught={game.caught}
                members={game.members}
              />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  className="button"
                  prefetch={false}
                  href={"/games/" + game.slug + "#tracker"}
                >
                  Open tracker <ArrowRight size={16} />
                </Link>
                <button
                  className="reset"
                  onClick={() => resetProgress(game.slug, game.title)}
                >
                  Reset
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2 className="small-title">Start your first Pokédex</h2>
          <p>
            Choose a mainline game and mark a Pokémon as caught to see it here.
          </p>
          <Link className="button mt-5" href="/games/mainline">
            Choose a game →
          </Link>
        </div>
      )}
    </>
  );
}
