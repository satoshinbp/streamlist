"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { MoviePosterProps } from "@/components/movie-poster.tsx";
import MoviePoster from "@/components/movie-poster.tsx";
import { cn } from "@/lib/utils.ts";

export interface MovieLinkProps extends MoviePosterProps {
  disabled?: boolean;
  movie: { id: number; title: string } & MoviePosterProps["movie"];
}

export default function MovieLink({
  movie,
  draggable,
  disabled = false,
  className,
  ...props
}: MovieLinkProps) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
          ref={ref}
        />
        {hovered && (
          <div
            className={cn(
              "absolute top-0 left-0 right-0 bottom-0 p-2",
              "flex items-center justify-center text-center font-bold",
              !ref.current
                ? "text-sm"
                : ref.current.offsetWidth < 100
                  ? "text-xs"
                  : ref.current.offsetWidth < 140
                    ? "text-sm"
                    : ref.current.offsetWidth < 180
                      ? "text-md"
                      : "text-lg",
            )}
          >
            {movie.title}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
