import tmdb from "@/data/tmdb/fetcher.ts";
import type {
  MovieDetails,
  MovieWatchProviders,
} from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/movie/";

const getDetails = async (movie_id: number): Promise<MovieDetails> => {
  return await tmdb.get<MovieDetails>(`${BASE_PATH}/${movie_id}`);
};

const getWatchProviders = async (
  movie_id: number,
): Promise<MovieWatchProviders> => {
  return await tmdb.get<MovieWatchProviders>(
    `${BASE_PATH}/${movie_id}/watch/providers`,
  );
};

export default { getDetails, getWatchProviders };
