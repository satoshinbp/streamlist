import MoviePosterTicker from "@/components/movie-poster-ticker";
import tmdb from "@/data/tmdb";

export default async function TrendingMoviesThisWeek() {
  const movies = (await tmdb.trending.fetchMovies("week")).results;

  return <MoviePosterTicker movies={movies} />;
}
