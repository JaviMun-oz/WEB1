import { games } from "@/data/games";
import { ApiError, failure, invalid, parameters } from "@/server/api";
import { getPokedex } from "@/server/pokeapi";
export async function GET(
  request: Request,
  context: RouteContext<"/api/pokedex/[slug]">,
) {
  try {
    const params = parameters(request);
    for (const key of params.keys())
      if (key !== "dex") invalid("Unknown parameter: " + key);
    const { slug } = await context.params;
    const game = games.find((g) => g.slug === slug);
    if (!game) throw new ApiError(404, "GAME_NOT_FOUND", "Game not found.");
    return Response.json(
      await getPokedex(game, params.get("dex") ?? undefined),
    );
  } catch (error) {
    return failure(error);
  }
}
