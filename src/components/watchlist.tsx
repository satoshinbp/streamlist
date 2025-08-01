import MoviePosterTicker from "@/components/movie-poster-ticker.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function WatchList() {
  const movies = (await tmdb.account.fetchWatchlist()).results;

  return <MoviePosterTicker movies={movies} />;
}
