"use client";

import { useRef, useState } from "react";
import { XIcon } from "lucide-react";
import { motion } from "motion/react";
import seedrandom from "seedrandom";
import { toast } from "sonner";
import type { MovieLinkProps } from "@/components/movie-link.tsx";
import MovieLink from "@/components/movie-link.tsx";
import Toolbar from "@/components/toolbar.tsx";
import { Button } from "@/components/ui/button.tsx";
import type { Watch, WatchType } from "@/data/tmdb/types.type";
import { cn } from "@/lib/utils.ts";

const NETFLIX_ID = 8;

const createAnimationValues = (id: number) => {
  const rng = seedrandom(id.toString());

  return {
    scale: 0.8 + rng() * 0.4,
    stiffness: 120 + rng() * 40,
    damping: 16 + rng() * 6,
    bounce: 0.5 + rng() * 0.5,
    delay: rng() * 0.3,
  };
};

export default function WatchList({
  data,
}: {
  data: (MovieLinkProps["movie"] & {
    releaseDate: string;
    popularity: number;
    providers: Record<string, Watch>;
  })[];
}) {
  const [movies, setMovies] = useState(
    data.map((movie) => ({
      ...movie,
      animate: createAnimationValues(movie.id),
    })),
  );
  const [sort, setSort] = useState("releaseDate.desc");
  const [watchProvider, setWatchProvider] = useState(`flatrate.${NETFLIX_ID}`);
  const [region, setRegion] = useState("JP");
  const [width, setWidth] = useState(7);
  const [dragging, setDragging] = useState(false);
  const [overButton, setOverButton] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const sortedMovies = movies
    .sort((a, b) => {
      const [sortBy, sortDir] = sort.split(".");
      const dir = sortDir === "asc" ? 1 : -1;

      if (sortBy === "releaseDate") {
        const aDate = new Date(a[sortBy]);
        const bDate = new Date(b[sortBy]);

        return dir * (aDate.getTime() - bDate.getTime());
      }

      if (sortBy === "popularity") {
        return dir * (a.popularity - b.popularity);
      }

      return 0;
    })
    .map((movie) => {
      const [watch, provider] = watchProvider.split(".") as [WatchType, string];

      return {
        ...movie,
        provided: (movie.providers[region.toLowerCase()]?.[watch] ?? [])
          .map(({ providerId }) => providerId)
          .includes(Number(provider)),
      };
    });

  const handleDelete = (id: number) => {
    toast.promise(
      fetch(`/api/watchlist/${id}`, {
        method: "DELETE",
      }),
      {
        loading: "Removing movie from watchlist...",
        success: () => {
          setMovies((prev) => prev.filter((m) => m.id !== id));

          return "Movie removed from watchlist";
        },
        error: "Failed to remove movie from watchlist",
      },
    );
  };

  return (
    <div className="relative flex flex-col gap-4 my-2">
      <Toolbar
        sort={{ value: sort, onSelect: (value) => setSort(value) }}
        watchProvider={{
          value: watchProvider,
          onSelect: (value) => setWatchProvider(value),
        }}
        region={{
          value: region,
          onSelect: (value) => setRegion(value),
        }}
        slider={{
          value: width,
          onChange: (value) => setWidth(value),
          min: 1,
          max: 12,
        }}
      />

      <div className={cn("grid", colNum(width), gap(width))}>
        {sortedMovies.map((movie) => (
          <motion.div
            key={movie.id}
            drag
            dragSnapToOrigin
            initial={{
              y: -100,
              opacity: 0,
              scale: movie.animate.scale,
            }}
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            transition={{
              type: "spring",
              stiffness: movie.animate.stiffness,
              damping: movie.animate.damping,
              bounce: movie.animate.bounce,
              delay: movie.animate.delay,
            }}
            onDrag={({ clientX, clientY }: PointerEvent) => {
              if (!buttonRef.current) return;

              const buttonRect = buttonRef.current.getBoundingClientRect();
              setOverButton(
                clientX >= buttonRect.left &&
                  clientX <= buttonRect.right &&
                  clientY >= buttonRect.top &&
                  clientY <= buttonRect.bottom,
              );
            }}
            onDragStart={() => setDragging(true)}
            onDragEnd={() => {
              if (overButton) {
                handleDelete(movie.id);
              }
              setDragging(false);
            }}
          >
            <MovieLink
              movie={movie}
              draggable={false}
              unoptimized
              disabled={dragging}
              className={cn(
                rounded(width),
                "w-full",
                movie.provided && "border-red-500",
              )}
            />
          </motion.div>
        ))}
      </div>

      {dragging && (
        <Button
          ref={buttonRef}
          variant={overButton ? "destructive" : "secondary"}
          size="icon"
          className={cn(
            "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 size-10 shadow-lg",
            overButton && "scale-120",
          )}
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
      return "grid-cols-1";
    case 2:
      return "grid-cols-2";
    case 3:
      return "grid-cols-3";
    case 4:
      return "grid-cols-4";
    case 5:
      return "grid-cols-5";
    case 6:
      return "grid-cols-6";
    case 7:
      return "grid-cols-7";
    case 8:
      return "grid-cols-8";
    case 9:
      return "grid-cols-9";
    case 10:
      return "grid-cols-10";
    case 11:
      return "grid-cols-11";
    case 12:
      return "grid-cols-12";
    default:
      return "grid-cols-6";
  }
};

const gap = (width: number) => {
  if (width > 10) return "gap-1";

  if (width > 8) return "gap-2";

  if (width > 6) return "gap-3";

  return "gap-4";
};

const rounded = (width: number) => {
  if (width > 10) return "rounded-sm";

  if (width > 8) return "rounded-md";

  if (width > 6) return "rounded-lg";

  return "rounded-xl";
};
