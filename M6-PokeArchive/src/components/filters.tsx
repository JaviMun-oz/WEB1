"use client";
import { useState, useEffect, useRef } from "react";
import type { Game } from "@/types/game";
import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import type { browse } from "@/lib/catalogue";
type Props = Omit<ReturnType<typeof browse>, "results"> & { action: string };
export function Filters({ fields, sorts, values, action }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [term, setTerm] = useState("");
  const [attempt, retry] = useState(0);
  const [matches, setMatches] = useState<Game[]>([]);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!term.trim()) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      if (!form.current) return;
      const params = new URLSearchParams();
      for (const [key, value] of new FormData(form.current))
        params.set(key, String(value));
      params.set("scope", action.split("/")[2] ?? "all");
      try {
        const response = await fetch("/api/games?" + params, {
          signal: controller.signal,
        });
        if (!response.ok) throw Error();
        const { games }: { games: Game[] } = await response.json();
        if (!controller.signal.aborted) {
          setMatches(games.slice(0, 5));
          setStatus(games.length ? "" : "No matching games");
        }
      } catch {
        if (!controller.signal.aborted) setStatus("Suggestions unavailable");
      }
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term, action, attempt]);
  return (
    <Form
      ref={form}
      onSubmit={() => setTerm("")}
      action={action}
      scroll={false}
      className="filters"
      role="search"
      onChange={(event) => {
        if (event.target instanceof HTMLSelectElement)
          event.currentTarget.requestSubmit();
      }}
    >
      <label className="col-span-full sm:col-span-2">
        Game title
        <input
          type="search"
          autoComplete="off"
          onKeyDown={(e) => {
            if (e.key === "Escape") setTerm("");
          }}
          onChange={(e) => {
            setMatches([]);
            setStatus("Searching…");
            setTerm(e.target.value);
          }}
          name="q"
          defaultValue={values.q}
          placeholder="Search by title…"
        />
      </label>
      {fields.map(({ name, label, options }) => (
        <label key={name}>
          {label}
          <select name={name} defaultValue={values[name]}>
            <option value="">All</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}
      <label>
        Sort by
        <select name="sort" defaultValue={values.sort}>
          {sorts.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex items-center gap-4 col-span-full sm:col-span-2">
        <button className="button" type="submit">
          <Search size={16} />
          Search
        </button>
        <Link
          href={action}
          scroll={false}
          onClick={(e) => {
            setTerm("");
            e.currentTarget.closest("form")?.reset();
          }}
        >
          Clear filters
        </Link>
      </div>
      {term.trim() && (
        <div
          className="col-span-full bg-white rounded-xl px-4 py-2"
          aria-live="polite"
        >
          {status === "Suggestions unavailable" ? (
            <button
              type="button"
              className="cursor-pointer underline"
              onClick={() => {
                setStatus("Searching…");
                retry(attempt + 1);
              }}
            >
              Retry suggestions
            </button>
          ) : (
            status
          )}
          {matches.map((game) => (
            <Link
              className="block py-2"
              key={game.slug}
              prefetch={false}
              href={"/games/" + game.slug}
            >
              {game.title} · {game.releaseYear}
            </Link>
          ))}
        </div>
      )}
    </Form>
  );
}
