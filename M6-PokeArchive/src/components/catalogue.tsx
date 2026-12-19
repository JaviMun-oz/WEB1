import { browse, type Scope, type Query } from "@/lib/catalogue";
import { GameGrid } from "./game-card";
import { Filters } from "./filters";
export type CatalogueProps = { searchParams: Promise<Query> };
export function Catalogue({ scope, query }: { scope: Scope; query: Query }) {
  const { results, ...controls } = browse(scope, query);
  const title = {
    all: "All games",
    mainline: "Mainline games",
    spinoffs: "Spin-offs",
  }[scope];
  return (
    <>
      <div className="label">
        <i />
        Game catalogue
      </div>
      <h1>{title}</h1>
      <Filters
        key={JSON.stringify(controls.values)}
        action={scope === "all" ? "/games" : "/games/" + scope}
        {...controls}
      />
      <h2 className="result-count" aria-live="polite">
        {results.length} {results.length === 1 ? "game" : "games"}
      </h2>
      {results.length ? (
        <GameGrid games={results} />
      ) : (
        <p>Try a different title or clear the filters to see more games.</p>
      )}
    </>
  );
}
