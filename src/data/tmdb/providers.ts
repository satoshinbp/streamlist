import tmdb from "@/data/tmdb/fetcher.ts";
import type { Region } from "@/data/tmdb/types.type";

const regions = async (): Promise<{
  results: Region[];
}> => await tmdb.get("/watch/providers/regions");

export default { regions };
