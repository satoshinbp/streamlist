import Image from "next/image";
import { ClockIcon, StarIcon } from "lucide-react";
import MoviePoster from "@/components/movie-poster.tsx";
import Profile from "@/components/profile.tsx";
import WatchlistButton from "@/components/watchlist-button.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { getWatchlist } from "@/data/watchlist.ts";
import { cn } from "@/lib/utils.ts";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ movieId: number }>;
}) {
  const { movieId } = await params;
  const [movie, credits, watchlist] = await Promise.all([
    tmdb.movies.details(movieId),
    tmdb.movies.credits(movieId),
    getWatchlist(),
  ]);
  const directors = credits.crew.filter((p) => p.job === "Director");
  const screenplays = credits.crew.filter((p) => p.job === "Screenplay");
  const inWatchlist = watchlist.includes(Number(movieId));

  const runtimeHours = Math.floor(movie.runtime / 60);
  const runtimeMins = movie.runtime % 60;

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative -mx-6 -mt-4">
        <div className="relative w-full aspect-video sm:aspect-[21/9] overflow-hidden bg-muted">
          {movie.backdropPath && (
            <Image
              src={`https://image.tmdb.org/t/p/w1280/${movie.backdropPath}`}
              alt={movie.title}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 flex gap-4 items-end">
          <MoviePoster
            movie={movie}
            className="hidden sm:block w-28 md:w-36 shrink-0 rounded-xl shadow-xl border"
          />
          <div className="flex-1 space-y-2 min-w-0">
            <div>
              <h1 className="leading-tight">{movie.title}</h1>
              {movie.title !== movie.originalTitle && (
                <p className="text-sm text-muted-foreground">
                  {movie.originalTitle}
                </p>
              )}
              {movie.tagline && (
                <p className="italic text-sm opacity-60 mt-0.5">
                  {movie.tagline}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="rounded-full bg-muted/80 border px-2.5 py-0.5 text-xs font-medium"
                >
                  {g.name}
                </span>
              ))}
              {movie.runtime > 0 && (
                <span className="flex items-center gap-1 text-muted-foreground text-xs">
                  <ClockIcon className="size-3" />
                  {runtimeHours > 0 && `${runtimeHours}h `}
                  {runtimeMins}m
                </span>
              )}
              {movie.voteAverage > 0 && (
                <span className="flex items-center gap-1 text-muted-foreground text-xs">
                  <StarIcon className="size-3 fill-current" />
                  {movie.voteAverage.toFixed(1)}
                </span>
              )}
              <span className="text-muted-foreground text-xs">
                {movie.releaseDate}
              </span>
            </div>

            <WatchlistButton
              movieId={Number(movieId)}
              initialInWatchlist={inWatchlist}
            />
          </div>
        </div>
      </div>

      {/* Overview */}
      {movie.overview && <p className="leading-relaxed">{movie.overview}</p>}

      {/* Directors */}
      {directors.length > 0 && (
        <section className="space-y-3">
          <h2>{directors.length > 1 ? "Directors" : "Director"}</h2>
          <div className="flex flex-wrap gap-4">
            {directors.map((person) => (
              <div key={person.id} className="flex items-center gap-2">
                <Profile person={person} className="size-10" />
                <span className="text-sm font-medium">{person.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Screenplay */}
      {screenplays.length > 0 && (
        <section className="space-y-3">
          <h2>Screenplay</h2>
          <div className="flex flex-wrap gap-4">
            {screenplays.map((person) => (
              <div key={person.id} className="flex items-center gap-2">
                <Profile person={person} className="size-10" />
                <span className="text-sm font-medium">{person.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cast */}
      {credits.cast.length > 0 && (
        <section className="space-y-3">
          <h2>Cast</h2>
          <div
            className={cn(
              "grid gap-2",
              "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
            )}
          >
            {credits.cast.map((person) => (
              <div key={person.id} className="flex items-center gap-3">
                <Profile person={person} className="size-10 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-tight truncate">
                    {person.name}
                  </p>
                  <p className="text-xs text-muted-foreground leading-tight truncate">
                    {person.character}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
