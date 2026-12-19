import { it, expect } from "vitest";
import { completion, combinedSpecies, parseCaught } from "@/lib/tracker";
import lists from "@/data/dex-species.json";
it.each([
  { members: [], caught: [1], count: 0, total: 0, percent: 0 },
  { members: [1, 2], caught: [], count: 0, total: 2, percent: 0 },
  {
    members: [1, 2, 2],
    caught: [2, 1, 1, 99],
    count: 2,
    total: 2,
    percent: 100,
  },
  { members: [1, 2, 3], caught: [2, 2], count: 1, total: 3, percent: 33.3 },
])(
  "counts unique species $count/$total",
  ({ members, caught, count, total, percent }) => {
    expect(
      completion(parseCaught(JSON.stringify(caught)), new Set(members)),
    ).toEqual({ count, total, percent });
  },
);
it("shares Houndour across Paldea and Kitakami without inflating the game total", () => {
  const caught = new Set([228]);
  for (const list of [lists[31], lists[32]])
    expect(completion(caught, new Set(list)).count).toBe(1);
  expect(completion(caught, combinedSpecies("scarlet-violet"))).toEqual({
    count: 1,
    total: 664,
    percent: 0.1,
  });
});
it.each(["[0]", "[-1]", "[3.5]", '["1"]', "{}", "null", "{"])(
  "rejects corrupt progress %s",
  (raw) => expect(() => parseCaught(raw)).toThrow(),
);
