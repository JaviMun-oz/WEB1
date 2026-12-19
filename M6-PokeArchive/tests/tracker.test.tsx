// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pokedex } from "@/components/pokedex";
import { Dashboard } from "@/components/dashboard";
import type { PokedexData } from "@/types/pokedex";
const paldea = { id: 31, name: "paldea" },
  kitakami = { id: 32, name: "kitakami" };
const entries = [
  {
    regionalNumber: 1,
    nationalNumber: 906,
    name: "sprigatito",
    sprite: "/906.png",
  },
  {
    regionalNumber: 25,
    nationalNumber: 228,
    name: "houndour",
    sprite: "/228.png",
  },
];
const data: PokedexData = {
  slug: "scarlet",
  versionGroup: "scarlet-violet",
  selected: paldea,
  pokedexes: [paldea, kitakami],
  entries,
  notice: "Regional listings",
};
const game = {
  slug: "scarlet",
  versionGroup: data.versionGroup,
  title: "Pokémon Scarlet",
  coverImage: "/cover-placeholder.svg",
};
const tracker = <Pokedex {...game} initial={data} />;
const dog = () => screen.getByRole("button", { name: /Houndour/ });
const key = "pokearchive:v1:scarlet";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

it("persists keyboard catches, reports progress on the dashboard and keeps Violet independent", async () => {
  const user = userEvent.setup();
  const view = render(tracker);
  dog().focus();
  await user.keyboard(" ");
  expect(dog()).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("50%")).toBeVisible();
  view.unmount();
  const dashboard = render(
    <Dashboard
      games={[game, { ...game, title: "Pokémon Violet", slug: "violet" }]}
    />,
  );
  expect(screen.getByText("1 of 664 caught")).toBeVisible();
  expect(screen.queryByText("Pokémon Violet")).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Open tracker/ })).toHaveAttribute(
    "href",
    "/games/scarlet#tracker",
  );
  dashboard.unmount();
  render(tracker);
  expect(dog()).toHaveAttribute("aria-pressed", "true");
  await user.click(dog());
  expect(screen.getByText("0 of 2 caught")).toBeVisible();
  expect(localStorage.getItem(key)).toBeNull();
});
it("filters by number, name and caught state, and clears empty results", async () => {
  const user = userEvent.setup();
  render(tracker);
  await user.click(dog());
  const search = screen.getByRole("searchbox");
  await user.type(search, "#228");
  expect(screen.queryByRole("button", { name: /Sprigatito/ })).toBeNull();
  await user.selectOptions(screen.getByLabelText("Status"), "uncaught");
  expect(screen.getByText(/No Pokémon match/)).toBeVisible();
  await user.click(screen.getByText("Clear filters"));
  await user.type(search, "HOUND");
  await user.selectOptions(screen.getByLabelText("Status"), "caught");
  expect(dog()).toBeVisible();
});
it("retries a failed region change and keeps a shared catch", async () => {
  const user = userEvent.setup();
  render(tracker);
  await user.click(dog());
  vi.mocked(fetch)
    .mockRejectedValueOnce(Error("offline"))
    .mockResolvedValueOnce(
      Response.json({ ...data, selected: kitakami, entries: [entries[1]] }),
    );
  await user.selectOptions(
    screen.getByLabelText("Regional Pokédex"),
    "kitakami",
  );
  expect(await screen.findByRole("alert")).toHaveTextContent(/connection/);
  await user.click(screen.getByText("Retry"));
  expect(fetch).toHaveBeenLastCalledWith("/api/pokedex/scarlet?dex=kitakami");
  expect(await screen.findByText("1 of 1 caught")).toBeVisible();
  expect(screen.getByText("1 of 664 caught")).toBeVisible();
});
it("recovers damaged saves without erasing them until a catch is made", async () => {
  localStorage.setItem(key, "{broken");
  render(tracker);
  expect(screen.getByRole("alert")).toHaveTextContent(/damaged/);
  expect(localStorage.getItem(key)).toBe("{broken");
  await userEvent.click(dog());
  expect(JSON.parse(localStorage.getItem(key)!)).toEqual([228]);
  expect(screen.queryByRole("alert")).toBeNull();
});
it("resets only after confirmation and preserves the other edition", async () => {
  localStorage.setItem(key, "[228]");
  localStorage.setItem("pokearchive:v1:violet", "[906]");
  vi.spyOn(window, "confirm")
    .mockReturnValueOnce(false)
    .mockReturnValueOnce(true);
  render(tracker);
  const reset = screen.getByText("Reset game");
  await userEvent.click(reset);
  expect(dog()).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(reset);
  expect(localStorage.getItem(key)).toBeNull();
  expect(localStorage.getItem("pokearchive:v1:violet")).toBe("[906]");
});
it("warns when storage is full and allows temporary catches", async () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Quota exceeded");
  });
  render(
    <Pokedex
      {...game}
      slug="violet"
      title="Pokémon Violet"
      initial={{ ...data, slug: "violet" }}
    />,
  );
  await userEvent.click(dog());
  expect(screen.getByRole("alert")).toHaveTextContent(/storage unavailable/);
  expect(dog()).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(dog());
});
