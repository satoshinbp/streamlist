import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import MoviePoster from "@/components/movie-poster";
import { format } from "date-fns";
import Link from "next/link";

export default function MovieCarousel({ movies }: { movies: Movie[] }) {
  return (
    <Carousel>
      <CarouselContent>
        {movies.map((movie) => (
          <CarouselItem
            key={movie.id}
            className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6"
          >
            <Link href={`/movies/${movie.id}`}>
              <Card className="py-0 border-none shadow-none">
                <CardContent className="p-0">
                  <MoviePoster movie={movie} className="rounded-xl" />
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-1 text-lg md:text-base lg:text-sm xl:text-xs px-2.5">
                  <p className="font-semibold">{movie.title}</p>
                  <p>{format(new Date(movie.releaseDate), "yyyy-MM-dd")}</p>
                </CardFooter>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
