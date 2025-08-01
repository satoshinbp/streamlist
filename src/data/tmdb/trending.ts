import tmdb from "@/data/tmdb/fetcher.ts";

const fetchMovies = async (
  timeWindow: "day" | "week",
): Promise<{
  results: Movie[];
}> => await tmdb.get(`trending/movie/${timeWindow}`);

export default { fetchMovies };
