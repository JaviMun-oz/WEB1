export type Dex = { id: number; name: string };
export type PokemonEntry = {
  regionalNumber: number;
  nationalNumber: number;
  name: string;
  sprite: string;
};
export type PokedexData = {
  slug: string;
  versionGroup: string;
  pokedexes: Dex[];
  selected: Dex;
  entries: PokemonEntry[];
  notice: string;
};
