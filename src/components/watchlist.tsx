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
import type { SubscribedProvider } from "@/data/settings.ts";
import type { Watch, WatchType } from "@/data/tmdb/types.type";
import { cn } from "@/lib/utils.ts";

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

type AnimatedMovie = MovieLinkProps["movie"] & {
  releaseDate: string;
  popularity: number;
  providers: Record<string, Watch>;
  director?: string;
  animate: ReturnType<typeof createAnimationValues>;
  provided?: boolean;
};

function MovieCard({
  movie,
  dragging,
  overButton,
  buttonRef,
  setOverButton,
  setDragging,
  onDelete,
  showDirectorInOverlay = true,
}: {
  movie: AnimatedMovie;
  dragging: boolean;
  overButton: boolean;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  setOverButton: (v: boolean) => void;
  setDragging: (v: boolean) => void;
  onDelete: (id: number) => void;
  showDirectorInOverlay?: boolean;
}) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      initial={{ y: -100, opacity: 0, scale: movie.animate.scale }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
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
        if (overButton) onDelete(movie.id);
        setDragging(false);
      }}
    >
      <MovieLink
        movie={movie}
        draggable={false}
        unoptimized
        disabled={dragging}
        showDirectorInOverlay={showDirectorInOverlay}
        className={cn("w-full rounded-lg", movie.provided && "border-red-500")}
      />
    </motion.div>
  );
}

export default function WatchList({
  data,
  subscribedProviders,
}: {
  data: (MovieLinkProps["movie"] & {
    releaseDate: string;
    popularity: number;
    providers: Record<string, Watch>;
    director?: string;
  })[];
  subscribedProviders: SubscribedProvider[];
}) {
  const [movies, setMovies] = useState(
    data.map((movie) => ({
      ...movie,
      animate: createAnimationValues(movie.id),
    })),
  );
  const [sort, setSort] = useState("releaseDate.desc");
  const [watchType, setWatchType] = useState("flatrate");
  const [filter, setFilter] = useState("all");
  const [groupBy, setGroupBy] = useState("none");
  const [groupSort, setGroupSort] = useState("name.asc");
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
      if (watchType === "rent") {
        const regions = [
          ...new Set(subscribedProviders.map((sub) => sub.region)),
        ];

        return {
          ...movie,
          provided: regions.some((region) => {
            const rentProviders =
              movie.providers[region.toLowerCase()]?.rent ?? [];

            return rentProviders.length > 0;
          }),
        };
      }

      const activeProviders =
        filter === "all"
          ? subscribedProviders
          : subscribedProviders.filter((sub) => {
              return `${sub.providerId}.${sub.region}` === filter;
            });

      return {
        ...movie,
        provided: activeProviders.some((sub) => {
          const regionProviders =
            movie.providers[sub.region.toLowerCase()]?.[
              watchType as WatchType
            ] ?? [];

          return regionProviders.some((p) => p.providerId === sub.providerId);
        }),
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
        watchType={{
          value: watchType,
          onSelect: (value) => setWatchType(value),
        }}
        filter={{ value: filter, onSelect: (value) => setFilter(value) }}
        groupBy={{ value: groupBy, onSelect: (value) => setGroupBy(value) }}
        groupSort={{
          value: groupSort,
          onSelect: (value) => setGroupSort(value),
        }}
        subscriptions={subscribedProviders}
      />

      {groupBy === "director" ? (
        <div className="flex flex-col gap-1">
          {Object.entries(
            sortedMovies.reduce<Record<string, typeof sortedMovies>>(
              (acc, movie) => {
                const key = movie.director ?? "Unknown";
                (acc[key] ??= []).push(movie);

                return acc;
              },
              {},
            ),
          )
            .sort(([a, aGroup], [b, bGroup]) => {
              if (a === "Unknown") return 1;

              if (b === "Unknown") return -1;

              if (groupSort === "count.desc") {
                return bGroup.length - aGroup.length;
              }

              return a.localeCompare(b);
            })
            .map(([director, group], index) => (
              <div
                key={director}
                className="rounded-lg px-3 py-2.5 hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  {groupSort === "count.desc" && (
                    <span className="text-[10px] font-mono text-muted-foreground w-4 text-right shrink-0">
                      {index + 1}
                    </span>
                  )}
                  <p className="text-sm font-semibold truncate">{director}</p>
                  <span className="text-[10px] font-medium text-muted-foreground bg-muted rounded-full px-2 py-0.5 shrink-0">
                    {group.length}
                  </span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {group.map((movie) => (
                    <div key={movie.id} className="w-14 shrink-0">
                      <MovieCard
                        movie={movie}
                        dragging={dragging}
                        overButton={overButton}
                        buttonRef={buttonRef}
                        setOverButton={setOverButton}
                        setDragging={setDragging}
                        onDelete={handleDelete}
                        showDirectorInOverlay={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-9 2xl:grid-cols-11 gap-3">
          {sortedMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              dragging={dragging}
              overButton={overButton}
              buttonRef={buttonRef}
              setOverButton={setOverButton}
              setDragging={setDragging}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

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
