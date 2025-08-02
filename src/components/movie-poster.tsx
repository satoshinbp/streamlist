import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export default function MoviePoster({
  movie,
  className,
}: {
  movie: Movie;
  className?: string;
}) {
  return movie.posterPath ? (
    <div
      className={cn("relative aspect-2/3 overflow-clip shadow-md", className)}
    >
      <Image
        aria-hidden
        src={`https://image.tmdb.org/t/p/w500/${movie.posterPath}`}
        alt={`Poster of ${movie.title}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  ) : (
    <div
      className={cn(
        "relative aspect-2/3 flex items-center justify-center bg-gray-300",
        className,
      )}
    >
      <ImageIcon />
    </div>
  );
}
