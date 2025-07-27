import tmdb from "@/data/tmdb";
import MovieCarousel from "@/components/carousel/movie-carousel";

export default async function TrendingMoviesToday() {
  const movies = (await tmdb.trending.fetchMovies("day")).results;

  return <MovieCarousel movies={movies} />;
}
