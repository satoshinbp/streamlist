"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import MoviePoster from "@/components/movie-poster.tsx";
import { Slider } from "@/components/ui/slider.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export default function WatchList({ movies }: { movies: Movie[] }) {
  const [width, setWidth] = useState(7);

  return (
    <div className="flex flex-col gap-4 my-2">
      <Slider
        value={[width]}
        min={1}
        max={12}
        onValueChange={([value]) => setWidth(value)}
        className="w-[20%]"
      />
      <motion.div drag className="w-8 h-8 bg-primary"></motion.div>

      <div className={cn("grid", colNum(width), gap(width))}>
        {movies.map((movie) => {
          return (
            <Link href={`/movies/${movie.id}`} key={movie.id}>
              <MoviePoster
                movie={movie}
                width="100%"
                className={cn("border-2", rounded(width))}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

const colNum = (width: number) => {
  switch (width) {
    case 1:
      return "grid-cols-12";
    case 2:
      return "grid-cols-11";
    case 3:
      return "grid-cols-10";
    case 4:
      return "grid-cols-9";
    case 5:
      return "grid-cols-8";
    case 6:
      return "grid-cols-7";
    case 7:
      return "grid-cols-6";
    case 8:
      return "grid-cols-5";
    case 9:
      return "grid-cols-4";
    case 10:
      return "grid-cols-3";
    case 11:
      return "grid-cols-2";
    case 12:
      return "grid-cols-1";
    default:
      return "grid-cols-6";
  }
};

const gap = (width: number) => {
  if (width <= 2) return "gap-1";

  if (width <= 4) return "gap-2";

  if (width <= 6) return "gap-3";

  return "gap-4";
};

const rounded = (width: number) => {
  if (width <= 2) return "rounded-sm";

  if (width <= 4) return "rounded-md";

  if (width <= 6) return "rounded-lg";

  return "rounded-xl";
};
