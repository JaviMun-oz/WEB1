import { Catalogue, type CatalogueProps } from "@/components/catalogue";
export const metadata = { title: "All games · PokéArchive" };
export default async function Page({ searchParams }: CatalogueProps) {
  return <Catalogue scope="all" query={await searchParams} />;
}
