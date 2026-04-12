import Watchlist from "@/components/watchlist.tsx";
import { getSettings } from "@/data/settings.ts";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";

export default async function Home() {
  const ids = await getWatchlist();
  const settings = await getSettings();
  const movies = await Promise.all(
    ids.map(async (id) => {
      const details = await tmdb.movies.details(id);
      const { results: providers } = await tmdb.movies.watchProviders(id);

      return {
        ...details,
        providers,
      };
    }),
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1>Watchlist</h1>
      </div>
      <Watchlist data={movies} subscribedProviders={settings.providers} />
    </div>
  );
}
