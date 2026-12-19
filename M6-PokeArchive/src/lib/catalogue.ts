import { games } from "@/data/games";
import type { Game } from "@/types/game";
export type Scope = "all" | "mainline" | "spinoffs";
export type Query = Record<string, string | string[] | undefined>;
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const compare = (a: string, b: string) =>
  a.localeCompare(b, "en", { numeric: true });
export function browse(scope: Scope, query: Query) {
  const pool = games.filter(
    (g) => scope === "all" || Boolean(g.generation) === (scope === "mainline"),
  );
  const unique = (values: string[]) => [...new Set(values)].sort(compare);
  const fields = [
    {
      name: "platform",
      label: "Platform",
      options: unique(pool.flatMap((g) => g.platforms)),
    },
    {
      name: "year",
      label: "Release year",
      options: unique(pool.map((g) => String(g.releaseYear))).reverse(),
    },
    {
      name: "generation",
      label: "Generation",
      options: unique(
        pool.flatMap((g) => (g.generation ? [String(g.generation)] : [])),
      ),
    },
    {
      name: "subseries",
      label: "Subseries",
      options: unique(pool.map((g) => g.subseries)),
    },
  ].filter((f) => f.options.length);
  const sorts = [
    ["newest", "Newest first"],
    ["oldest", "Oldest first"],
    ["title", "Title A–Z"],
    ["reverse", "Title Z–A"],
    ["platform", "Platform"],
    ["subseries", "Subseries"],
  ];
  if (scope !== "spinoffs") sorts.push(["generation", "Generation"]);
  const read = (key: string) =>
    typeof query[key] === "string" ? query[key] : "";
  const values: Record<string, string> = {
    q: read("q"),
    sort: sorts.some(([key]) => key === read("sort")) ? read("sort") : "newest",
  };
  for (const field of fields)
    values[field.name] = field.options.includes(read(field.name))
      ? read(field.name)
      : "";
  const term = normalize(values.q);
  const results = pool.filter(
    (g) =>
      normalize(g.title).includes(term) &&
      (!values.platform || g.platforms.includes(values.platform)) &&
      (!values.year || String(g.releaseYear) === values.year) &&
      (!values.generation || String(g.generation) === values.generation) &&
      (!values.subseries || g.subseries === values.subseries),
  );
  results.sort((a, b) => {
    const title = compare(a.title, b.title);
    switch (values.sort) {
      case "title":
        return title;
      case "reverse":
        return -title;
      case "platform":
        return compare(a.platforms[0], b.platforms[0]) || title;
      case "subseries":
        return compare(a.subseries, b.subseries) || title;
      case "generation":
        return (a.generation ?? Infinity) - (b.generation ?? Infinity) || title;
      case "oldest":
        return a.releaseYear - b.releaseYear || title;
      default:
        return b.releaseYear - a.releaseYear || title;
    }
  });
  return { results, fields, sorts, values };
}
export function related(game: Game) {
  const score = (other: Game) =>
    Number(other.subseries === game.subseries) * 2 +
    Number(!!game.generation && game.generation === other.generation);
  return games
    .filter((g) => g.slug !== game.slug && score(g) > 0)
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        Math.abs(a.releaseYear - game.releaseYear) -
          Math.abs(b.releaseYear - game.releaseYear),
    )
    .slice(0, 4);
}
