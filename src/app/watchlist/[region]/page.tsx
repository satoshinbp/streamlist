import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";

export default async function WatchlistPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const movies = await getWatchlist();

  const { region } = await params;
  const providers = await Promise.all(
    movies.map(async (movie) => {
      const { results } = await tmdb.movies.getWatchProviders(movie.id);

      return region in results ? results[region] : null;
    }),
  );

  return (
    <Watchlist
      data={movies.map((movie, i) => ({
        ...movie,
        providers: providers[i],
      }))}
    />
  );
}
