import { it, expect, vi } from "vitest";
import { GET as catalogue } from "@/app/api/games/route";
import { GET as dex } from "@/app/api/pokedex/[slug]/route";
const games = (query: string) =>
  catalogue(new Request("http://localhost/api/games?" + query));
const pokedex = (slug: string, query = "") =>
  dex(new Request("http://localhost/api/pokedex/" + slug + "?" + query), {
    params: Promise.resolve({ slug }),
  });
const entry = (entry_number: number, id: number, name: string) => ({
  entry_number,
  pokemon_species: {
    name,
    url: "https://pokeapi.co/api/v2/pokemon-species/" + id + "/",
  },
});
const unova = {
  id: 8,
  name: "original-unova",
  pokemon_entries: [entry(1, 495, "snivy"), entry(0, 494, "victini")],
};
async function error(response: Response, status: number, code: string) {
  expect(response.status).toBe(status);
  expect(await response.json()).toEqual({
    error: { code, message: expect.any(String) },
  });
  expect(response.headers.get("cache-control")).toBe("no-store");
}
it("returns only matching editions in the requested order", async () => {
  const response = games("scope=mainline&q=pokemon&year=2004&sort=reverse");
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    count: 3,
    games: [{ slug: "leafgreen" }, { slug: "firered" }, { slug: "emerald" }],
  });
  expect(fetch).not.toHaveBeenCalled();
});
it.each([
  "scope=bad",
  "year=-1",
  "platform=NES",
  "q=a&q=b",
  "sort=random",
  "unknown=x",
  "scope=spinoffs&generation=3",
])("rejects %s", (query) => error(games(query), 400, "INVALID_PARAMETER"));
it.each([
  ["missing", "", 404, "GAME_NOT_FOUND"],
  ["pokemon-duel", "", 422, "UNSUPPORTED_GAME"],
  ["red", "dex=paldea", 400, "INVALID_PARAMETER"],
  ["red", "dex=2&dex=2", 400, "INVALID_PARAMETER"],
  ["red", "region=x", 400, "INVALID_PARAMETER"],
] as const)(
  "rejects %s?%s before calling PokéAPI",
  async (slug, query, status, code) => {
    await error(await pokedex(slug, query), status, code);
    expect(fetch).not.toHaveBeenCalled();
  },
);
it("sorts normalized entries and preserves regional zero separately from the National number", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(Response.json(unova));
  const response = await pokedex("black");
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    versionGroup: "black-white",
    selected: { id: 8 },
    entries: [
      {
        nationalNumber: 494,
        regionalNumber: 0,
        name: "victini",
        sprite: expect.stringMatching(/\/494\.png$/),
      },
      { nationalNumber: 495, regionalNumber: 1, name: "snivy" },
    ],
  });
  expect(fetch).toHaveBeenCalledTimes(1);
});
it.each(["32", "kitakami"])(
  "fetches only the requested regional list %s",
  async (dex) => {
    vi.mocked(fetch).mockResolvedValueOnce(
      Response.json({
        id: 32,
        name: "kitakami",
        pokemon_entries: [entry(1, 167, "spinarak")],
      }),
    );
    const response = await pokedex("scarlet", "dex=" + dex);
    expect(await response.json()).toMatchObject({
      selected: { id: 32 },
      entries: [{ nationalNumber: 167 }],
    });
    expect(fetch).toHaveBeenCalledExactlyOnceWith(
      "https://pokeapi.co/api/v2/pokedex/32/",
      expect.anything(),
    );
  },
);
it.each([
  { id: 9 },
  { pokemon_entries: [] },
  { pokemon_entries: [entry(-1, 1, "bad")] },
  { pokemon_entries: [entry(0, 0, "bad")] },
  { pokemon_entries: [entry(1, 495, " ")] },
  { pokemon_entries: [entry(1, 495, "snivy"), entry(2, 495, "snivy")] },
])("refuses malformed upstream data %j", async (change) => {
  vi.mocked(fetch).mockResolvedValueOnce(
    Response.json({ ...unova, ...change }),
  );
  await error(await pokedex("white"), 502, "UPSTREAM_FAILURE");
});
it("handles an unavailable upstream", async () => {
  vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
  await error(await pokedex("red"), 502, "UPSTREAM_FAILURE");
});
it("distinguishes timeouts from other network errors", async () => {
  vi.spyOn(AbortSignal, "timeout").mockReturnValueOnce(AbortSignal.abort());
  vi.mocked(fetch).mockRejectedValueOnce(Error("timeout"));
  await error(await pokedex("red"), 504, "UPSTREAM_TIMEOUT");
});
it("returns a structured failure on a network rejection", async () => {
  vi.mocked(fetch).mockRejectedValueOnce(Error("offline"));
  await error(await pokedex("red"), 502, "UPSTREAM_FAILURE");
});
