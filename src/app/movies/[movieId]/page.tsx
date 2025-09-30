import MoviePoster from "@/components/movie-poster.tsx";
import Profile from "@/components/profile.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ movieId: number }>;
}) {
  const { movieId } = await params;
  const movie = await tmdb.movies.details(movieId);
  const credits = await tmdb.movies.credits(movieId);
  const directors = credits.crew.filter((p) => p.job === "Director");
  const screenplays = credits.crew.filter((p) => p.job === "Screenplay");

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

      <div className="flex flex-row gap-4 items-start">
        <MoviePoster movie={movie} className="hidden sm:block w-[144px]" />
        <div className="flex-3">
          <p>{movie.overview}</p>
        </div>
      </div>

      {directors.length > 0 && (
        <>
          <h2>Directors</h2>
          <div className="space-y-2">
            {directors.map((person) => (
              <div className="flex items-center gap-2" key={person.id}>
                <Profile person={person} className="size-10 sm:size-12" />
                {person.name}
              </div>
            ))}
          </div>
        </>
      )}

      {screenplays.length > 0 && (
        <>
          <h2>Screenplay</h2>
          <div className="space-y-2">
            {screenplays.map((person) => (
              <div className="flex items-center gap-2" key={person.id}>
                <Profile person={person} className="size-10 sm:size-12" />
                {person.name}
              </div>
            ))}
          </div>
        </>
      )}

      <h2>Casts</h2>
      <div className="space-y-2">
        {credits.cast.map((person) => (
          <div key={person.id} className="flex items-center gap-2">
            <Profile
              key={person.id}
              person={person}
              className="size-10 sm:size-12"
            />
            {person.name} ({person.character})
          </div>
        ))}
      </div>
    </div>
  );
}
