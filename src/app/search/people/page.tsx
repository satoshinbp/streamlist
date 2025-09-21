import Link from "next/link";
import Profile from "@/components/profile.tsx";
import tmdb from "@/data/tmdb/index.ts";

type Props = Readonly<{
  searchParams: Promise<{ query?: string }>;
}>;

export default async function SearchPage(props: Props) {
  const searchParams = await props.searchParams;
  const query = searchParams.query;

  if (!query) {
    return "Please provide a search query.";
  }

  const { results: people } = await tmdb.search.person({ query });

  return (
    <>
      {people.length > 0
        ? people.map((person) => (
            <Link
              href={`/people/${person.id}`}
              className="flex items-center gap-4"
              key={person.id}
            >
              <Profile person={person} className="size-12" />
              <div>
                <h4>{person.name}</h4>
                <p>
                  {person.knownForDepartment}
                  {" / "}
                  <span className="text-subtitle">
                    {person.knownFor.map((movie) => movie.title).join(", ")}
                  </span>
                </p>
              </div>
            </Link>
          ))
        : "There are no movies that matched your query."}
    </>
  );
}
