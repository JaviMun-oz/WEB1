import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Gamepad2,
  Layers3,
  MonitorSmartphone,
  Orbit,
  Star,
} from "lucide-react";
import { stats, getFeaturedGames } from "@/lib/games";
import { GameCard } from "@/components/game-card";
const facts = [
  [Gamepad2, stats.total, "Games archived"],
  [Layers3, stats.generations, "Generations"],
  [Orbit, stats.spinOffs, "Spin-offs"],
  [MonitorSmartphone, stats.platforms, "Platforms"],
] as const;
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="relative z-10">
            <div className="label">
              <i /> Pokémon game encyclopedia
            </div>
            <h1>
              Every journey.
              <br />
              <em>One archive.</em>
            </h1>
            <p>
              Rediscover the Pokémon games you grew up with and find a new
              adventure, from Kanto to Paldea.
            </p>
            <div className="actions flex flex-wrap items-center gap-6">
              <a className="button" href="#featured">
                Featured games <ArrowDown size={18} />
              </a>
              <Link href="/games">
                Browse all games <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <div className="ring">
              <b>✦</b>
              <b>✦</b>
              <div className="ball">
                <div />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="stats">
        <div className="wrap grid grid-cols-2 md:grid-cols-4">
          {facts.map(([Icon, value, label]) => (
            <div key={label} className="fact">
              <Icon size={29} aria-hidden="true" />
              <dl className="contents">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </dl>
            </div>
          ))}
        </div>
      </div>
      <section className="wrap featured" id="featured">
        <div className="label flex gap-2 items-center">
          <Star size={15} fill="currentColor" /> Editor’s picks
        </div>
        <h2>Featured games</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {getFeaturedGames().map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>
    </>
  );
}
