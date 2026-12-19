import { Suspense } from "react";
import { RegionalDex } from "@/components/regional-dex";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games } from "@/data/games";
import { related } from "@/lib/catalogue";
import { GameCover } from "@/components/game-cover";
import { GameGrid } from "@/components/game-card";
type Props = { params: Promise<{ slug: string }> };

async function findGame({ params }: Props) {
  const { slug } = await params;
  return games.find((game) => game.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const game = await findGame(props);
  return {
    title: game.title + " · PokéArchive",
    description: game.description,
  };
}
export default async function GamePage(props: Props) {
  const game = await findGame(props);
  const recommendations = related(game);
  const facts = [
    ["First release", game.releaseYear],
    ["Platform", game.platforms.join(", ")],
    ["Category", game.remake ? "Spin-off remake" : game.category],
    ["Subseries", game.subseries],
  ];
  if (game.generation)
    facts.push(["Generation", game.generation], ["Region", game.region]);
  if (game.discontinued) facts.push(["Service", "Discontinued"]);
  return (
    <>
      <Link
        className="label"
        href={game.generation ? "/games/mainline" : "/games/spinoffs"}
      >
        ← {game.generation ? "Mainline games" : "Spin-offs"}
      </Link>
      <h1>{game.title}</h1>
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <GameCover src={game.coverImage} title={game.title} />
          <h2 className="small-title">
            {game.generation ? "Adventure" : "Gameplay"}
          </h2>
          <p>{game.description}</p>
        </div>
        <div>
          <dl className="facts">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a
            className="inline-block underline mt-6 text-sm"
            href={game.sourceUrl}
          >
            Game source ↗
          </a>
          {game.generation && (
            <div className="mt-6">
              <a className="button" href="#tracker">
                Go to Pokédex ↓
              </a>
            </div>
          )}
        </div>
      </div>
      {game.generation && (
        <div id="tracker" className="scroll-mt-6">
          <Suspense
            key={game.slug}
            fallback={
              <p className="my-12" role="status">
                Loading regional Pokédex…
              </p>
            }
          >
            <RegionalDex game={game} />
          </Suspense>
        </div>
      )}
      {recommendations.length > 0 && (
        <section className="mt-16">
          <h2>Related games</h2>
          <GameGrid games={recommendations} />
        </section>
      )}
    </>
  );
}
