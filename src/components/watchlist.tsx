import tmdb from "@/data/tmdb";
import MoviePosterTicker from "@/components/movie-poster-ticker";

export default async function WatchList() {
  const movies = (await tmdb.account.fetchWatchlist()).results;

  return <MoviePosterTicker movies={movies} />;
}
