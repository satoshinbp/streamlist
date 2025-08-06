"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { MoviePosterProps } from "@/components/movie-poster.tsx";
import MoviePoster from "@/components/movie-poster.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export default function MovieLink({
  movie,
  draggable,
  disabled = false,
  className,
  ...props
}: {
  movie: Movie;
  disabled?: boolean;
} & MoviePosterProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 0.9 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        href={`/movies/${movie.id}`}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
          }
        }}
        draggable={draggable}
      >
        <MoviePoster
          movie={movie}
          draggable={draggable}
          className={cn(
            "rounded-xl border-2",
            hovered && "opacity-30 blur-xs",
            className,
          )}
          {...props}
        />
        {hovered && (
          <div className="absolute top-0 left-0 right-0 bottom-0 p-2 flex items-center justify-center text-center font-bold text-lg">
            {movie.title}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
