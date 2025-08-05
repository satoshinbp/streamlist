import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";
import type { Movie } from "@/data/tmdb/types.type.ts";

export default async function WatchlistPage() {
  let page = 1;
  const movies: Movie[] = [];
  while (true) {
    const res = await tmdb.account.fetchWatchlist(page);
    movies.push(...res.results);

    if (page >= res.totalPages) break;
    page++;
  }

  return (
    <div className="felx flex-col gap-4">
      <h1>Watchlist</h1>
      <Watchlist data={movies} />
    </div>
  );
}
