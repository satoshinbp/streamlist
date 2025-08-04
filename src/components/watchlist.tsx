"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { XIcon } from "lucide-react";
import { motion } from "motion/react";
import MoviePoster from "@/components/movie-poster.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Slider } from "@/components/ui/slider.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export default function WatchList({ movies }: { movies: Movie[] }) {
  const [width, setWidth] = useState(7);
  const [dragging, setDragging] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative flex flex-col gap-4 my-2">
      <Slider
        value={[width]}
        min={1}
        max={12}
        onValueChange={([value]) => setWidth(value)}
        className="w-[20%]"
      />

      <div className={cn("grid", colNum(width), gap(width))}>
        {movies.map((movie) => {
          return (
            <motion.div
              key={movie.id}
              drag
              dragSnapToOrigin
              onDragStart={() => setDragging(true)}
              onDragEnd={({ clientX, clientY }: PointerEvent) => {
                if (!buttonRef.current) return;

                const buttonRect = buttonRef.current.getBoundingClientRect();

                const isOverButton =
                  clientX >= buttonRect.left &&
                  clientX <= buttonRect.right &&
                  clientY >= buttonRect.top &&
                  clientY <= buttonRect.bottom;

                if (isOverButton) {
                  console.log(`🎯 Dropped on button: ${movie.title}`);
                }

                setDragging(false);
              }}
            >
              <Link
                href={`/movies/${movie.id}`}
                onClick={(e) => {
                  if (dragging) {
                    e.preventDefault();
                  }
                }}
                draggable={false}
              >
                <MoviePoster
                  movie={movie}
                  width="100%"
                  className={cn("border-2", rounded(width))}
                  draggable={false}
                />
              </Link>
            </motion.div>
          );
        })}
      </div>

      {dragging && (
        <Button
          ref={buttonRef}
          variant="secondary"
          size="icon"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 size-10 shadow-lg"
        >
          <XIcon />
        </Button>
      )}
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
