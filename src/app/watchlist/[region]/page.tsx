import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";

export default async function WatchlistPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const ids = await getWatchlist();
  const movies = await Promise.all(
    ids.map(async (id) => {
      const details = await tmdb.movies.getDetails(id);
      const { results: providers } = await tmdb.movies.getWatchProviders(id);

      return {
        ...details,
        providers: region in providers ? providers[region] : null,
      };
    }),
  );

  return <Watchlist data={movies} />;
}
