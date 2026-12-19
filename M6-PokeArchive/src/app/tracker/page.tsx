import { games } from "@/data/games";
import { pokedexes } from "@/data/pokedexes";
import { Dashboard } from "@/components/dashboard";
export const metadata = { title: "My tracker · PokéArchive" };
export default function Tracker() {
  const supported = games.flatMap(
    ({ slug, title, versionGroup, coverImage }) =>
      versionGroup && pokedexes[versionGroup]
        ? [{ slug, title, versionGroup, coverImage }]
        : [],
  );
  return (
    <section className="wrap py-14 min-h-[65vh]">
      <div className="label">
        <i />
        Pokédex progress
      </div>
      <h1>
        My <em>tracker</em>
      </h1>
      <p className="max-w-2xl mb-8">
        Progress is saved in this browser. Each game counts a species once
        across all its regional lists, including expansions.
      </p>
      <Dashboard games={supported} />
    </section>
  );
}
