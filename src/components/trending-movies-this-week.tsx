import tmdb from "@/data/tmdb";
import MovieCarousel from "@/components/carousel/movie-carousel";

export default async function TrendingMoviesThisWeek() {
  const movies = (await tmdb.trending.fetchMovies("week")).results;

  return <MovieCarousel movies={movies} />;
}
