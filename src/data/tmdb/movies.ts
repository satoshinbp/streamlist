import tmdb from "@/data/tmdb/fetcher.ts";
import type {
  MovieDetails,
  MoviePersonCredits,
  MovieWatchProviders,
} from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/movie/";

const details = async (id: number): Promise<MovieDetails> => {
  return await tmdb.get<MovieDetails>(`${BASE_PATH}/${id}`);
};

const credits = async (id: number): Promise<MoviePersonCredits> => {
  return await tmdb.get<MoviePersonCredits>(`${BASE_PATH}/${id}/credits`);
};

const watchProviders = async (id: number): Promise<MovieWatchProviders> => {
  return await tmdb.get<MovieWatchProviders>(
    `${BASE_PATH}/${id}/watch/providers`,
  );
};

export default { details, credits, watchProviders };
