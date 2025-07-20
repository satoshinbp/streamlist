import { cn } from "@/lib/utils";
import Image from "next/image";

export default function MoviePoster({
  movie,
  className,
}: {
  movie: Movie;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-2/3 overflow-clip", className)}>
      <Image
        aria-hidden
        src={`https://image.tmdb.org/t/p/w500/${movie.posterPath}`}
        alt={`Poster of ${movie.title}`}
        fill
        className="object-cover"
      />
    </div>
  );
}
