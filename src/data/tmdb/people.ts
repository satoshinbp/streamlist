import tmdb from "@/data/tmdb/fetcher.ts";
import type {
  PersonDetails,
  PersonMovieCredits,
} from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/person/";

const details = async (id: string): Promise<PersonDetails> => {
  return await tmdb.get(`${BASE_PATH}/${id}`);
};

const movieCredits = async (id: string): Promise<PersonMovieCredits> => {
  return await tmdb.get(`${BASE_PATH}/${id}/movie_credits`);
};

export default { details, movieCredits };
