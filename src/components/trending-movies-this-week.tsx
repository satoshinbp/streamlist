import MoviePosterTicker from "@/components/movie-poster-ticker.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function TrendingMoviesThisWeek() {
  const movies = (await tmdb.trending.fetchMovies("week")).results;

  return <MoviePosterTicker movies={movies} />;
}
