import Link from "next/link";
import { stats } from "@/lib/games";
export default function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="games-shell">
      <nav
        aria-label="Game categories"
        className="bg-slate-50 border-b border-slate-200"
      >
        <div className="wrap flex items-center justify-between sm:justify-start sm:gap-10">
          <Link href="/games">
            All games <span>{stats.total}</span>
          </Link>
          <Link href="/games/mainline">
            Mainline <span>{stats.mainline}</span>
          </Link>
          <Link href="/games/spinoffs">
            Spin-offs <span>{stats.spinOffs}</span>
          </Link>
        </div>
      </nav>
      <div className="wrap py-12 md:py-16">{children}</div>
    </div>
  );
}
