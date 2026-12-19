// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Filters } from "@/components/filters";
import { browse } from "@/lib/catalogue";
import { GET } from "@/app/api/games/route";
afterEach(cleanup);
it("retries suggestions through the real catalogue handler with the current filters", async () => {
  const user = userEvent.setup();
  const { fields, sorts, values } = browse("mainline", { year: "2004" });
  vi.mocked(fetch)
    .mockRejectedValueOnce(Error("offline"))
    .mockImplementation(async (url) =>
      GET(new Request(new URL(String(url), "http://localhost"))),
    );
  render(
    <Filters
      action="/games/mainline"
      fields={fields}
      sorts={sorts}
      values={values}
    />,
  );
  const search = screen.getByRole("searchbox");
  await user.type(search, "emerald");
  await user.click(await screen.findByText("Retry suggestions"));
  expect(await screen.findByRole("link", { name: /Emerald/ })).toHaveAttribute(
    "href",
    "/games/emerald",
  );
  const params = new URL(
    String(vi.mocked(fetch).mock.lastCall?.[0]),
    "http://localhost",
  ).searchParams;
  expect(params.get("scope")).toBe("mainline");
  expect(params.get("year")).toBe("2004");
  await user.click(search);
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("link", { name: /Emerald/ })).toBeNull();
});
