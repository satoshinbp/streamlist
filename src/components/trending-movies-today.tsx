import MoviePosterTicker from "@/components/movie-poster-ticker";
import tmdb from "@/data/tmdb";

export default async function TrendingMoviesToday() {
  const movies = (await tmdb.trending.fetchMovies("day")).results;

  return <MoviePosterTicker movies={movies} />;
}
