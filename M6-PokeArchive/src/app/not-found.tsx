import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap py-24">
      <div className="label">404 · PokéArchive</div>
      <h1>
        Page <em>not found</em>
      </h1>
      <p>
        We couldn’t find this page. Search the catalogue for a game by title.
      </p>
      <Link className="button mt-8" href="/games">
        Browse all games →
      </Link>
    </section>
  );
}
