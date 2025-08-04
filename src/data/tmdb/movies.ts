import tmdb from "@/data/tmdb/fetcher.ts";
import type { MovieDetail } from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/movie/";

const getDetails = async (movie_id: string): Promise<MovieDetail> => {
  return await tmdb.get(`${BASE_PATH}/${movie_id}`);
};

export default { getDetails };
