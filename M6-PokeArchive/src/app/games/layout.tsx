import Link from "next/link";
import { games } from "@/data/games";
export default function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="games-shell">
      <div className="games-topline">
        <Link href="/">← Back to archive</Link>
        <span>
          THE COLLECTION <b>/{games.length.toString().padStart(2, "0")}</b>
        </span>
      </div>
      {children}
    </div>
  );
}
