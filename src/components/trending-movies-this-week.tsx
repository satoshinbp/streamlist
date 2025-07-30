import tmdb from "@/data/tmdb";
import MoviePosterTicker from "@/components/movie-poster-ticker";

export default async function TrendingMoviesThisWeek() {
  const movies = (await tmdb.trending.fetchMovies("week")).results;

  return <MoviePosterTicker movies={movies} />;
}
