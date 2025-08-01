import MoviePosterTicker from "@/components/movie-poster-ticker";
import tmdb from "@/data/tmdb";

export default async function WatchList() {
  const movies = (await tmdb.account.fetchWatchlist()).results;

  return <MoviePosterTicker movies={movies} />;
}
