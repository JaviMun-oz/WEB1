type Entry = {
  slug: string;
  title: string;
  releaseYear: number;
  platforms: string[];
  subseries: string;
  description: string;
  coverImage: string;
  sourceUrl: string;
  discontinued?: boolean;
  remake?: boolean;
};
export type Game = Entry &
  (
    | {
        category: "Mainline" | "Remake";
        generation: number;
        region: string;
        versionGroup: string;
      }
    | {
        category: "Spin-off" | "Mobile";
        generation?: never;
        region?: never;
        versionGroup?: never;
      }
  );
