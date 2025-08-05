import tmdb from "@/data/tmdb/fetcher.ts";
import type { Movie } from "@/data/tmdb/types.type.ts";

const BASE_PATH = "/account/11187415";

const fetchWatchlist = async (
  page: number,
): Promise<{
  results: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}> => {
  return await tmdb.get(`${BASE_PATH}/watchlist/movies`, {
    page,
  });
};

const addToWatchlist = async (id: number): Promise<void> => {
  return await tmdb.post(`${BASE_PATH}/watchlist`, {
    media_type: "movie",
    media_id: id,
    watchlist: true,
  });
};

const removeFromWatchlist = async (id: number): Promise<void> => {
  return await tmdb.post(`${BASE_PATH}/watchlist`, {
    media_type: "movie",
    media_id: id,
    watchlist: false,
  });
};

export default {
  fetchWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
