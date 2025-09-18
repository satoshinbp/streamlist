"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import MoviePoster from "@/components/movie-poster.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
} from "@/components/ui/card.tsx";
import { formatDisplayDate } from "@/lib/date.ts";
import { truncateText } from "@/lib/text.ts";

export interface MovieSummaryCardProps {
  movie: {
    id: number;
    title: string;
    overview: string;
    posterPath: string | null;
    releaseDate?: string;
    watchlist?: boolean;
  };
}
export default function MovieSummaryCard({
  movie,
}: {
  movie: {
    id: number;
    title: string;
    overview: string;
    posterPath: string | null;
    releaseDate?: string;
    watchlist?: boolean;
  };
}) {
  const [watchlist, setWatchlist] = useState(movie.watchlist);

  const addToWatchlist = () => {
    toast.promise(
      fetch("/api/watchlist/add", {
        method: "POST",
        body: JSON.stringify({ id: movie.id }),
      }),
      {
        loading: "Adding to watchlist...",
        success: () => {
          setWatchlist(true);

          return "Added to watchlist!";
        },
        error: "Failed to add to watchlist.",
      },
    );
  };

  const removeFromWatchlist = () => {
    toast.promise(
      fetch("/api/watchlist/remove", {
        method: "POST",
        body: JSON.stringify({ id: movie.id }),
      }),
      {
        loading: "Removing from watchlist...",
        success: () => {
          setWatchlist(false);

          return "Removed from watchlist!";
        },
        error: "Failed to remove from watchlist",
      },
    );
  };

  return (
    <Card className="p-0 flex flex-row gap-0">
      <Link href={`/movies/${movie.id}`}>
        <MoviePoster
          movie={movie}
          className="rounded-l-xl border-none w-[144px]"
        />
      </Link>
      <div className="py-4 flex flex-col justify-between w-full">
        <CardHeader>
          <Link href={`/movies/${movie.id}`}>
            <h4>{movie.title}</h4>
          </Link>
          {movie.releaseDate && (
            <p className="text-subtitle">
              {formatDisplayDate(movie.releaseDate)}
            </p>
          )}
          <CardAction>
            {watchlist ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={removeFromWatchlist}
                title="Remove from Watchlist"
              >
                <Minus />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={addToWatchlist}
                title="Add to Watchlist"
              >
                <Plus />
              </Button>
            )}
          </CardAction>
        </CardHeader>
        <CardContent>{truncateText(movie.overview, 300)}</CardContent>
      </div>
    </Card>
  );
}
