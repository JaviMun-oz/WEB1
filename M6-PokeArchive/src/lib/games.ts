import { games } from "@/data/games";
import type { Game } from "@/types/game";
export function indexGames(entries: readonly Game[]) {
  const bySlug = new Map<string, Game>();
  for (const game of entries) {
    if (
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(game.slug) ||
      !game.title.trim() ||
      !game.description.trim() ||
      !game.subseries.trim() ||
      !game.platforms.length ||
      game.platforms.some((p) => !p.trim()) ||
      !Number.isInteger(game.releaseYear) ||
      game.releaseYear < 1996 ||
      game.releaseYear > new Date().getFullYear() ||
      !game.coverImage.startsWith("/") ||
      !URL.canParse(game.sourceUrl) ||
      new URL(game.sourceUrl).protocol !== "https:"
    )
      throw Error("Invalid game: " + game.slug);
    if (bySlug.has(game.slug)) throw Error("Duplicate game slug: " + game.slug);
    bySlug.set(game.slug, game);
  }
  return bySlug;
}
const bySlug = indexGames(games);
export function findGameBySlug(slug: string) {
  return bySlug.get(slug);
}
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
    const game = findGameBySlug(slug);
    if (!game) throw Error("Missing featured game " + slug);
    return game;
  });
}
