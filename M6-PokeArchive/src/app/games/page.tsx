import Link from "next/link";
import { stats } from "@/lib/games";
export const metadata = { title: "Games · PokéArchive" };
export default function GamesPage() {
  return (
    <section className="wrap overview">
      <div className="label">Archive overview</div>
      <h1>
        Pokémon <em>games</em>
      </h1>
      <h2>Mainline · {stats.mainline}</h2>
      <p>
        Follow the core adventures across {stats.generations} generations,
        including remakes and the Legends series. Paired versions count
        separately.
      </p>
      <h2>Spin-offs · {stats.spinOffs}</h2>
      <p>
        Explore the wider world of Pokémon through rescue missions, photography,
        card battles and mobile games, including retired titles.
      </p>
      <Link className="button" href="/#featured">
        See featured games ↓
      </Link>
    </section>
  );
}
