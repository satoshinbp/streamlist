"use client";

import { useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import MovieLink from "@/components/movie-link.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";

export default function MoviePosterTicker({ movies }: { movies: Movie[] }) {
  const velocity = -50; // px per second
  const x = useMotionValue(0);
  const [tickerHovered, setTickerHovered] = useState(false);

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
      <motion.div className="flex gap-1 sm:gap-2 md:gap-4" style={{ x }}>
        {[...movies, ...movies].map((movie, i) => (
          <MovieLink
            key={i}
            movie={movie}
            className="w-[100px] sm:w-[140px] md:w-[180px]"
          />
        ))}
      </motion.div>
    </div>
  );
}
