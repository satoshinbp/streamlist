"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import MoviePoster from "@/components/movie-poster.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export default function MoviePosterTicker({ movies }: { movies: Movie[] }) {
  const velocity = -50; // px per second

  const x = useMotionValue(0);

  const [tickerHovered, setTickerHovered] = useState(false);
  const [hoveredPosterIndex, setHoveredPosterIndex] = useState<number | null>(
    null,
  );

  useAnimationFrame((_, delta) => {
    if (tickerHovered) return;
    x.set(x.get() + (velocity * delta) / 1000);
  });

  return (
    <div
      onMouseEnter={() => setTickerHovered(true)}
      onMouseLeave={() => setTickerHovered(false)}
      className="overflow-hidden mask-x-from-90% mask-x-to-100%"
    >
      <motion.div className="flex gap-8" style={{ x }}>
        {[...movies, ...movies].map((movie, i) => {
          const hovered = hoveredPosterIndex === i;

          return (
            <motion.div
              key={i}
              whileHover={{ scale: 0.9 }}
              onMouseEnter={() => setHoveredPosterIndex(i)}
              onMouseLeave={() => setHoveredPosterIndex(null)}
            >
              <Link href={`/movies/${movie.id}`}>
                <MoviePoster
                  key={i}
                  movie={movie}
                  width={200}
                  className={cn(
                    "rounded-xl border-2",
                    hovered && "opacity-30 blur-xs",
                  )}
                />
                {hoveredPosterIndex === i && (
                  <div className="absolute top-0 left-0 right-0 bottom-0 p-2 flex items-center justify-center text-center font-bold text-lg">
                    {movie.title}
                  </div>
                )}
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
