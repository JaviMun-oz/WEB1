"use client";
import { useEffect, useSyncExternalStore } from "react";
import { parseCaught } from "@/lib/tracker";

type RecordState = { caught: Set<number>; warning?: string };
type Saves = Record<string, RecordState>;
const prefix = "pokearchive:v1:";
const temporary = new Map<string, Set<number>>();
const unavailable =
  "Browser storage unavailable. Changes last only until you reload or close this tab.";
const empty = new Set<number>();
const listeners = new Set<() => void>();
let snapshot: Saves | null = null;

function read(slug: string): RecordState {
  const fallback = temporary.get(slug);
  if (fallback) return { caught: fallback, warning: unavailable };
  let raw;
  try {
    raw = window.localStorage.getItem(prefix + slug);
  } catch {
    return { caught: empty, warning: unavailable };
  }
  try {
    return { caught: parseCaught(raw) };
  } catch {
    return {
      caught: empty,
      warning: "Saved progress is damaged. A new catch will replace it.",
    };
  }
}
function update(slug: string) {
  snapshot = { ...snapshot, [slug]: read(slug) };
  listeners.forEach((fn) => fn());
}
function sync(event: StorageEvent) {
  for (const slug of Object.keys(snapshot ?? {})) {
    if (event.key === null || event.key === prefix + slug) update(slug);
  }
}
function subscribe(fn: () => void) {
  if (!listeners.size) window.addEventListener("storage", sync);
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      window.removeEventListener("storage", sync);
      snapshot = null;
    }
  };
}
function getSnapshot() {
  return snapshot;
}
function serverSnapshot() {
  return null;
}
function write(slug: string, ids: Set<number>) {
  try {
    if (ids.size)
      window.localStorage.setItem(prefix + slug, JSON.stringify([...ids]));
    else window.localStorage.removeItem(prefix + slug);
    temporary.delete(slug);
  } catch {
    temporary.set(slug, ids);
  }
  update(slug);
}
export function useProgress(slugs: readonly string[]) {
  const saves = useSyncExternalStore(subscribe, getSnapshot, serverSnapshot);
  // Register only the games needed by the current view, after hydration.
  const key = slugs.join(",");
  useEffect(() => {
    const next = { ...snapshot };
    for (const slug of key.split(",")) next[slug] = read(slug);
    snapshot = next;
    listeners.forEach((fn) => fn());
  }, [key]);
  return saves;
}
export function toggleCaught(slug: string, id: number) {
  const ids = new Set(read(slug).caught);
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  write(slug, ids);
}
export function resetProgress(slug: string, title: string) {
  if (
    window.confirm(
      "Reset all caught Pokémon in " +
        title +
        " across every regional Pokédex? This cannot be undone.",
    )
  )
    write(slug, new Set());
}
