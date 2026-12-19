import { games } from "@/data/games";
const core = games.filter((game) => game.generation);
export const stats = {
  total: games.length,
  mainline: core.length,
  spinOffs: games.length - core.length,
  generations: new Set(core.map((g) => g.generation)).size,
  platforms: new Set(games.flatMap((g) => g.platforms)).size,
};
export function getFeaturedGames() {
  return [
    "legends-za",
    "heartgold",
    "new-pokemon-snap",
    "mystery-dungeon-rescue-team-dx",
  ].map((slug) => {
    const game = games.find((g) => g.slug === slug);
    if (!game) throw Error("Missing featured game " + slug);
    return game;
  });
}
