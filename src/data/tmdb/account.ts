import tmdb from "@/data/tmdb/fetcher.ts";

const BASE_PATH = "account/11187415/";

const fetchWatchlist = async (): Promise<{
  results: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}> => {
  return await tmdb.get(`${BASE_PATH}/watchlist/movies`);
};

export default { fetchWatchlist };
