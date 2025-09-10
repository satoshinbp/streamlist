import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";
import type { Movie } from "@/data/tmdb/types.type.ts";

export default async function WatchlistPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;

  let page = 1;
  const movies: Movie[] = [];
  while (true) {
    const res = await tmdb.account.fetchWatchlist(page);
    movies.push(...res.results);

    if (page >= res.totalPages) break;
    page++;
  }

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
