import { fetchTrendingMovies } from "@/app/api/tmdb/trending";
import MovieCarousel from "@/components/carousel/movie-carousel";

export default async function TrendingMoviesToday() {
  const movies = (await fetchTrendingMovies("day")).results;

  return <MovieCarousel movies={movies} />;
}
