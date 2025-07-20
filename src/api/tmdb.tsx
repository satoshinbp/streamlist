import { api } from "@/lib/fetcher";

export const fetchTrendingMovies = async (
  timeWindow: "day" | "week"
): Promise<{
  results: {
    id: number;
    posterPath: string;
    title: string;
    overview: string;
    releaseDate: string;
  }[];
}> => await api.get(`trending/movie/${timeWindow}`);
