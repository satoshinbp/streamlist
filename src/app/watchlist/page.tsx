import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function WatchlistPage() {
  const movies = (await tmdb.account.fetchWatchlist()).results;

  return (
    <div className="felx flex-col gap-4">
      <h1>Watch List</h1>
      <Watchlist movies={movies} />
    </div>
  );
}
