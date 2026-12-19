import type { Dex } from "@/types/pokedex";
// Joined by ID from PokeAPI's data/v2/csv/{version_groups,pokedex_version_groups,pokedexes}.csv.
// The first entry is the default. Expansion lists are separate selections.
export const pokedexes: Partial<Record<string, Dex[]>> = {
  "red-blue": [{ id: 2, name: "kanto" }],
  yellow: [{ id: 2, name: "kanto" }],
  "gold-silver": [{ id: 3, name: "original-johto" }],
  crystal: [{ id: 3, name: "original-johto" }],
  "ruby-sapphire": [{ id: 4, name: "hoenn" }],
  emerald: [{ id: 4, name: "hoenn" }],
  "firered-leafgreen": [{ id: 2, name: "kanto" }],
  "diamond-pearl": [{ id: 5, name: "original-sinnoh" }],
  platinum: [{ id: 6, name: "extended-sinnoh" }],
  "heartgold-soulsilver": [{ id: 7, name: "updated-johto" }],
  "black-white": [{ id: 8, name: "original-unova" }],
  "black-2-white-2": [{ id: 9, name: "updated-unova" }],
  "x-y": [
    { id: 12, name: "kalos-central" },
    { id: 13, name: "kalos-coastal" },
    { id: 14, name: "kalos-mountain" },
  ],
  "omega-ruby-alpha-sapphire": [{ id: 15, name: "updated-hoenn" }],
  "sun-moon": [
    { id: 16, name: "original-alola" },
    { id: 17, name: "original-melemele" },
    { id: 18, name: "original-akala" },
    { id: 19, name: "original-ulaula" },
    { id: 20, name: "original-poni" },
  ],
  "ultra-sun-ultra-moon": [
    { id: 21, name: "updated-alola" },
    { id: 22, name: "updated-melemele" },
    { id: 23, name: "updated-akala" },
    { id: 24, name: "updated-ulaula" },
    { id: 25, name: "updated-poni" },
  ],
  "lets-go-pikachu-lets-go-eevee": [{ id: 26, name: "letsgo-kanto" }],
  "sword-shield": [
    { id: 27, name: "galar" },
    { id: 28, name: "isle-of-armor" },
    { id: 29, name: "crown-tundra" },
  ],
  "brilliant-diamond-shining-pearl": [{ id: 5, name: "original-sinnoh" }],
  "legends-arceus": [{ id: 30, name: "hisui" }],
  "scarlet-violet": [
    { id: 31, name: "paldea" },
    { id: 32, name: "kitakami" },
    { id: 33, name: "blueberry" },
  ],
  "red-green-japan": [{ id: 2, name: "kanto" }],
  "blue-japan": [{ id: 2, name: "kanto" }],
  "legends-za": [
    { id: 34, name: "lumiose-city" },
    { id: 35, name: "hyperspace" },
  ],
};
