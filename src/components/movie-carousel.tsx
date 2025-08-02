import Link from "next/link";
import * as motion from "motion/react-client";
import MoviePoster from "@/components/movie-poster.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";

export default function MovieCarousel({ movies }: { movies: Movie[] }) {
  return (
    <Carousel>
      <CarouselContent>
        {movies.map((movie) => (
          <CarouselItem
            key={movie.id}
            className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href={`/movies/${movie.id}`} className="p-[2.5%]">
                <Card className="py-0">
                  <CardContent className="p-0">
                    <MoviePoster movie={movie} className="rounded-xl" />
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
