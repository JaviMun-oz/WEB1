import { Catalogue, type CatalogueProps } from "@/components/catalogue";
export const metadata = { title: "Spin-offs · PokéArchive" };
export default async function Page({ searchParams }: CatalogueProps) {
  return <Catalogue scope="spinoffs" query={await searchParams} />;
}
