"use client";
import { Progress } from "./progress";
import { useProgress, toggleCaught, resetProgress } from "@/hooks/use-progress";
import { combinedSpecies, filterEntries } from "@/lib/tracker";
import { Check, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { PokedexData } from "@/types/pokedex";
function label(name: string) {
  return name.replaceAll("-", " ").replace(/\b[a-z]/g, (c) => c.toUpperCase());
}
export function Pokedex({
  slug,
  title,
  initial,
  error,
}: {
  slug: string;
  title: string;
  initial?: PokedexData;
  error?: string;
}) {
  const [data, setData] = useState(initial);
  const [message, setMessage] = useState(error);
  const [pending, setPending] = useState(false);
  const [choice, setChoice] = useState(initial?.selected.name);
  const [limit, setLimit] = useState(48);
  const saved = useProgress([slug])?.[slug];
  const caught = saved?.caught ?? new Set<number>();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const visible = filterEntries(data?.entries ?? [], caught, query, status);
  const regional = new Set(data?.entries.map((e) => e.nationalNumber));
  const combined = combinedSpecies(data?.versionGroup ?? "");
  for (const id of regional) combined.add(id);
  function clear() {
    setQuery("");
    setStatus("all");
    setLimit(48);
  }
  async function load(name?: string) {
    setChoice(name);
    setMessage(undefined);
    setPending(true);
    try {
      const response = await fetch(
        "/api/pokedex/" +
          slug +
          (name ? "?dex=" + encodeURIComponent(name) : ""),
      );
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error.message);
        return;
      }
      setData(result);
      clear();
      setLimit(48);
    } catch {
      setMessage("Couldn’t load the Pokédex. Check your connection.");
    } finally {
      setPending(false);
    }
  }
  return (
    <section
      className="mt-14 border-t border-slate-200 pt-8"
      aria-busy={pending}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h2 className="my-0!">Regional Pokédex</h2>
        {data && data.pokedexes.length > 1 && (
          <select
            aria-label="Regional Pokédex"
            className="border border-slate-300 rounded-lg p-3 font-bold"
            disabled={pending}
            value={choice}
            onChange={(e) => load(e.target.value)}
          >
            {data.pokedexes.map((d) => (
              <option key={d.id} value={d.name}>
                {label(d.name)}
              </option>
            ))}
          </select>
        )}
      </div>
      {pending ? (
        <p role="status">Loading Pokédex…</p>
      ) : message ? (
        <div role="alert">
          <p>{message}</p>
          <button
            className="button mt-3 cursor-pointer"
            onClick={() => load(choice)}
          >
            Retry
          </button>
        </div>
      ) : (
        data && (
          <>
            <p className="max-w-3xl text-sm">{data.notice}</p>
            {saved?.warning && <p role="alert">{saved.warning}</p>}
            {saved ? (
              <div className="grid gap-4 my-6 sm:grid-cols-2">
                <Progress
                  title={label(data.selected.name)}
                  caught={caught}
                  members={regional}
                />
                {data.pokedexes.length > 1 && (
                  <Progress
                    title="All regions · unique species"
                    caught={caught}
                    members={combined}
                  />
                )}
              </div>
            ) : (
              <p role="status">Loading saved progress…</p>
            )}
            <div className="tracker-controls">
              <label>
                Find Pokémon
                <input
                  type="search"
                  placeholder="Name or number"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setLimit(48);
                  }}
                />
              </label>
              <label>
                Status
                <select
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                    setLimit(48);
                  }}
                >
                  <option value="all">All Pokémon</option>
                  <option value="caught">Caught</option>
                  <option value="uncaught">Uncaught</option>
                </select>
              </label>
              <button
                className="reset"
                disabled={!caught.size}
                onClick={() => resetProgress(slug, title)}
              >
                Reset game
              </button>
            </div>
            <p className="my-4 text-sm" role="status">
              Showing {Math.min(limit, visible.length)} of {visible.length}{" "}
              matches
            </p>
            {!visible.length && (
              <div className="empty">
                <p>No Pokémon match these filters.</p>
                <button className="button mt-4" onClick={clear}>
                  Clear filters
                </button>
              </div>
            )}
            <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {visible.slice(0, limit).map((entry) => (
                <li key={entry.nationalNumber}>
                  <button
                    className="species"
                    disabled={!saved}
                    aria-label={label(entry.name) + " caught"}
                    aria-pressed={caught.has(entry.nationalNumber)}
                    onClick={() => toggleCaught(slug, entry.nationalNumber)}
                  >
                    <span className="label">
                      #{String(entry.regionalNumber).padStart(3, "0")}
                    </span>
                    <Image
                      src={entry.sprite}
                      width={96}
                      height={96}
                      unoptimized
                      alt={label(entry.name) + " sprite"}
                      className="mx-auto"
                      onError={(e) => {
                        e.currentTarget.alt = "Sprite unavailable";
                        e.currentTarget.src = "/cover-placeholder.svg";
                      }}
                    />
                    <strong className="block text-sm">
                      {label(entry.name)}
                    </strong>
                    <span className="text-xs text-slate-600">
                      National #{entry.nationalNumber}
                    </span>
                    <span className="catch-state">
                      {caught.has(entry.nationalNumber) ? (
                        <>
                          <Check size={15} />
                          Caught
                        </>
                      ) : (
                        <>
                          <Plus size={15} />
                          Uncaught
                        </>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            {limit < visible.length && (
              <button
                className="button mt-6 cursor-pointer"
                onClick={() => setLimit(limit + 48)}
              >
                Show more Pokémon
              </button>
            )}
          </>
        )
      )}
    </section>
  );
}
