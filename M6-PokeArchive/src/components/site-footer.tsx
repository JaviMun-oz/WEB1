import { Brand } from "./site-header";
export function SiteFooter() {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <Brand />
        <p>
          Independent fan archive · Game artwork from{" "}
          <a className="underline" href="https://www.pokemon.co.jp/game/">
            The Pokémon Company
          </a>
        </p>
      </div>
    </footer>
  );
}
