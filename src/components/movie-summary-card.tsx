"use client";

import { Plus } from "lucide-react";
import { toast } from "sonner";
import MoviePoster from "@/components/movie-poster.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
} from "@/components/ui/card.tsx";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { formatDisplayDate } from "@/lib/date.ts";
import { truncateText } from "@/lib/text.ts";

export default function MovieSummaryCard({ movie }: { movie: Movie }) {
  const addToWatchlist = () => {
    toast.promise(
      fetch("/api/watchlist/add", {
        method: "POST",
        body: JSON.stringify({ id: movie.id }),
      }),
      {
        loading: "Adding to watchlist...",
        success: "Added to watchlist!",
        error: "Failed to add to watchlist.",
      },
    );
  };

  return (
    <Card className="p-0 flex flex-row gap-0">
      <MoviePoster
        movie={movie}
        width={144}
        className="rounded-l-xl border-none"
      />
      <div className="py-4 flex flex-col justify-between w-full">
        <CardHeader>
          <p className="text-title">{movie.title}</p>
          {movie.releaseDate && (
            <p className="text-subtitle">
              {formatDisplayDate(movie.releaseDate)}
            </p>
          )}
          <CardAction>
            <Button variant="ghost" size="icon" onClick={addToWatchlist}>
              <Plus />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>{truncateText(movie.overview, 300)}</CardContent>
      </div>
    </Card>
  );
}
