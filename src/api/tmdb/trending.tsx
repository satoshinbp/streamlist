import { api } from "@/lib/fetcher";

export const fetchTrendingMovies = async (
  timeWindow: "day" | "week"
): Promise<{
  results: Movie[];
}> => await api.get(`trending/movie/${timeWindow}`);
