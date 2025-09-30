import type { MovieLinkProps } from "@/components/movie-link.tsx";
import MovieLink from "@/components/movie-link.tsx";
import Profile from "@/components/profile.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { cn } from "@/lib/utils.ts";

function Credits({
  title,
  movies,
}: {
  title: string;
  movies: (MovieLinkProps["movie"] & {
    popularity: number;
    releaseDate: string;
  })[];
}) {
  return (
    <div>
      <h2 className="my-2">{title}</h2>
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 md:grid-cols-6">
        {movies
          .filter((m) => m.popularity > 3)
          .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
          .map((m) => (
            <MovieLink key={m.id} movie={m} draggable={false} />
          ))}
      </div>
    </div>
  );
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ personId: string }>;
}) {
  const { personId } = await params;
  const person = await tmdb.people.details(personId);
  const movieCredits = await tmdb.people.movieCredits(personId);

  return (
    <div className="space-y-2">
      <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-between sm:gap-2">
        <div className="flex flex-col items-center gap-1 sm:flex-row sm:justify-between sm:gap-2">
          <Profile person={person} className="size-24" />
          <div className="text-center sm:text-left">
            <h1>{person.name}</h1>
            <p className="text-subtitle">{person.knownForDepartment}</p>
          </div>
        </div>

        <div className="text-center sm:text-right">
          <p>{person.placeOfBirth}</p>
          <p>{person.birthday}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <p className="flex-3">{person.biography}</p>
      </div>

      <div
        className={cn(
          "flex flex-col",
          person.knownForDepartment === "Acting" && "flex-col-reverse",
        )}
      >
        <Credits
          title="Directed Movies"
          movies={movieCredits.crew.filter((m) => m.job === "Director")}
        />
        <Credits title="Casted Movies" movies={movieCredits.cast} />
      </div>
    </div>
  );
}
