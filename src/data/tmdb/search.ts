import tmdb from "@/data/tmdb/fetcher.ts";
import type { Movie, Person } from "@/data/tmdb/types.type.ts";

const BASE_URL = "search/";

export const movie = async (params: {
  query: string;
  includeAdult?: boolean;
  language?: string;
  page?: number;
  region?: string;
  year?: string;
}): Promise<{
  results: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}> => {
  return await tmdb.get(`${BASE_URL}/movie`, params);
};

export const person = async (params: {
  query: string;
  includeAdult?: boolean;
  language?: string;
  page?: number;
}): Promise<{
  results: Person[];
  page: number;
  totalPages: number;
  totalResults: number;
}> => {
  return await tmdb.get(`${BASE_URL}/person`, params);
};

export default {
  movie,
  person,
};
