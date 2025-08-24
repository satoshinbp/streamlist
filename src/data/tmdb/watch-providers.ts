import tmdb from "@/data/tmdb/fetcher.ts";
import type { Region } from "@/data/tmdb/types.type";

const fetchAvailableRegions = async (): Promise<{
  results: Region[];
}> => await tmdb.get("/watch/providers/regions");

export default { fetchAvailableRegions };
