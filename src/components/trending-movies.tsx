import { fetchTrendingMovies } from "@/api/tmdb/trending";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import MoviePoster from "@/components/movie-poster";
import { format } from "date-fns";

export default async function TrendingMovies() {
  const movies = (await fetchTrendingMovies("day")).results;

  return (
    <Carousel className="w-full">
      <CarouselContent>
        {movies.map((movie) => (
          <CarouselItem
            key={movie.id}
            className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6"
          >
            <Card className="pt-0 border-none shadow-none">
              <CardContent className="p-0">
                <MoviePoster movie={movie} className="rounded-xl" />
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-1 text-lg md:text-base lg:text-sm xl:text-xs px-2.5">
                <p className="font-semibold">{movie.title}</p>
                <p>{format(new Date(movie.releaseDate), "yyyy-MM-dd")}</p>
              </CardFooter>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
