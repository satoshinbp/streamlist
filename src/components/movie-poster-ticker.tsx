"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useState } from "react";
import MoviePoster from "@/components/movie-poster";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function MoviePosterTicker({ movies }: { movies: Movie[] }) {
  const velocity = -100; // px per second
  const [x, setX] = useState(0);
  const [tickerHovered, setTickerHovered] = useState(false);
  const [hoveredPosterIndex, setHoveredPosterIndex] = useState<number | null>(
    null
  );

  useAnimationFrame((_, delta) => {
    if (tickerHovered) return;
    setX((prevX) => prevX + (velocity * delta) / 1000);
  });

  return (
    <div
      onMouseEnter={() => setTickerHovered(true)}
      onMouseLeave={() => setTickerHovered(false)}
    >
      <motion.div className="flex gap-10 will-change-transform" style={{ x }}>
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
                  className={cn(
                    "rounded-xl tracking-widest w-[200px]",
                    hovered && "opacity-30 blur-xs"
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
