import tmdb from "@/data/tmdb/fetcher.ts";
import type { Movie } from "@/data/tmdb/types.type";

const fetchMovies = async (
  timeWindow: "day" | "week",
): Promise<{
  results: Movie[];
}> => await tmdb.get(`/trending/movie/${timeWindow}`);

export default { fetchMovies };
