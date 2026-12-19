import { Catalogue, type CatalogueProps } from "@/components/catalogue";
export const metadata = { title: "Mainline games · PokéArchive" };
export default async function Page({ searchParams }: CatalogueProps) {
  return <Catalogue scope="mainline" query={await searchParams} />;
}
