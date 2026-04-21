import Image from "next/image";
import { CalendarIcon, MapPinIcon } from "lucide-react";
import CreditsSection from "@/components/credits-section.tsx";
import tmdb from "@/data/tmdb/index.ts";
import { cn } from "@/lib/utils.ts";

export default async function PersonPage({
  params,
}: {
  params: Promise<{ personId: string }>;
}) {
  const { personId } = await params;
  const [person, movieCredits] = await Promise.all([
    tmdb.people.details(personId),
    tmdb.people.movieCredits(personId),
  ]);

  const isActor = person.knownForDepartment === "Acting";

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="flex gap-6 items-start">
        <div className="relative w-28 sm:w-40 md:w-48 shrink-0 aspect-2/3 rounded-xl overflow-hidden border bg-muted shadow-md">
          {person.profilePath ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500/${person.profilePath}`}
              alt={`Photo of ${person.name}`}
              fill
              className="object-cover"
              priority
            />
          ) : null}
        </div>

        <div className="flex-1 space-y-3 pt-1">
          <div>
            <h1 className="leading-tight">{person.name}</h1>
            <span className="inline-block mt-1 rounded-full bg-muted border px-2.5 py-0.5 text-xs font-medium">
              {person.knownForDepartment}
            </span>
          </div>

          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            {person.birthday && (
              <span className="flex items-center gap-1.5">
                <CalendarIcon className="size-3.5 shrink-0" />
                {person.birthday}
                {person.deathday && ` – ${person.deathday}`}
              </span>
            )}
            {person.placeOfBirth && (
              <span className="flex items-center gap-1.5">
                <MapPinIcon className="size-3.5 shrink-0" />
                {person.placeOfBirth}
              </span>
            )}
          </div>

          {person.biography && (
            <p className="text-sm leading-relaxed line-clamp-6 text-muted-foreground hidden sm:block">
              {person.biography}
            </p>
          )}
        </div>
      </div>

      {/* Biography (mobile) */}
      {person.biography && (
        <p className="text-sm leading-relaxed text-muted-foreground sm:hidden">
          {person.biography}
        </p>
      )}

      {/* Credits */}
      <div
        className={cn(
          "space-y-8",
          isActor && "flex flex-col-reverse gap-8 space-y-0",
        )}
      >
        <CreditsSection
          title="Directed"
          movies={movieCredits.crew.filter((m) => m.job === "Director")}
        />
        <CreditsSection title="Acting" movies={movieCredits.cast} />
      </div>
    </div>
  );
}
