import Profile from "@/components/profile.tsx";
import tmdb from "@/data/tmdb/index.ts";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ personId: string }>;
}) {
  const { personId } = await params;
  const person = await tmdb.people.getDetails(personId);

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
          <p>{`${person.birthday}${person.deathday && `/${person.deathday}`}`}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <p className="flex-3">{person.biography}</p>
      </div>
    </div>
  );
}
