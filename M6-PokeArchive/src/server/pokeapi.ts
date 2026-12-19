import "server-only";
import { pokedexes } from "@/data/pokedexes";
import type { Game } from "@/types/game";
import type { Dex, PokedexData, PokemonEntry } from "@/types/pokedex";
import { ApiError, invalid } from "./api";

type PokeApiDex = Dex & {
  pokemon_entries: {
    entry_number: number;
    pokemon_species: { name: string; url: string };
  }[];
};
const endpoint = "https://pokeapi.co/api/v2/";
const sprites =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";
function normalize(data: PokeApiDex, dex: Dex): PokemonEntry[] {
  if (
    data.id !== dex.id ||
    data.name !== dex.name ||
    !Array.isArray(data.pokemon_entries) ||
    !data.pokemon_entries.length
  )
    throw Error("Invalid Pokédex");
  const seen = new Set<number>();
  return data.pokemon_entries
    .map(({ entry_number: regionalNumber, pokemon_species: species }) => {
      const nationalNumber = Number(
        species.url.match(/\/pokemon-species\/(\d+)\/?$/)?.[1],
      );
      if (
        !Number.isSafeInteger(nationalNumber) ||
        nationalNumber < 1 ||
        !Number.isSafeInteger(regionalNumber) ||
        // Both Unova lists begin with Victini at #000.
        regionalNumber < 0 ||
        typeof species.name !== "string" ||
        !species.name.trim() ||
        seen.has(nationalNumber)
      )
        throw Error("Invalid entry");
      seen.add(nationalNumber);
      return {
        regionalNumber,
        nationalNumber,
        name: species.name,
        sprite: sprites + nationalNumber + ".png",
      };
    })
    .sort((a, b) => a.regionalNumber - b.regionalNumber);
}
export async function getPokedex(
  game: Game,
  choice?: string,
): Promise<PokedexData> {
  const versionGroup = game.versionGroup;
  const available = versionGroup ? pokedexes[versionGroup] : undefined;
  if (!versionGroup || !available?.length)
    throw new ApiError(
      422,
      "UNSUPPORTED_GAME",
      "No regional Pokédex is mapped for this game.",
    );
  const selected =
    choice === undefined
      ? available[0]
      : available.find((d) => d.name === choice || String(d.id) === choice);
  if (!selected) return invalid("Choose a Pokédex listed for this game.");
  const signal = AbortSignal.timeout(8000);
  try {
    const response = await fetch(endpoint + "pokedex/" + selected.id + "/", {
      next: { revalidate: 86400 },
      signal,
    });
    if (!response.ok) throw Error("PokéAPI status " + response.status);
    const data: PokeApiDex = await response.json();
    return {
      slug: game.slug,
      versionGroup,
      pokedexes: available,
      selected,
      entries: normalize(data, selected),
      notice:
        "Regional listings include species that may require another version, trading, events or expansion content. Catch availability varies by game.",
    };
  } catch {
    if (signal.aborted)
      throw new ApiError(
        504,
        "UPSTREAM_TIMEOUT",
        "PokéAPI took too long to respond.",
      );
    throw new ApiError(
      502,
      "UPSTREAM_FAILURE",
      "PokéAPI could not provide this Pokédex.",
    );
  }
}
