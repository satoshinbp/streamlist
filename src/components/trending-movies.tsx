import { fetchTrendingMovies } from "@/api/tmdb";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { MoviePoster } from "@/components/movie-poster";

export default async function TrendingMovies() {
  const movies = (await fetchTrendingMovies("day")).results;

  return (
    <Carousel className="w-full max-w-6xl">
      <CarouselContent>
        {movies.map((movie) => (
          <CarouselItem
            key={movie.id}
            className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6"
          >
            <MoviePoster movie={movie} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
