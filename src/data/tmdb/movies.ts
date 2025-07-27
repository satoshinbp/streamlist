import { api } from "@/data/tmdb/fetcher";

const route = "movie/";

export const getMovie = async (movie_id: string): Promise<MovieDetail> => {
  return await api.get(`${route}/${movie_id}`);
};
