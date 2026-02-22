import tmdb from "@/data/tmdb/fetcher.ts";
import type { Provider, Region } from "@/data/tmdb/types.type";

const regions = async (): Promise<{
  results: Region[];
}> => await tmdb.get("/watch/providers/regions");

const movie = async (
  watchRegion: string,
): Promise<{
  results: Provider[];
}> => await tmdb.get("/watch/providers/movie", { watchRegion });

export default { regions, movie };
