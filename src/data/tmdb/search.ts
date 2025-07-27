import { api } from "@/data/tmdb/fetcher";

const route = "search/";

export const searchMovie = async (params: {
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
  return await api.get(`${route}/movie`, params);
};

export const searchPerson = async (params: {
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
  return await api.get(`${route}/person`, params);
};
