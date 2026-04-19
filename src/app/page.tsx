import Watchlist from "@/components/watchlist.tsx";
import { getSettings } from "@/data/settings.ts";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";

export default async function Home() {
  const ids = await getWatchlist();
  const settings = await getSettings();
  const movies = await Promise.all(
    ids.map(async (id) => {
      const [details, { results: providers }, { crew }] = await Promise.all([
        tmdb.movies.details(id),
        tmdb.movies.watchProviders(id),
        tmdb.movies.credits(id),
      ]);

      const director = crew.find((c) => c.job === "Director")?.name;

      return {
        ...details,
        providers,
        director,
      };
    }),
  );

  return (
    <div className="space-y-4">
      <div className="flex items-baseline gap-3">
        <h1>Watchlist</h1>
        <span className="text-muted-foreground text-sm">
          {movies.length} films
        </span>
      </div>
      <Watchlist data={movies} subscribedProviders={settings.providers} />
    </div>
  );
}
