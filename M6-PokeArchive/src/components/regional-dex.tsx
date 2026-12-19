import { connection } from "next/server";
import { getPokedex } from "@/server/pokeapi";
import { ApiError } from "@/server/api";
import { Pokedex } from "./pokedex";
import type { Game } from "@/types/game";
export async function RegionalDex({ game }: { game: Game }) {
  await connection();
  let initial;
  try {
    initial = await getPokedex(game);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 422) return <p className="mt-8">{error.message}</p>;
    return (
      <Pokedex slug={game.slug} title={game.title} error={error.message} />
    );
  }
  return <Pokedex slug={game.slug} title={game.title} initial={initial} />;
}
