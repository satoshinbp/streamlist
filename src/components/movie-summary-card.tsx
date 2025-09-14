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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import { formatDisplayDate } from "@/lib/date.ts";
import { truncateText } from "@/lib/text.ts";

export default function MovieSummaryCard({
  movie,
}: {
  movie: {
    id: number;
    title: string;
    overview: string;
    posterPath: string | null;
    releaseDate?: string;
    inWatchlist?: boolean;
  };
}) {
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
        className="rounded-l-xl border-none w-[144px]"
      />
      <div className="py-4 flex flex-col justify-between w-full">
        <CardHeader>
          <h4>{movie.title}</h4>
          {movie.releaseDate && (
            <p className="text-subtitle">
              {formatDisplayDate(movie.releaseDate)}
            </p>
          )}
          {!movie.inWatchlist && (
            <CardAction>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={addToWatchlist}>
                    <Plus />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Add to Watchlist</p>
                </TooltipContent>
              </Tooltip>
            </CardAction>
          )}
        </CardHeader>
        <CardContent>{truncateText(movie.overview, 300)}</CardContent>
      </div>
    </Card>
  );
}
