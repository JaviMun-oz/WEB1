import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Brand() {
  return (
    <Link className="brand" href="/">
      <i aria-hidden="true" />
      Poké<span>Archive</span>
    </Link>
  );
}
export function SiteHeader() {
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <Brand />
        <nav className="flex items-center gap-6 sm:gap-10" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/games">Games</Link>
          <Link href="/tracker">Tracker</Link>
          <a
            className="hidden sm:flex items-center gap-1"
            href="https://www.pokemon.com/us"
          >
            Pokémon.com <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
