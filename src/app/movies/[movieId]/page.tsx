import MoviePoster from "@/components/movie-poster.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ movieId: number }>;
}) {
  const { movieId } = await params;
  const movie = await tmdb.movies.getDetails(movieId);

  return (
    <div className="space-y-2">
      <div className="flex flex-col items-center text-center gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
        <div className="flex flex-col items-center text-center gap-1 sm:flex-row sm:items-baseline sm:gap-2">
          <h1>{movie.title}</h1>
          {movie.title !== movie.originalTitle && (
            <p className="text-subtitle">{movie.originalTitle}</p>
          )}
        </div>
        <p>{movie.releaseDate}</p>
      </div>
      <p className="italic font-semibold">{movie.tagline}</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <MoviePoster movie={movie} className="flex-1" />
        <p className="flex-3">{movie.overview}</p>
      </div>
    </div>
  );
}
