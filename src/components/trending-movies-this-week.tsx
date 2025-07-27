import { fetchTrendingMovies } from "@/app/api/tmdb/trending";
import MovieCarousel from "@/components/carousel/movie-carousel";

export default async function TrendingMoviesThisWeek() {
  const movies = (await fetchTrendingMovies("week")).results;

  return <MovieCarousel movies={movies} />;
}
