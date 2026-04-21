"use client";

import { useState } from "react";
import { ArrowDownIcon,ArrowUpIcon } from "lucide-react";
import type { MovieLinkProps } from "@/components/movie-link.tsx";
import MovieLink from "@/components/movie-link.tsx";
import { cn } from "@/lib/utils.ts";

type Movie = MovieLinkProps["movie"] & {
  popularity: number;
  releaseDate: string;
};

type SortKey = "releaseDate" | "popularity";
type SortDir = "asc" | "desc";

export default function CreditsSection({
  title,
  movies,
}: {
  title: string;
  movies: Movie[];
}) {
  const [sortKey, setSortKey] = useState<SortKey>("releaseDate");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [popularOnly, setPopularOnly] = useState(false);

  if (movies.length === 0) return null;

  const filtered = movies
    .filter((m) => !popularOnly || m.popularity > 3)
    .sort((a, b) => {
      const valA = sortKey === "releaseDate" ? a.releaseDate : a.popularity;
      const valB = sortKey === "releaseDate" ? b.releaseDate : b.popularity;
      const cmp = valA < valB ? -1 : valA > valB ? 1 : 0;

      return sortDir === "asc" ? cmp : -cmp;
    });

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2>{title}</h2>
        <div className="flex items-center rounded-md border overflow-hidden divide-x text-xs">
          <button
            type="button"
            onClick={() => setSortKey("releaseDate")}
            className={cn(
              "px-3 h-7 font-medium transition-colors",
              sortKey === "releaseDate"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted",
            )}
          >
            Date
          </button>
          <button
            type="button"
            onClick={() => setSortKey("popularity")}
            className={cn(
              "px-3 h-7 font-medium transition-colors",
              sortKey === "popularity"
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted",
            )}
          >
            Popularity
          </button>
          <button
            type="button"
            onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
            className="px-2 h-7 hover:bg-muted transition-colors flex items-center"
            title={sortDir === "asc" ? "Ascending" : "Descending"}
          >
            {sortDir === "asc" ? (
              <ArrowUpIcon className="size-3" />
            ) : (
              <ArrowDownIcon className="size-3" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setPopularOnly((p) => !p)}
            className={cn(
              "px-3 h-7 font-medium transition-colors",
              popularOnly
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted",
            )}
          >
            Popular only
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">No results</p>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-9 2xl:grid-cols-11 gap-2">
          {filtered.map((m) => (
            <MovieLink key={m.id} movie={m} draggable={false} />
          ))}
        </div>
      )}
    </section>
  );
}
