import MoviePosterTicker from "@/components/movie-poster-ticker.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function TrendingMoviesToday() {
  const movies = (await tmdb.trending.fetchMovies("day")).results;

  return <MoviePosterTicker movies={movies} />;
}
