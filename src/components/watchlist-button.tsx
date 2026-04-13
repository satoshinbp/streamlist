"use client";

import { useState } from "react";
import { BookmarkCheckIcon, BookmarkIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button.tsx";

export default function WatchlistButton({
  movieId,
  initialInWatchlist,
}: {
  movieId: number;
  initialInWatchlist: boolean;
}) {
  const [inWatchlist, setInWatchlist] = useState(initialInWatchlist);

  const handleToggle = () => {
    const method = inWatchlist ? "DELETE" : "POST";
    const label = inWatchlist ? "Removed from watchlist" : "Added to watchlist";

    toast.promise(fetch(`/api/watchlist/${movieId}`, { method }), {
      loading: inWatchlist ? "Removing..." : "Adding...",
      success: () => {
        setInWatchlist((prev) => !prev);

        return label;
      },
      error: inWatchlist
        ? "Failed to remove from watchlist"
        : "Failed to add to watchlist",
    });
  };

  return (
    <Button
      variant={inWatchlist ? "secondary" : "default"}
      size="sm"
      onClick={handleToggle}
    >
      {inWatchlist ? (
        <BookmarkCheckIcon className="size-4" />
      ) : (
        <BookmarkIcon className="size-4" />
      )}
      {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
    </Button>
  );
}
