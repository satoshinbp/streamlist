import MovieSummaryCard from "@/components/movie-summary-card.tsx";
import tmdb from "@/data/tmdb/index.ts";
import type { Movie } from "@/data/tmdb/types.type";
import { fetchAllData } from "@/lib/hooks/server.ts";

type Props = Readonly<{
  searchParams: Promise<{ query?: string }>;
}>;

export default async function SearchPage(props: Props) {
  const watchlist = await fetchAllData<Movie>(tmdb.account.fetchWatchlist);

  const searchParams = await props.searchParams;
  const query = searchParams.query ?? "";
  const { results: movies } = await tmdb.search.movie({ query });

  return (
    <>
      {movies.length > 0
        ? movies.map((m) => (
            <MovieSummaryCard
              key={m.id}
              movie={{
                ...m,
                inWatchlist: watchlist.map((m) => m.id).includes(m.id),
              }}
            />
          ))
        : "There are no movies that matched your query."}
    </>
  );
}
