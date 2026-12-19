import lists from "@/data/dex-species.json";
import { pokedexes } from "@/data/pokedexes";
import type { PokemonEntry } from "@/types/pokedex";

// PokéAPI /pokedex/{id} membership snapshot. Use National numbers so the
// dashboard needs no requests and regional overlaps only count once.
const species: Record<number, number[]> = lists;
export function combinedSpecies(group: string) {
  return new Set(pokedexes[group]?.flatMap((d) => species[d.id]));
}
export function parseCaught(raw: string | null) {
  if (raw === null) return new Set<number>();
  const ids: unknown = JSON.parse(raw);
  if (
    !Array.isArray(ids) ||
    ids.some((id) => !Number.isSafeInteger(id) || id < 1)
  )
    throw Error("Invalid saved progress");
  return new Set<number>(ids);
}
export function completion(caught: Set<number>, members: Set<number>) {
  const count = [...caught].filter((id) => members.has(id)).length;
  const total = members.size;
  return {
    count,
    total,
    percent: total ? Math.floor((count * 1000) / total) / 10 : 0,
  };
}
export function filterEntries(
  entries: PokemonEntry[],
  caught: Set<number>,
  query: string,
  status: string,
) {
  const term = query
    .trim()
    .toLowerCase()
    .replace(/^#/, "")
    .replaceAll(" ", "-");
  return entries.filter((e) => {
    const matches =
      !term ||
      e.name.includes(term) ||
      Number(term) === e.nationalNumber ||
      Number(term) === e.regionalNumber;
    return (
      matches &&
      (status === "all" ||
        caught.has(e.nationalNumber) === (status === "caught"))
    );
  });
}
