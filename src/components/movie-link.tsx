"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { MoviePosterProps } from "@/components/movie-poster.tsx";
import MoviePoster from "@/components/movie-poster.tsx";
import { cn } from "@/lib/utils.ts";

export interface MovieLinkProps extends MoviePosterProps {
  disabled?: boolean;
  showDirectorInOverlay?: boolean;
  movie: {
    id: number;
    title: string;
    director?: string;
  } & MoviePosterProps["movie"];
}

export default function MovieLink({
  movie,
  draggable,
  disabled = false,
  showDirectorInOverlay = true,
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
              "absolute top-0 left-0 right-0 bottom-0 p-2 overflow-hidden",
              "flex flex-col items-center justify-center text-center gap-1",
            )}
          >
            <span
              className={cn(
                "font-bold leading-tight line-clamp-3",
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
            </span>
            {showDirectorInOverlay && movie.director && (
              <span
                className={cn(
                  "opacity-70 leading-tight",
                  !ref.current
                    ? "text-xs"
                    : ref.current.offsetWidth < 140
                      ? "text-[10px]"
                      : "text-xs",
                )}
              >
                {movie.director}
              </span>
            )}
          </div>
        )}
      </Link>
    </motion.div>
  );
}
