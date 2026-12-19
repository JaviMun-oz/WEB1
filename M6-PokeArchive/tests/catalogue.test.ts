import { it, expect, describe } from "vitest";
import { existsSync } from "node:fs";
import { games } from "@/data/games";
import { browse } from "@/lib/catalogue";
import { findGameBySlug, indexGames, getFeaturedGames } from "@/lib/games";
import { pokedexes } from "@/data/pokedexes";
import lists from "@/data/dex-species.json";

describe("archive integrity", () => {
  it("resolves every edition and local cover, with no slug collisions", () => {
    expect(indexGames(games).size).toBe(126);
    for (const game of games) {
      expect(findGameBySlug(game.slug)).toEqual(game);
      expect(existsSync("public" + game.coverImage), game.slug).toBe(true);
      if (game.generation) {
        expect(game.region).toBeTruthy();
        const dexes = pokedexes[game.versionGroup];
        expect(dexes?.length, game.slug).toBeGreaterThan(0);
        for (const dex of dexes ?? []) {
          const ids = (lists as Record<number, number[]>)[dex.id];
          expect(ids.length).toBeGreaterThan(0);
          expect(new Set(ids).size).toBe(ids.length);
          expect(ids.every((id) => Number.isSafeInteger(id) && id > 0)).toBe(
            true,
          );
        }
      }
    }
    expect(getFeaturedGames().map((g) => g.slug)).toContain("heartgold");
    expect(findGameBySlug("missing")).toBeUndefined();
    expect(findGameBySlug("constructor")).toBeUndefined();
  });
  it("rejects duplicate slugs even with different titles", () =>
    expect(() =>
      indexGames([games[0], { ...games[1], slug: games[0].slug }]),
    ).toThrow(/Duplicate/));
  it.each([
    { slug: "/games/red" },
    { title: " " },
    { releaseYear: 1995 },
    { platforms: [] },
    { sourceUrl: "bad" },
  ])("rejects invalid fields %j", (invalid) =>
    expect(() => indexGames([{ ...games[0], ...invalid }])).toThrow(
      /Invalid game/,
    ),
  );
});
it("matches accents and punctuation independently of case", () => {
  expect(
    browse("all", { q: "POKEMON legends za" }).results.map((g) => g.slug),
  ).toEqual(["legends-za"]);
});
it("combines platform, generation and year while retaining remakes", () => {
  expect(
    browse("mainline", {
      year: "2004",
      generation: "3",
      platform: "Game Boy Advance",
      sort: "title",
    }).results.map((g) => g.slug),
  ).toEqual(["emerald", "firered", "leafgreen"]);
  expect(browse("spinoffs", { q: "Emerald" }).results).toEqual([]);
});
it("orders Ranger games chronologically and reverses the order", () => {
  const years = (sort: string) =>
    browse("spinoffs", { subseries: "Ranger", sort }).results.map(
      (g) => g.releaseYear,
    );
  expect(years("oldest")).toEqual([2006, 2008, 2010]);
  expect(years("newest")).toEqual([2010, 2008, 2006]);
});
