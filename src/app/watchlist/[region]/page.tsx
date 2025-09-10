import Watchlist from "@/components/watchlist.tsx";
import tmdb from "@/data/tmdb/index.ts";
import type { Movie } from "@/data/tmdb/types.type.ts";

const NETFLIX_ID = 8;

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

  const inNetflix = await Promise.all(
    movies.map(async (movie) => {
      const { results } = await tmdb.movies.getWatchProviders(movie.id);

      if (!(region in results)) return false;

      return (results[region].flatrate ?? [])
        .map(({ providerId }) => providerId)
        .includes(NETFLIX_ID);
    }),
  );

  return (
    <Watchlist
      data={movies.map((movie, i) => ({
        ...movie,
        netflix: inNetflix[i],
      }))}
    />
  );
}
