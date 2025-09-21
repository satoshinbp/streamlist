import MovieCard from "@/components/movie-card.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";

type Props = Readonly<{
  searchParams: Promise<{ query?: string }>;
}>;

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const query = searchParams.query;

  if (!query) {
    return "Please provide a search query.";
  }

  const { results: movies } = await tmdb.search.movie({ query });
  const ids = await getWatchlist();

  return (
    <>
      {movies.length > 0
        ? movies.map((m) => (
            <MovieCard
              key={m.id}
              movie={{ ...m, watchlist: ids.includes(m.id) }}
            />
          ))
        : "There are no movies that matched your query."}
    </>
  );
}
