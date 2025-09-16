import tmdb from "@/data/tmdb/fetcher.ts";
import type { PersonDetails } from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/person/";

const getDetails = async (id: string): Promise<PersonDetails> => {
  return await tmdb.get(`${BASE_PATH}/${id}`);
};

export default { getDetails };
