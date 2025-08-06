import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Movie } from "@/data/tmdb/types.type.ts";
import { cn } from "@/lib/utils.ts";

export interface MoviePosterProps {
  movie: Movie;
  width?: number | string;
  height?: number | string;
  draggable?: boolean;
  unoptimized?: boolean;
  className?: string;
}

export default function MoviePoster({
  movie,
  width,
  height,
  draggable = true,
  unoptimized = false,
  className,
}: MoviePosterProps) {
  return (
    <div
      style={{ width, height }}
      className={cn("relative aspect-2/3 overflow-clip", className)}
    >
      {movie.posterPath ? (
        <Image
          aria-hidden
          src={`https://image.tmdb.org/t/p/w500/${movie.posterPath}`}
          alt={`Poster of ${movie.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          draggable={draggable}
          unoptimized={unoptimized}
        />
      ) : (
        <div
          className={cn(
            "h-full w-full flex items-center justify-center bg-muted",
          )}
        >
          <ImageIcon size={40} />
        </div>
      )}
    </div>
  );
}
