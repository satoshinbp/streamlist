"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useState } from "react";
import MoviePoster from "@/components/movie-poster";
import Link from "next/link";

export default function MoviePosterTicker({ movies }: { movies: Movie[] }) {
  const velocity = -80; // px per second
  const [x, setX] = useState(0);
  const [hovered, setHovered] = useState(false);

  useAnimationFrame((_, delta) => {
    if (hovered) return;
    setX((prevX) => prevX + (velocity * delta) / 1000);
  });

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div className="flex gap-10 will-change-transform" style={{ x }}>
        {[...movies, ...movies].map((movie, i) => (
          <motion.div key={i} whileHover={{ scale: 0.9 }}>
            <Link href={`/movies/${movie.id}`}>
              <MoviePoster
                key={i}
                movie={movie}
                className="rounded-xl tracking-widest w-[200px]"
              />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
